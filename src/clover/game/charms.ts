import type { RarityId, Save } from "./data";
import type { IconName } from "./icons";

/** Eight unlocked charm slots on the left ritual circle. */
export const CHARM_SLOTS = 8;
export const BASE_CHARM_SLOTS = CHARM_SLOTS;

export type CharmBuffKind =
  | "luck"
  | "value"
  | "shiny"
  | "crystal"
  | "cursed"
  | "glitched"
  | "allVariants"
  | "crit"
  | "critPower"
  | "autoPause"
  | "luckyPace"
  | "luckyPower"
  | "bagYield"
  | "gemYield"
  | "offlineRate"
  | "offlineCapHours"
  | "ticketBonus";

export type CharmBuff = {
  kind: CharmBuffKind;
  /** Multiplier for multiplicative buffs, or additive bonus for flat buffs. */
  amount: number;
  label: string;
  icon: IconName;
};

export type CharmDef = {
  id: string;
  name: string;
  rarity: RarityId;
  icon: IconName;
  hue: number;
  rainbow?: boolean;
  buffs: readonly CharmBuff[];
  description: string;
};

export const CHARMS = [
  /* ---------------- COMMON & UNCOMMON ---------------- */
  {
    id: "amulet",
    name: "CLOVER AMULET",
    rarity: "common",
    icon: "charmAmulet",
    hue: 132,
    buffs: [
      { kind: "luck", amount: 1.4, label: "+40% LUCK", icon: "gem" },
    ],
    description: "A classic four-leaf talisman humming with warm meadow luck.",
  },
  {
    id: "horseshoe",
    name: "GOLDEN HORSESHOE",
    rarity: "common",
    icon: "charmHorseshoe",
    hue: 45,
    buffs: [
      { kind: "luck", amount: 1.5, label: "+50% LUCK", icon: "gem" },
      { kind: "value", amount: 1.25, label: "+25% CLOVER VALUE", icon: "coin" },
    ],
    description: "Forged ends-up so not a single drop of good fortune spills out.",
  },
  {
    id: "penny",
    name: "MINT PENNY",
    rarity: "common",
    icon: "charmPenny",
    hue: 28,
    buffs: [
      { kind: "value", amount: 1.65, label: "+65% CLOVER VALUE", icon: "coin" },
    ],
    description: "Heads you win, tails you win bigger. Lifts every clover payout.",
  },
  {
    id: "paw",
    name: "RABBIT PAW",
    rarity: "uncommon",
    icon: "charmPaw",
    hue: 338,
    buffs: [
      { kind: "luck", amount: 1.6, label: "+60% LUCK", icon: "gem" },
      { kind: "crit", amount: 0.05, label: "+5% CRIT CHANCE", icon: "star" },
    ],
    description: "Snowy pocket charm stitched with enchanted golden thread.",
  },
  {
    id: "vial",
    name: "DEWDROP VIAL",
    rarity: "uncommon",
    icon: "charmVial",
    hue: 174,
    buffs: [
      { kind: "bagYield", amount: 1, label: "+1 MATERIAL PER ROLL", icon: "chest" },
      { kind: "shiny", amount: 1.5, label: "1.5X SHINY CHANCE", icon: "shine" },
    ],
    description: "Morning dew gathered at dawn from shimmer-touched clover leaves.",
  },
  {
    id: "key",
    name: "WIND-UP KEY",
    rarity: "uncommon",
    icon: "charmKey",
    hue: 199,
    buffs: [
      { kind: "autoPause", amount: 0.7, label: "-30% AUTO ROLL WAIT", icon: "auto" },
    ],
    description: "Keeps your auto-roller wound tight with brisk clockwork precision.",
  },

  /* ---------------- RARE ---------------- */
  {
    id: "dice",
    name: "LOADED DIE",
    rarity: "rare",
    icon: "charmDice",
    hue: 352,
    buffs: [
      { kind: "luckyPace", amount: 5, label: "-5 LUCKY ROLL INTERVAL", icon: "luckyPace" },
      { kind: "luckyPower", amount: 0.5, label: "+0.5X LUCKY POWER", icon: "luckyPower" },
    ],
    description: "Weighted toward destiny—brings your Lucky Rolls around faster.",
  },
  {
    id: "prism",
    name: "PRISM LENS",
    rarity: "rare",
    icon: "charmPrism",
    hue: 195,
    buffs: [
      { kind: "shiny", amount: 2.25, label: "2.25X SHINY CHANCE", icon: "shine" },
    ],
    description: "Splits ordinary light into a dazzling shimmer across rolled clovers.",
  },
  {
    id: "fang",
    name: "THUNDER FANG",
    rarity: "rare",
    icon: "charmFang",
    hue: 38,
    buffs: [
      { kind: "crit", amount: 0.1, label: "+10% CRIT CHANCE", icon: "star" },
      { kind: "critPower", amount: 1.5, label: "1.5X CRIT PAYOUT", icon: "bolt" },
    ],
    description: "Crackles with static voltage whenever a critical payout strikes.",
  },
  {
    id: "bell",
    name: "MERCHANT BELL",
    rarity: "rare",
    icon: "charmBell",
    hue: 43,
    buffs: [
      { kind: "value", amount: 2, label: "2X CLOVER VALUE", icon: "coin" },
    ],
    description: "Every clear golden chime calls richer clovers straight to you.",
  },
  {
    id: "satchel",
    name: "FORAGER SATCHEL",
    rarity: "rare",
    icon: "charmSatchel",
    hue: 140,
    buffs: [
      { kind: "bagYield", amount: 2, label: "+2 MATERIALS PER ROLL", icon: "chest" },
    ],
    description: "Double-stitched pockets gather extra crafting leaves on every spin.",
  },
  {
    id: "snowflake",
    name: "FROSTFLAKE SEAL",
    rarity: "rare",
    icon: "charmSnowflake",
    hue: 203,
    buffs: [
      { kind: "crystal", amount: 2.5, label: "2.5X CRYSTAL CHANCE", icon: "crystal" },
      { kind: "luck", amount: 1.4, label: "+40% LUCK", icon: "gem" },
    ],
    description: "Chills the air around the reel, coaxing Crystal clovers into bloom.",
  },

  /* ---------------- EPIC ---------------- */
  {
    id: "lantern",
    name: "JADE LANTERN",
    rarity: "epic",
    icon: "charmLantern",
    hue: 128,
    buffs: [
      { kind: "luck", amount: 2, label: "2X LUCK", icon: "gem" },
    ],
    description: "Its steady emerald spirit-flame guides hidden rarities out of the dark.",
  },
  {
    id: "heart",
    name: "CRIMSON HEART",
    rarity: "epic",
    icon: "charmHeart",
    hue: 348,
    buffs: [
      { kind: "crit", amount: 0.14, label: "+14% CRIT CHANCE", icon: "star" },
      { kind: "critPower", amount: 2, label: "2X CRIT PAYOUT", icon: "bolt" },
    ],
    description: "Pulses in sync with the reel, turning lucky hits into roaring jackpots.",
  },
  {
    id: "hourglass",
    name: "CHRONO HOURGLASS",
    rarity: "epic",
    icon: "charmHourglass",
    hue: 192,
    buffs: [
      { kind: "autoPause", amount: 0.55, label: "-45% AUTO ROLL WAIT", icon: "auto" },
      { kind: "offlineRate", amount: 1.4, label: "+40% OFFLINE CLOVERS", icon: "offline" },
    ],
    description: "Bends idle seconds so spins fly faster whether you watch or rest.",
  },
  {
    id: "compass",
    name: "STARLIGHT COMPASS",
    rarity: "epic",
    icon: "charmCompass",
    hue: 220,
    buffs: [
      { kind: "luck", amount: 1.85, label: "+85% LUCK", icon: "gem" },
      { kind: "luckyPace", amount: 6, label: "-6 LUCKY ROLL INTERVAL", icon: "luckyPace" },
    ],
    description: "Its needle never points north—only toward the rarest clover on the rail.",
  },
  {
    id: "scarab",
    name: "GOLDEN SCARAB",
    rarity: "epic",
    icon: "charmScarab",
    hue: 46,
    buffs: [
      { kind: "value", amount: 2.75, label: "2.75X CLOVER VALUE", icon: "coin" },
      { kind: "gemYield", amount: 1.35, label: "+35% REBIRTH GEMS", icon: "cloverGem" },
    ],
    description: "Ancient turquoise-winged beetle that hoards wealth across lifetimes.",
  },
  {
    id: "dream",
    name: "DREAMCATCHER",
    rarity: "epic",
    icon: "charmDream",
    hue: 276,
    buffs: [
      { kind: "offlineRate", amount: 1.75, label: "+75% OFFLINE CLOVERS", icon: "offline" },
      { kind: "offlineCapHours", amount: 6, label: "+6H OFFLINE BANK", icon: "offline" },
    ],
    description: "Catches stray clovers in its starlit web while you are away.",
  },

  /* ---------------- LEGENDARY ---------------- */
  {
    id: "regalia",
    name: "ROYAL CROWN",
    rarity: "legendary",
    icon: "charmRegalia",
    hue: 45,
    buffs: [
      { kind: "luck", amount: 2.75, label: "2.75X LUCK", icon: "gem" },
      { kind: "value", amount: 2, label: "2X CLOVER VALUE", icon: "coin" },
    ],
    description: "Worn by the Clover Sovereign—commands both rarity and royal tribute.",
  },
  {
    id: "sunburst",
    name: "SUNBURST CREST",
    rarity: "legendary",
    icon: "charmSunburst",
    hue: 34,
    buffs: [
      { kind: "value", amount: 4, label: "4X CLOVER VALUE", icon: "coin" },
      { kind: "shiny", amount: 2.5, label: "2.5X SHINY CHANCE", icon: "shine" },
    ],
    description: "Floods every spin in noon-bright gold, multiplying payouts and shine.",
  },
  {
    id: "ankh",
    name: "MOONSTONE ANKH",
    rarity: "legendary",
    icon: "charmAnkh",
    hue: 210,
    buffs: [
      { kind: "crystal", amount: 3.5, label: "3.5X CRYSTAL CHANCE", icon: "crystal" },
      { kind: "gemYield", amount: 1.5, label: "+50% REBIRTH GEMS", icon: "cloverGem" },
    ],
    description: "Channels lunar tides into crystalline clovers and richer rebirths.",
  },
  {
    id: "wheel",
    name: "FORTUNE WHEEL",
    rarity: "legendary",
    icon: "charmWheel",
    hue: 325,
    buffs: [
      { kind: "luckyPace", amount: 10, label: "-10 LUCKY ROLL INTERVAL", icon: "luckyPace" },
      { kind: "luckyPower", amount: 1.5, label: "+1.5X LUCKY POWER", icon: "luckyPower" },
      { kind: "ticketBonus", amount: 0.25, label: "+25% QUEST TICKETS", icon: "ticket" },
    ],
    description: "Turns every few spins into a carnival jackpot and sweetens quest payouts.",
  },
  {
    id: "feather",
    name: "PHOENIX PLUME",
    rarity: "legendary",
    icon: "charmFeather",
    hue: 16,
    buffs: [
      { kind: "gemYield", amount: 2, label: "2X REBIRTH GEMS", icon: "cloverGem" },
      { kind: "luck", amount: 2.2, label: "2.2X LUCK", icon: "gem" },
    ],
    description: "Ever-warm ember feather that doubles Clover Gems minted on rebirth.",
  },

  /* ---------------- MYTHIC & DIVINE ---------------- */
  {
    id: "skull",
    name: "CURSED SKULL",
    rarity: "mythic",
    icon: "charmSkull",
    hue: 345,
    buffs: [
      { kind: "cursed", amount: 3.5, label: "3.5X CURSED CHANCE", icon: "cursed" },
      { kind: "critPower", amount: 3, label: "3X CRIT PAYOUT", icon: "bolt" },
    ],
    description: "Whispers dark bargains across the stage to lure 100x Cursed clovers.",
  },
  {
    id: "chip",
    name: "GLITCH CARTRIDGE",
    rarity: "mythic",
    icon: "charmChip",
    hue: 185,
    buffs: [
      { kind: "glitched", amount: 4, label: "4X GLITCHED CHANCE", icon: "glitched" },
      { kind: "autoPause", amount: 0.45, label: "-55% AUTO ROLL WAIT", icon: "auto" },
    ],
    description: "Overclocks the reality rail—accelerating auto-spins and glitch anomalies.",
  },
  {
    id: "dragonEye",
    name: "DRAGON EYE",
    rarity: "mythic",
    icon: "charmDragonEye",
    hue: 14,
    buffs: [
      { kind: "crit", amount: 0.2, label: "+20% CRIT CHANCE", icon: "star" },
      { kind: "critPower", amount: 3.5, label: "3.5X CRIT PAYOUT", icon: "bolt" },
    ],
    description: "Fixes an unblinking molten gaze on the rail for devastating crits.",
  },
  {
    id: "halo",
    name: "SERAPH HALO",
    rarity: "divine",
    icon: "charmHalo",
    hue: 38,
    buffs: [
      { kind: "luck", amount: 3.5, label: "3.5X LUCK", icon: "gem" },
      { kind: "allVariants", amount: 2, label: "2X ALL VARIANT ODDS", icon: "sparkles" },
    ],
    description: "Winged celestial ring that lifts pure luck and doubles every special variant.",
  },
  {
    id: "horn",
    name: "CORNUCOPIA HORN",
    rarity: "divine",
    icon: "charmHorn",
    hue: 96,
    buffs: [
      { kind: "bagYield", amount: 4, label: "+4 MATERIALS PER ROLL", icon: "chest" },
      { kind: "value", amount: 3.5, label: "3.5X CLOVER VALUE", icon: "coin" },
      { kind: "ticketBonus", amount: 0.5, label: "+50% QUEST TICKETS", icon: "ticket" },
    ],
    description: "Never empties—spills bonus materials, clovers, and tickets on every harvest.",
  },

  /* ---------------- COSMIC & SECRET ---------------- */
  {
    id: "orb",
    name: "NEBULA ORB",
    rarity: "cosmic",
    icon: "charmOrb",
    hue: 235,
    buffs: [
      { kind: "luck", amount: 4.5, label: "4.5X LUCK", icon: "gem" },
      { kind: "luckyPower", amount: 2, label: "+2.0X LUCKY POWER", icon: "luckyPower" },
    ],
    description: "A pocket galaxy whose gravity pulls astronomical rarities into reach.",
  },
  {
    id: "vortex",
    name: "SINGULARITY CORE",
    rarity: "cosmic",
    icon: "charmVortex",
    hue: 270,
    buffs: [
      { kind: "autoPause", amount: 0.35, label: "-65% AUTO ROLL WAIT", icon: "auto" },
      { kind: "allVariants", amount: 2.5, label: "2.5X ALL VARIANT ODDS", icon: "sparkles" },
      { kind: "offlineRate", amount: 2, label: "2X OFFLINE CLOVERS", icon: "offline" },
    ],
    description: "Warps time around the roller—compressing waits and amplifying anomalies.",
  },
  {
    id: "kaleido",
    name: "PRISMATIC SOUL",
    rarity: "secret",
    icon: "charmKaleido",
    hue: 300,
    rainbow: true,
    buffs: [
      { kind: "allVariants", amount: 3.5, label: "3.5X ALL VARIANT ODDS", icon: "sparkles" },
      { kind: "value", amount: 5, label: "5X CLOVER VALUE", icon: "coin" },
    ],
    description: "Refracts every roll through seven dimensions of shimmer and fortune.",
  },
  {
    id: "infinity",
    name: "INFINITY CLOVER",
    rarity: "secret",
    icon: "charmInfinity",
    hue: 135,
    rainbow: true,
    buffs: [
      { kind: "luck", amount: 6, label: "6X LUCK", icon: "gem" },
      { kind: "value", amount: 4, label: "4X CLOVER VALUE", icon: "coin" },
      { kind: "crit", amount: 0.15, label: "+15% CRIT CHANCE", icon: "star" },
    ],
    description: "The timeless apex talisman—boundless luck looped into a single pendant.",
  },
] as const satisfies readonly CharmDef[];

export type CharmId = (typeof CHARMS)[number]["id"];

export type CharmState = {
  owned: CharmId[];
  equipped: CharmId[];
  slots: Array<CharmId | null>;
};

const ALL_CHARM_IDS: CharmId[] = CHARMS.map((c) => c.id);

const LEGACY_CHARM_MAP: Record<string, CharmId> = {
  gem: "amulet",
  coin: "penny",
  star: "prism",
  bolt: "fang",
  gear: "key",
  drop: "snowflake",
  ring: "lantern",
  pouch: "satchel",
  spool: "dream",
  comet: "compass",
  rainbow: "kaleido",
  moon: "ankh",
  crown: "regalia",
  trio: "horn",
  clock: "hourglass",
  twin: "wheel",
  burst: "dragonEye",
  sun: "sunburst",
  thorn: "skull",
  static: "chip",
};

export const charmFor = (id: CharmId): CharmDef | undefined =>
  CHARMS.find((charm) => charm.id === id);

const resolveCharmId = (raw: unknown): CharmId | null => {
  if (typeof raw !== "string") return null;
  if (CHARMS.some((c) => c.id === raw)) return raw as CharmId;
  return LEGACY_CHARM_MAP[raw] ?? null;
};

export const newCharmState = (): CharmState => ({
  owned: [...ALL_CHARM_IDS],
  equipped: [],
  slots: Array<CharmId | null>(CHARM_SLOTS).fill(null),
});

export function sanitizeCharmState(raw: unknown): CharmState {
  const value = raw && typeof raw === "object" ? (raw as Partial<CharmState>) : {};
  const slots = Array<CharmId | null>(CHARM_SLOTS).fill(null);
  const used = new Set<CharmId>();

  if (Array.isArray(value.slots)) {
    for (let i = 0; i < CHARM_SLOTS; i++) {
      const id = resolveCharmId(value.slots[i]);
      if (id && !used.has(id)) {
        slots[i] = id;
        used.add(id);
      }
    }
  } else if (Array.isArray(value.equipped)) {
    let slotIndex = 0;
    for (const entry of value.equipped) {
      if (slotIndex >= CHARM_SLOTS) break;
      const id = resolveCharmId(entry);
      if (id && !used.has(id)) {
        slots[slotIndex++] = id;
        used.add(id);
      }
    }
  }

  const equipped = slots.filter((id): id is CharmId => id !== null);
  return {
    owned: [...ALL_CHARM_IDS],
    equipped,
    slots,
  };
}

/**
 * Equips a charm from the charm inventory into a slot.
 * Once equipped, the charm leaves the unequipped inventory and sits in `slots[target]`.
 */
export function equipCharm(save: Save, id: CharmId, preferredSlot?: number): Save | null {
  if (!CHARMS.some((c) => c.id === id)) return null;
  if (save.charms.equipped.includes(id)) return null;

  const slots = [...save.charms.slots];
  let target = -1;
  if (preferredSlot !== undefined && preferredSlot >= 0 && preferredSlot < CHARM_SLOTS) {
    target = preferredSlot;
  } else {
    target = slots.findIndex((entry) => entry === null);
  }
  if (target < 0) return null;

  slots[target] = id;
  const equipped = slots.filter((entry): entry is CharmId => entry !== null);
  return {
    ...save,
    charms: {
      ...save.charms,
      owned: [...ALL_CHARM_IDS],
      slots,
      equipped,
    },
  };
}

/** Removes the charm from a slot so it returns to the charm inventory. */
export function unequipCharmSlot(save: Save, slotIndex: number): Save | null {
  if (slotIndex < 0 || slotIndex >= CHARM_SLOTS) return null;
  if (save.charms.slots[slotIndex] === null) return null;

  const slots = [...save.charms.slots];
  slots[slotIndex] = null;
  const equipped = slots.filter((entry): entry is CharmId => entry !== null);
  return {
    ...save,
    charms: {
      ...save.charms,
      owned: [...ALL_CHARM_IDS],
      slots,
      equipped,
    },
  };
}

export function unequipAllCharms(save: Save): Save | null {
  if (save.charms.equipped.length === 0) return null;
  return {
    ...save,
    charms: {
      owned: [...ALL_CHARM_IDS],
      equipped: [],
      slots: Array<CharmId | null>(CHARM_SLOTS).fill(null),
    },
  };
}

export function toggleCharm(save: Save, id: CharmId): Save | null {
  const slotIndex = save.charms.slots.indexOf(id);
  if (slotIndex >= 0) return unequipCharmSlot(save, slotIndex);
  return equipCharm(save, id);
}

export function charmBonuses(save: Save) {
  const bonuses = {
    luck: 1,
    value: 1,
    shiny: 1,
    crystal: 1,
    cursed: 1,
    glitched: 1,
    crit: 0,
    critPower: 1,
    autoPause: 1,
    luckyPace: 0,
    luckyPower: 0,
    bagYield: 0,
    gemYield: 1,
    offlineRate: 1,
    offlineCapHours: 0,
    ticketBonus: 0,
    craftSave: 0,
  };

  const seen = new Set<CharmId>();
  for (const id of save.charms.equipped.slice(0, CHARM_SLOTS)) {
    if (seen.has(id)) continue;
    seen.add(id);
    const def = charmFor(id);
    if (!def) continue;
    for (const buff of def.buffs) {
      switch (buff.kind) {
        case "luck": bonuses.luck *= buff.amount; break;
        case "value": bonuses.value *= buff.amount; break;
        case "shiny": bonuses.shiny *= buff.amount; break;
        case "crystal": bonuses.crystal *= buff.amount; break;
        case "cursed": bonuses.cursed *= buff.amount; break;
        case "glitched": bonuses.glitched *= buff.amount; break;
        case "allVariants":
          bonuses.shiny *= buff.amount;
          bonuses.crystal *= buff.amount;
          bonuses.cursed *= buff.amount;
          bonuses.glitched *= buff.amount;
          break;
        case "crit": bonuses.crit += buff.amount; break;
        case "critPower": bonuses.critPower *= buff.amount; break;
        case "autoPause": bonuses.autoPause *= buff.amount; break;
        case "luckyPace": bonuses.luckyPace += buff.amount; break;
        case "luckyPower": bonuses.luckyPower += buff.amount; break;
        case "bagYield": bonuses.bagYield += buff.amount; break;
        case "gemYield": bonuses.gemYield *= buff.amount; break;
        case "offlineRate": bonuses.offlineRate *= buff.amount; break;
        case "offlineCapHours": bonuses.offlineCapHours += buff.amount; break;
        case "ticketBonus": bonuses.ticketBonus += buff.amount; break;
      }
    }
  }
  bonuses.autoPause = Math.max(0.12, bonuses.autoPause);
  return bonuses;
}

export const charmSlotLimit = (_save: Save) => CHARM_SLOTS;
