import type { ReactNode } from "react";

export type FlagParsingInfo = { type: "flag"; internalId: string };
export type FlagAnyOfParsingInfo = { type: "flagAnyOf"; internalId: string[] };
export type FlagAllOfParsingInfo = { type: "flagAllOf"; internalId: [string, string, ...string[]] };
export type FlagMinParsingInfo = { type: "flagMin"; internalId: [string, number] }; // [flag name, required min. value]
export type FlagReturnParsingInfo = { type: "flagReturn"; internalId: string };
export type ToolParsingInfo = { type: "tool"; internalId: string[] };
export type JournalParsingInfo = { type: "journal"; internalId: string };
export type JournalKillParsingInfo = { type: "journalKill"; internalId: string };
export type ReelbugParsingInfo = { type: "reelbug"; internalId: string };
export type CrestParsingInfo = { type: "crest"; internalId: string };
export type CollectableParsingInfo = { type: "collectable"; internalId: string };
export type RelicParsingInfo = { type: "relic"; internalId: string };
export type MateriumParsingInfo = {
  type: "materium";
  internalId: string;
  unlockedBy?: FlagParsingInfo | ToolParsingInfo | QuestParsingInfo;
};
export type QuillParsingInfo = { type: "quill"; internalId: string };
export type QuestParsingInfo = { type: "quest"; internalId: string };
export type SceneDataBoolParsingInfo = { type: "sceneDataBool"; internalId: [string, string] };
export type SceneDataIntParsingInfo = { type: "sceneDataInt"; internalId: [string, string, number] };
export type SceneDataIntRosariesParsingInfo = { type: "sceneDataIntRosaries"; internalId: [string, string] };
export type SceneDataIntShardsParsingInfo = { type: "sceneDataIntShards"; internalId: [string, string] };
export type SceneDataGeoParsingInfo = { type: "sceneDataGeo"; internalId: [string, string] };
export type SceneVistedParsingInfo = { type: "sceneVisited"; internalId: string };
export type MementoDepositParsingInfo = { type: "mementoDeposit"; internalId: string };
export type ParsingInfo =
  | FlagParsingInfo
  | FlagAnyOfParsingInfo
  | FlagAllOfParsingInfo
  | FlagMinParsingInfo
  | FlagReturnParsingInfo
  | ToolParsingInfo
  | JournalParsingInfo
  | JournalKillParsingInfo
  | ReelbugParsingInfo
  | CrestParsingInfo
  | CollectableParsingInfo
  | RelicParsingInfo
  | MateriumParsingInfo
  | QuillParsingInfo
  | QuestParsingInfo
  | SceneDataBoolParsingInfo
  | SceneDataIntParsingInfo
  | SceneDataIntRosariesParsingInfo
  | SceneDataIntShardsParsingInfo
  | SceneDataGeoParsingInfo
  | SceneVistedParsingInfo
  | MementoDepositParsingInfo;
export type ParsingInfoAnyOf = ParsingInfo[];

export type CategoryItem = {
  name: string;
  section?: string;
  whichAct: 0 | 1 | 2 | 3;
  completionPercent?: number;
  prereqs?: string[];
  completionDetails: string;
  parsingInfo: ParsingInfo | ParsingInfoAnyOf;
  mapLink: string;
  additionalMeta?: {
    killsRequired?: number;
    imageAsset?: string;
    hpAndDamageInfo?: Array<{
      hp: string; // Of the form "50 / 100", where 50 is normal HP and 100 is black-threaded HP
      damageModifiers: number[];
      variantName?: string;
    }>;
    completesEntries?: string[];
    completedByEntry?: string;
    completedBy?: string;
  };
  onlyFoundInClassicMode?: boolean;
  onlyFoundInSteelSoulMode?: boolean;
};

export type CategorySection = {
  name?: string;
  description?: string;
  descriptionMarkup?: ReactNode | ((showSpoilers?: boolean, sectionData?: unknown) => ReactNode);
  items: CategoryItem[];
};

export type CategoryId =
  | "Abilities"
  | "Bellhome"
  | "Bellways"
  | "Bosses"
  | "Caches & Secrets"
  | "Craftmetals"
  | "Crests"
  | "Lost Fleas"
  | "Hunter's Journal"
  | "Keys"
  | "Mapping Supplies"
  | "Mask Shards"
  | "Materium"
  | "Mementos"
  | "Memory Lockets"
  | "Mossberries"
  | "Pale Oil"
  | "Reelbugs"
  | "Relics"
  | "Seaswimmer"
  | "Silkeaters"
  | "Spool Fragments"
  | "Stats"
  | "Tasks"
  | "Tools"
  | "Unique Spawns"
  | "Upgrades"
  | "Ventrica Stations";

export type TrackableCategory = {
  name: CategoryId;
  description?: string;
  descriptionMarkup?: ReactNode | ((showSpoilers?: boolean, sectionData?: unknown) => ReactNode);
  sections: CategorySection[];
};

export type NormalizedItem = CategoryItem & {
  isClassicModeItem: boolean;
  isSteelSoulModeItem: boolean;
  // Dynamic properties added during the "computeDictMapWithSaveData" run
  saveMeta?: {
    unlocked?: boolean;
    value?: unknown;
    journalMeta?: {
      killsAchieved?: number;
      hasBeenEncountered?: boolean;
      hasBeenCompleted?: boolean;
    };
  };
};

export type NormalizedSection = {
  name: string;
  description?: string;
  descriptionMarkup?: ReactNode | ((showSpoilers?: boolean, sectionData?: unknown) => ReactNode);
  totalPercent: number;
  totalCount: number;
  act_0: Record<NormalizedItem["name"], NormalizedItem>;
  act_1: Record<NormalizedItem["name"], NormalizedItem>;
  act_2: Record<NormalizedItem["name"], NormalizedItem>;
  act_3: Record<NormalizedItem["name"], NormalizedItem>;
};

export type NormalizedCategory = {
  name: string;
  description?: string;
  descriptionMarkup?: ReactNode | ((showSpoilers?: boolean, sectionData?: unknown) => ReactNode);
  totalPercent: number;
  totalCount: number;
  sections: Record<NormalizedSection["name"], NormalizedSection>;
  // Dynamic properties added during the "computeDictMapWithSaveData" run
  saveMeta?: {
    completedPercent?: number;
    completedCount?: number;
    journalMeta?: {
      encountered: number;
      completed: number;
    };
  };
};

export type NormalisedDictMap = Record<NormalizedCategory["name"], NormalizedCategory>;

export type ItemPath = string; // Format: "categoryName.sectionName.act_X.itemName"

export type DictMapWithSaveData = {
  totalCompletedPercent: number;
  allItems: NormalisedDictMap;
  missingItemPaths: ItemPath[];
  completedItemPaths: ItemPath[];
};
