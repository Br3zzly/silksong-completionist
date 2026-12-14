import { expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { ALL_TRACKED_CATEGORIES, NORMALISED_DICT_MAP } from "@/dictionary";
import { categoryProgress } from "@/utils/collection";
import { computeDictMapWithManualData, computeDictMapWithSaveData } from "@/utils/data";
import { canExportSave, validateSaveText } from "@/utils/saveValidation";

function progress(fields: Record<string, unknown>) {
  const save = validateSaveText(JSON.stringify({ playerData: { silk: 0, permadeathMode: 0, ...fields } }));
  if (save.kind !== "silksong") throw new Error(save.errorMessage);
  return computeDictMapWithSaveData(NORMALISED_DICT_MAP, save.parsedJson, false);
}

const tools = {
  Dustpilo: "Saltpillo",
  Linecaster: "Linecaster",
  "Salt Satchel": "Salt Satchel",
  "Deep Pearl": "Deep Pearl",
  "Treasure Tracker": "Trextant",
};
const unlocked = (Name: string) => ({ Name, Data: { IsUnlocked: true } });

it("links every Sea of Sorrow section to Pharloom and gives each Reelbug its own pin", () => {
  const reelbugPins = new Set<string>();
  for (const category of ALL_TRACKED_CATEGORIES) {
    for (const section of category.sections) {
      if (category.name !== "Reelbugs" && category.name !== "Seaswimmer" && section.name !== "Sea of Sorrow") continue;
      for (const item of section.items) {
        expect(item.mapLink, item.name).toMatch(
          /^https:\/\/mapgenie\.io\/hollow-knight-silksong\/maps\/pharloom\?locationIds=\d+$/
        );
        if (!Array.isArray(item.parsingInfo) && item.parsingInfo.type === "reelbug") reelbugPins.add(item.mapLink);
      }
    }
  }
  expect(reelbugPins.size).toBe(60);
});

it("uses the full journal portraits for DLC bosses and distinct local artwork for every catch", () => {
  const entries = (name: string) =>
    ALL_TRACKED_CATEGORIES.find(c => c.name === name)!.sections.find(s => s.name === "Sea of Sorrow")!.items;
  const journal = new Map(entries("Hunter's Journal").map(item => [item.name, item.additionalMeta?.imageAsset]));
  expect(journal.size).toBe(28);
  for (const image of journal.values()) {
    const png = readFileSync(`src/assets/${image}`);
    expect([png.readUInt32BE(16), png.readUInt32BE(20)], image).toEqual([96, 108]);
  }
  const bosses = entries("Bosses");
  expect(bosses).toHaveLength(5);
  for (const boss of bosses) expect(boss.additionalMeta?.imageAsset).toBe(journal.get(boss.name));

  const catches = ALL_TRACKED_CATEGORIES.find(c => c.name === "Reelbugs")!.sections.flatMap(section => section.items);
  const portraits = new Set<string>();
  for (const item of catches) {
    const image = item.additionalMeta?.imageAsset;
    if (Array.isArray(item.parsingInfo) || item.parsingInfo.type !== "reelbug") {
      expect(image).toBeUndefined();
      continue;
    }
    expect(image).toBe(`reelbugs/${item.name.replaceAll(" ", "_")}.png`);
    if (image) portraits.add(image);
  }
  expect(portraits.size).toBe(60);
});

it("adds one point per Bay tool, the Seafarer Crest and its evolution", () => {
  const savedData = [];
  for (const [id, name] of Object.entries(tools)) {
    savedData.push(unlocked(id));
    const result = progress({ Tools: { savedData } });
    expect(result.totalCompletedPercent).toBe(savedData.length);
    expect(result.completedItemPaths.some(path => path.startsWith("Tools.") && path.endsWith(`.${name}`))).toBe(true);
  }
  const fields = { Tools: { savedData }, ToolEquips: { savedData: [unlocked("Seafarer"), unlocked("Seafarer_v2")] } };
  expect(progress(fields).totalCompletedPercent).toBe(6);
  expect(progress({ ...fields, upgradedSeafarerCrest: true }).totalCompletedPercent).toBe(7);
});

it.each(["classic", "steelSoul"] as const)("keeps the original 100 points and reaches 107 manually in %s", mode => {
  const manual = (paths: string[]) => computeDictMapWithManualData(NORMALISED_DICT_MAP, new Set(paths), mode);
  const names = [...Object.values(tools), "Seafarer Crest", "Evolved Seafarer Crest"];
  const all = manual([]).missingItemPaths;
  const base = all.filter(path => !names.some(name => path.endsWith(`.${name}`)));
  expect(all.length - base.length).toBe(7);
  expect(manual(base).totalCompletedPercent).toBeCloseTo(100);
  expect(manual(all).totalCompletedPercent).toBeCloseTo(107);
});

it("loads pre-expansion saves with missing or null reelbug data", () => {
  for (const ReelbugsDeposited of [undefined, null, { savedData: null }]) {
    const result = progress({ Tools: { savedData: [unlocked("Straight Pin")] }, ReelbugsDeposited });
    expect(result.totalCompletedPercent).toBe(1);
    expect(result.allItems.Reelbugs.saveMeta?.completedCount).toBe(0);
  }
});

it("counts Seaswimmer routes only after acquiring the vessel and keeps the final route after Blueblood", () => {
  const discovered = { DiscoveredLocation_Reef: true, DiscoveredLocation_Blue: true, visitedBayFort: true };
  const menu = (fields: Record<string, unknown>) =>
    categoryProgress(progress(fields).allItems.Seaswimmer, false, false);
  expect(menu(discovered)).toBe("0 / 11");
  expect(menu({ UnlockedBaySubmersible: true })).toBe("4 / 11");
  expect(menu({ ...discovered, UnlockedBaySubmersible: true })).toBe("6 / 11");
  const complete = progress({
    ...discovered,
    UnlockedBaySubmersible: true,
    DiscoveredLocation_Fort: true,
    DiscoveredLocation_Mansion: true,
    DiscoveredLocation_Pillars: true,
    DiscoveredLocation_DeepCave: true,
    DiscoveredLocation_Armada: true,
    upgradedSeafarerCrest: true,
  });
  const { Stops } = complete.allItems.Seaswimmer.sections;
  expect(Stops.act_2["Hatchery Rock"].saveMeta?.unlocked).toBe(true);
  expect(Stops.act_2["Reelers' Raft"]).toBeUndefined();
  expect(Stops.act_2["The Dauntilus"]).toBeUndefined();
  expect(categoryProgress(complete.allItems.Seaswimmer, false, false)).toBe("11 / 11");
  expect(complete.allItems["Sea of Sorrow"]).toBeUndefined();
});

it("counts Bright Shells as the tenth memento only after installation in the Seaswimmer", () => {
  const earned = {
    UnlockedBaySubmersible: true,
    BoatbugGaveGameReward: true,
    MementosDeposited: { savedData: [{ Name: "Grey Memento", Data: { IsDeposited: true } }] },
  };
  const before = progress(earned);
  const after = progress({ ...earned, SubmersibleInstalledShells: true });
  const shells = "Mementos.default.act_2.Bright Shells";
  expect(before.missingItemPaths).toContain(shells);
  expect(after.completedItemPaths).toContain(shells);
  expect(after.missingItemPaths).not.toContain(shells);
  expect(categoryProgress(before.allItems.Mementos, false, false)).toBe("1 / 10");
  expect(categoryProgress(after.allItems.Mementos, false, false)).toBe("2 / 10");
  expect(categoryProgress(after.allItems.Mementos, false, true)).toBe("10");
  expect(Object.keys(after.allItems.Seaswimmer.sections)).toEqual(["Stops"]);
  expect(categoryProgress(before.allItems.Seaswimmer, false, false)).toBe("4 / 11");
  expect(categoryProgress(after.allItems.Seaswimmer, false, false)).toBe("4 / 11");
  expect(after.totalCompletedPercent).toBe(before.totalCompletedPercent);
});

it("keeps the equipment checklist separate from the 60 species and groups the Linecaster catches together", () => {
  const result = progress({ Tools: { savedData: [unlocked("Linecaster")] }, hasLavaLure: true, HasLocketLure: true });
  const category = result.allItems.Reelbugs;
  expect(Object.keys(category.sections)).toEqual([
    "Fishing Equipment",
    "Linecaster Lure",
    "Lava Lure",
    "Lifeblood Lure",
  ]);
  expect(category.sections["Linecaster Lure"].totalCount).toBe(47);
  expect(category.sections["Linecaster Lure"].act_3.Salornia).toBeDefined();
  expect(category.sections["Fishing Equipment"].totalCount).toBe(3);
  expect(category.saveMeta?.completedCount).toBe(3);
  expect(categoryProgress(category, false, true)).toBe("60");
  expect(categoryProgress(category, false, false)).toBe("0 / 60");
  expect(result.totalCompletedPercent).toBe(1);
});

it("counts each species once across Scratch's board and the net", () => {
  const result = progress({
    ReelbugsDeposited: {
      savedData: [
        { Name: "Reelbug Spindle", Data: { IsDeposited: false } },
        { Name: "Reelbug Spindle", Data: { IsDeposited: true } },
        { Name: "Reelbug Sea Slug", Data: { IsDeposited: true } },
      ],
    },
    Collectables: {
      savedData: [
        { Name: "Reelbug Sea Slug", Data: { Amount: 2 } },
        { Name: "Reelbug Flit", Data: { Amount: 3 } },
        { Name: "Reelbug Urchin", Data: { Amount: 0 } },
      ],
    },
  });
  expect(categoryProgress(result.allItems.Reelbugs, false, false)).toBe("3 / 60");
  expect(result.totalCompletedPercent).toBe(0);
});

it("recognizes Bay materials before the board records them, but only after assembly", () => {
  const fields = {
    Tools: { savedData: [unlocked("Dustpilo")] },
    HasSeenGeoBigSmooth: true,
    QuestCompletionData: {
      savedData: ["Bay Gull Eggs", "Giant Gull Hunt"].map(Name => ({ Name, Data: { IsCompleted: true } })),
    },
  };
  expect(progress(fields).allItems.Materium.saveMeta?.completedCount).toBe(0);
  const board = progress({ ...fields, ConstructedMaterium: true }).allItems.Materium;
  for (const name of ["Groll Egg", "Groll Plume", "Pearl", "Salt"]) {
    expect(board.sections.default.act_2[name].saveMeta?.unlocked).toBe(true);
  }
});

it("blocks game save export for malformed reelbug deposits or amounts", () => {
  for (const fields of [
    { ReelbugsDeposited: { savedData: [{ Name: "Reelbug Flit", Data: { IsDeposited: "false" } }] } },
    { Collectables: { savedData: [{ Name: "Reelbug Flit", Data: { Amount: "2" } }] } },
  ]) {
    const save = validateSaveText(JSON.stringify({ playerData: { silk: 0, ...fields } }));
    expect(save.kind).toBe("generic");
    expect(canExportSave(save)).toBe(false);
  }
});

// Journal record IDs and kill requirements from the 1.1.33404 game data.
const killsRequired = {
  Prawn: 12,
  Squid: 10,
  Saltspore: 30,
  "Gull Small": 25,
  "Gull Mid": 10,
  "Gull Boss": 1,
  "Clam Air": 8,
  "Clam Goomba": 8,
  "Flying Reelbug": 40,
  Catcher: 12,
  "Catcher Long": 10,
  "Catcher Fly": 8,
  "Pirate Hookshot": 32,
  "Pirate Hookfly": 15,
  "Pirate Fly": 32,
  "Pirate Cannonball": 12,
  "Pirate Crab": 12,
  "Pirate Huge": 2,
  "Pirate Boss": 1,
  "Prawn Kelp": 10,
  "Jelly Tiny": 40,
  "Jelly Giant": 4,
  "Pirate Boss Kelp": 1,
  "Woodtock Small": 8,
  "Woodtock Large": 6,
  "Squid Blueblood": 8,
  "Blueblood Whale": 1,
  "Blueblood Angel": 1,
};

it("completes all 28 Bay journal entries at their thresholds and requires kills for journal-based bosses", () => {
  for (const offset of [-1, 0]) {
    const list = Object.entries(killsRequired).map(([Name, count]) => ({ Name, Record: { Kills: count + offset } }));
    const result = progress({ EnemyJournalKillData: { list } });
    const journal = result.allItems["Hunter's Journal"];
    expect(journal.sections["Sea of Sorrow"].totalCount).toBe(28);
    expect(journal.saveMeta?.journalMeta).toEqual(
      offset === 0 ? { encountered: 28, completed: 28 } : { encountered: 23, completed: 0 }
    );
    const bosses = result.allItems.Bosses.sections["Sea of Sorrow"].act_2;
    for (const name of ["Plasmalax", "Captain Blueblood"]) expect(bosses[name].saveMeta?.unlocked).toBe(offset === 0);
    expect(result.totalCompletedPercent).toBe(0);
  }
});
