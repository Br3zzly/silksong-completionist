import { mapGenie } from "../mapLinks.ts";
import type { CategoryItem, TrackableCategory } from "../types";

function reelbug(
  name: string,
  internalId: string,
  completionDetails: string,
  mapLink: string,
  whichAct: 2 | 3 = 2
): CategoryItem {
  return {
    name,
    whichAct,
    completionDetails,
    parsingInfo: { type: "reelbug", internalId },
    mapLink,
    additionalMeta: { imageAsset: `reelbugs/${name.replaceAll(" ", "_")}.png` },
  };
}

export const reelbugs: TrackableCategory = {
  name: "Reelbugs",
  description:
    "Each species counts once, whether it's in your net or already with Saltservant Scratch. Deliver 12 species to Scratch at Saltbreak Manor to finish Reeler's Rite and all 60 to earn the Reeler's Memento. Change lures at a bench.",
  sections: [
    {
      name: "Fishing Equipment",
      items: [
        {
          name: "Linecaster Lure and Net",
          whichAct: 2,
          completionDetails: "Scratch provides the starter lure and net with the Linecaster at Saltbreak Manor.",
          parsingInfo: { type: "tool", internalId: ["Linecaster"] },
          mapLink: mapGenie(1116873),
        },
        {
          name: "Lava Lure",
          whichAct: 2,
          completionDetails: "Bring Scratch 22 different Reelbugs to fish in lava.",
          parsingInfo: { type: "flag", internalId: "hasLavaLure" },
          mapLink: mapGenie(1117089),
        },
        {
          name: "Lifeblood Lure",
          whichAct: 2,
          completionDetails: "Use the Bedchamber Key upstairs in Saltbreak Manor and look for the pendant.",
          parsingInfo: { type: "flag", internalId: "HasLocketLure" },
          mapLink: mapGenie(1117087),
        },
      ],
    },
    {
      name: "Linecaster Lure",
      items: [
        reelbug("Spindlefin", "Reelbug Spindle", "Cast off the Twin Isles or the Pillars.", mapGenie(1116978)),
        reelbug(
          "Slig",
          "Reelbug Sea Slug",
          "Try the west side of Pharloom Bay or the waters outside the Salty Shell.",
          mapGenie(1116977)
        ),
        reelbug(
          "Squibble",
          "Reelbug Prawn Baby",
          "Fish inside Scourer's Fort or along the west side of Pharloom Bay.",
          mapGenie(1116973)
        ),
        reelbug("Flinnlin", "Reelbug Flit", "Cast outside Saltbreak Manor or at Scourer's Fort.", mapGenie(1116976)),
        reelbug(
          "Sea Criggle",
          "Reelbug Sea Crab",
          "Fish at Clambite Cove or by the town in Pharloom Bay.",
          mapGenie(1116980)
        ),
        reelbug(
          "Salt Urchin",
          "Reelbug Urchin",
          "Cast at Clambite Cove or outside the Salty Shell.",
          mapGenie(1116979)
        ),
        reelbug("Cuegong", "Reelbug Cucumber", "Try the shore of Saltbreak Manor or the Pillars.", mapGenie(1116975)),
        reelbug("Shell Hermit", "Reelbug Hermit Basic", "Try the western end of Sharpshoal Reef.", mapGenie(1116983)),
        reelbug(
          "Pod Hermit",
          "Reelbug Hermit Pod",
          "Fish the middle or eastern end of Sharpshoal Reef.",
          mapGenie(1116982)
        ),
        reelbug(
          "Cone Hermit",
          "Reelbug Hermit Point",
          "Cast at the eastern end of Sharpshoal Reef.",
          mapGenie(1117021)
        ),
        reelbug("Red Grendis", "Reelbug Red Crab", "Fish at the Pillars or Clambite Cove.", mapGenie(1116981)),
        reelbug("Sorsha", "Reelbug Seahorse", "Try the western kelp pools in Drowned Depths.", mapGenie(1116985)),
        reelbug(
          "Lydra",
          "Reelbug Worm",
          "Fish near the entrance to Drowned Depths or in the lower kelp pools.",
          mapGenie(1116986)
        ),
        reelbug(
          "Laoma",
          "Reelbug Kelp Jelly",
          "Cast in the kelp pools on either side of Drowned Depths.",
          mapGenie(1116984)
        ),
        reelbug("Sea Gel", "Reelbug Jelly", "Fish in the upper kelp pools of Drowned Depths.", mapGenie(1117025)),
        reelbug(
          "Grand Sea Gel",
          "Reelbug Grand Jelly",
          "Cast in the deepest pool of Drowned Depths.",
          mapGenie(1117027)
        ),
        reelbug(
          "Lady's Veil",
          "Reelbug Deep Fly",
          "Fish in the same bottom pool as Grand Sea Gel in Drowned Depths.",
          mapGenie(1117028)
        ),
        reelbug("Mosspuggle", "Reelbug Moss", "Try the pools in Moss Grotto or Wormways.", mapGenie(1117031)),
        reelbug(
          "Pendralin",
          "Reelbug Dragonfly",
          "Cast in Moss Grotto or the lower pools of Weavenest Atla.",
          mapGenie(1117030)
        ),
        reelbug(
          "Chask",
          "Reelbug Bone Worm Tiny",
          "Fish in Wormways or Moss Grotto. A Lava Lure also works in the Marrow.",
          mapGenie(1117036)
        ),
        reelbug("Greyleaf", "Reelbug Redleaf", "Try the upper pools in Greymoor.", mapGenie(1117043)),
        reelbug("Raggle", "Reelbug Greyrag", "Fish in the lower pools of Greymoor.", mapGenie(1117044)),
        reelbug("Squarb", "Reelbug Chunky", "Cast at Craw Lake in eastern Greymoor.", mapGenie(1117042)),
        reelbug("Ooglig", "Reelbug Wispcroak", "Fish in Wisp Thicket above Greymoor.", mapGenie(1117046)),
        reelbug(
          "Pondpollo",
          "Reelbug Pondskater",
          "Try lower Shellwood or the Shellwood exhibit in the Memorium.",
          mapGenie(1117047)
        ),
        reelbug(
          "Splinterswim",
          "Reelbug Stick Insect",
          "Fish in Shellwood or its exhibit in the Memorium.",
          mapGenie(1117048)
        ),
        reelbug("Mandara", "Reelbug Kite", "Try the upper pools in Shellwood.", mapGenie(1117049)),
        reelbug("Servitor Lis", "Reelbug Servitor", "Cast in Weavenest Atla or Weavenest Murglin.", mapGenie(1117050)),
        reelbug("Gildspindle", "Reelbug Gold Spindle", "Fish in the towers of High Halls.", mapGenie(1117051)),
        reelbug("Engel", "Reelbug Angel", "Try the upper pools in High Halls.", mapGenie(1117052)),
        reelbug("Crust Urchin", "Reelbug Coralnut", "Cast into the pools inside the Slab.", mapGenie(1117055)),
        reelbug("Okara-kara", "Reelbug Iceshard", "Fish in the lower pools on Mount Fay.", mapGenie(1117057)),
        reelbug("Mneminite", "Reelbug Iceflake", "Try the higher pools on Mount Fay.", mapGenie(1117056)),
        reelbug(
          "Mnemonodite",
          "Reelbug Grand Iceflake",
          "Try the high pool below Brightvein on Mount Fay. It's more common inside Brightvein in Act III.",
          mapGenie(1117058)
        ),
        reelbug("Scutter", "Reelbug Scuttler", "Cast in Wisp Thicket or the Slab.", mapGenie(1117060)),
        reelbug("Mucklip", "Reelbug Mucklip", "Try the lower pools along Sinner's Road.", mapGenie(1117063)),
        reelbug("Squittle", "Reelbug Mosquito Larva", "Fish in Bilewater's infested pools.", mapGenie(1117064)),
        reelbug("Morg", "Reelbug Swamp Worm", "Cast along Sinner's Road or in Bilewater.", mapGenie(1117062)),
        reelbug(
          "Scradlug",
          "Reelbug Muckbaby",
          "Look for Slubberlugs leaping from the water in Bilewater and cast there.",
          mapGenie(1117091)
        ),
        reelbug(
          "Golsac",
          "Reelbug Goldsack",
          "Try upper Bilewater or the murky pools in Putrified Ducts.",
          mapGenie(1117061)
        ),
        reelbug(
          "Spit Squittle",
          "Reelbug Mosquito Spit Larva",
          "Cast in the infested water of Putrified Ducts.",
          mapGenie(1117065)
        ),
        reelbug("Gorrag", "Reelbug Gourd", "Try the murky pools high in Putrified Ducts.", mapGenie(1117066)),
        reelbug(
          "Whitewing",
          "Reelbug Redwing",
          "Fish in Pale Lake or along the descent to Pharloom Bay.",
          mapGenie(1117068)
        ),
        reelbug(
          "Fleur",
          "Reelbug White Flit",
          "Cast into the clear water of Pale Lake in Putrified Ducts.",
          mapGenie(1117069)
        ),
        reelbug("Floonid", "Reelbug Long Kite", "Try Pale Lake or the clear pools in Bilewater.", mapGenie(1117067)),
        reelbug("Greenleaf", "Reelbug Cloverleaf", "Fish in the Verdania exhibit in the Memorium.", mapGenie(1117788)),
        reelbug(
          "Salornia",
          "Reelbug Sail",
          "Use Silk Soar to reach the eastern Far Fields. Fish in Sprintmaster Swift's cave.",
          mapGenie(1117041),
          3
        ),
      ],
    },
    {
      name: "Lava Lure",
      description: "Give Scratch 22 different species to receive this lure for fishing in lava.",
      items: [
        reelbug(
          "Marrowmunda",
          "Reelbug Bone Basic",
          "Cast in the western lava pools of the Marrow.",
          mapGenie(1117035)
        ),
        reelbug("Borne", "Reelbug Bone Worm", "Try the eastern lava pools of the Marrow.", mapGenie(1117034)),
        reelbug(
          "Chuttle",
          "Reelbug Rock",
          "Fish in the lava at Weavenest Atla or near the forge in Deep Docks.",
          mapGenie(1117033)
        ),
        reelbug("Gem Chuttle", "Reelbug Rock Glow", "Cast in the lowest lava pools in Deep Docks.", mapGenie(1117038)),
        reelbug(
          "Lavaslig",
          "Reelbug Tar Slug",
          "Try the lava near the forge in Deep Docks or farther down.",
          mapGenie(1117037)
        ),
        reelbug(
          "Skurklin",
          "Reelbug Bone Urchin",
          "Fish in lava in the middle or east of the Far Fields.",
          mapGenie(1117040)
        ),
        reelbug("Smelg", "Reelbug Cauldron Bug", "Cast into the smelting pools in the Underworks.", mapGenie(1117054)),
        reelbug(
          "Shardfin",
          "Reelbug Shardswimmer",
          "Try the smelting pools in the Underworks or lava in the Far Fields.",
          mapGenie(1117053)
        ),
      ],
    },
    {
      name: "Lifeblood Lure",
      description:
        "Give Scratch 36 different species to earn the Bedchamber Key. Use it upstairs in Saltbreak Manor to find this lure.",
      items: [
        reelbug(
          "Plasmified Squibble",
          "Reelbug Blue Prawn",
          "Fish outside Saltbreak Manor or along the coast of Gamorga.",
          mapGenie(1117023)
        ),
        reelbug(
          "Watertokk",
          "Reelbug Blue Tock",
          "Cast from the central stretch of Gamorga's shore.",
          mapGenie(1117022)
        ),
        reelbug("Plasmella", "Reelbug Deep Jelly", "Try the eastern shore of Gamorga.", mapGenie(1117024)),
        reelbug(
          "Plasmified Gel",
          "Reelbug Blue Jelly",
          "Fish the upper kelp pools in Drowned Depths.",
          mapGenie(1117026)
        ),
        reelbug(
          "Plasmamor",
          "Reelbug Deep Worm",
          "Cast in the lower kelp pools or the deepest pool of Drowned Depths.",
          mapGenie(1120192)
        ),
      ],
    },
  ],
};
