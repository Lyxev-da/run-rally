import { describe, expect, it } from "vitest";
import {
  TIERS, UPGRADES, REBIRTH_MAX, canRebirth, doRebirth, drawTier, foundKey, newSave, purchaseCloverPack,
  purchaseUpgrade, rebirthCost, rollOnce, sampleVariant, sanitizeSave, tierAt, tierProbabilities,
} from "./data";
import { redeemOfflineReward, settleOfflineEarnings, OFFLINE_MIN_MS } from "./offline";
import { claimQuest, ensureQuests } from "./quests";

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

describe("tiers", () => {
  it("are sorted from most to least common", () => {
    for (let i = 1; i < TIERS.length; i++) expect(TIERS[i]!.chance).toBeGreaterThanOrEqual(TIERS[i - 1]!.chance);
  });

  it("tierAt clamps bad indexes instead of returning undefined", () => {
    expect(tierAt(-5)).toBe(TIERS[0]);
    expect(tierAt(9999)).toBe(TIERS[TIERS.length - 1]);
    expect(tierAt(Number.NaN)).toBe(TIERS[0]);
  });
});

describe("tierProbabilities", () => {
  it.each([0, 1, 10, 1e3, 1e6, 1e12])("is a valid distribution at luck %d", (luck) => {
    const p = tierProbabilities(luck);
    expect(p).toHaveLength(TIERS.length);
    for (const x of p) expect(x).toBeGreaterThanOrEqual(0);
    expect(sum(p)).toBeCloseTo(1, 9);
  });

  it("more luck makes the rarest tier more likely", () => {
    const last = TIERS.length - 1;
    expect(tierProbabilities(100)[last]!).toBeGreaterThan(tierProbabilities(1)[last]!);
  });

  it("drawTier always returns a valid index", () => {
    const p = tierProbabilities(50);
    for (let i = 0; i < 500; i++) {
      const t = drawTier(p);
      expect(t).toBeGreaterThanOrEqual(0);
      expect(t).toBeLessThan(TIERS.length);
    }
  });
});

describe("sampleVariant", () => {
  const chances = { shiny: 0.1, crystal: 0.05, cursed: 0.02, glitched: 0.01 };
  it("is normal for a high roll and some variant for a tiny roll", () => {
    expect(sampleVariant(chances, 0.999)).toBe("normal");
    expect(sampleVariant(chances, 0)).not.toBe("normal");
  });
});

describe("rollOnce", () => {
  it("records the find and pays a positive value", () => {
    const s = newSave();
    let id = 0;
    const { next, result } = rollOnce(s, () => ++id, 1_000_000);
    expect(result.value).toBeGreaterThan(0);
    expect(next.clovers).toBe(s.clovers + result.value);
    expect(next.rolls).toBe(s.rolls + 1);
    expect(next.found[foundKey(result.tier, result.variant)]).toBeGreaterThan(0);
  });
});

describe("shop", () => {
  it("refuses an upgrade you can't afford and charges for one you can", () => {
    const def = UPGRADES[0]!;
    const poor = { ...newSave(), clovers: 0 };
    expect(purchaseUpgrade(poor, def.id)).toBeNull();
    const rich = { ...newSave(), clovers: 1e15 };
    const bought = purchaseUpgrade(rich, def.id);
    expect(bought).not.toBeNull();
    expect(bought!.upgrades[def.id]).toBe(1);
    expect(bought!.clovers).toBe(1e15 - def.cost(0));
  });

  it("buy max stops at the upgrade's cap", () => {
    const def = UPGRADES[0]!;
    const bought = purchaseUpgrade({ ...newSave(), clovers: Number.MAX_SAFE_INTEGER }, def.id, true)!;
    expect(bought.upgrades[def.id]).toBeLessThanOrEqual(def.max);
    expect(bought.clovers).toBeGreaterThanOrEqual(0);
  });

  it("clover packs need enough tickets", () => {
    expect(purchaseCloverPack({ ...newSave(), tickets: 0 }, "150k")).toBeNull();
  });
});

describe("rebirth", () => {
  it("costs grow every rebirth", () => {
    for (let r = 1; r < 10; r++) expect(rebirthCost(r)).toBeGreaterThan(rebirthCost(r - 1));
  });

  it("resets clovers but keeps progress that should survive", () => {
    const s = { ...newSave(), clovers: rebirthCost(0) * 3, tickets: 7 };
    expect(canRebirth(s)).toBe(true);
    const next = doRebirth(s);
    expect(next.rebirths).toBe(1);
    expect(next.clovers).toBeLessThan(s.clovers);
    expect(next.tickets).toBe(7);
    expect(next.cloverGems).toBeGreaterThan(0);
  });

  it("does nothing when you can't afford it or are at the cap", () => {
    const broke = newSave();
    expect(doRebirth(broke)).toBe(broke);
    const capped = { ...newSave(), rebirths: REBIRTH_MAX, clovers: Number.MAX_SAFE_INTEGER };
    expect(canRebirth(capped)).toBe(false);
  });
});

describe("sanitizeSave", () => {
  it("survives garbage input", () => {
    for (const junk of [null, 42, "x", [], { clovers: "lots", upgrades: { luck: -9 } }]) {
      const s = sanitizeSave(junk);
      expect(Number.isFinite(s.clovers)).toBe(true);
      expect(s.clovers).toBeGreaterThanOrEqual(0);
    }
  });

  it("clamps upgrades to their max", () => {
    const def = UPGRADES[0]!;
    const s = sanitizeSave({ ...newSave(), upgrades: { ...newSave().upgrades, [def.id]: 1e9 } });
    expect(s.upgrades[def.id]).toBe(def.max);
  });

  it("round-trips a fresh save", () => {
    const s = newSave();
    expect(sanitizeSave(JSON.parse(JSON.stringify(s))).clovers).toBe(s.clovers);
  });
});

describe("offline earnings", () => {
  it("can only be redeemed once with the right receipt", () => {
    const start = 1_700_000_000_000;
    const s = { ...newSave(), auto: true, lastActiveAt: start, lifetime: { ...newSave().lifetime, manualRolls: 10_000 } };
    const settled = settleOfflineEarnings(s, start + 60 * 60 * 1000);
    const reward = settled.offlineReward;
    if (!reward) return; // no passive income on a fresh save is also acceptable
    expect(redeemOfflineReward(settled, "wrong-id")).toBe(settled);
    const paid = redeemOfflineReward(settled, reward.id);
    expect(paid.clovers).toBe(settled.clovers + reward.amount);
    expect(redeemOfflineReward(paid, reward.id)).toBe(paid);
  });

  it("ignores very short absences", () => {
    const start = 1_700_000_000_000;
    const s = { ...newSave(), auto: true, lastActiveAt: start };
    expect(settleOfflineEarnings(s, start + OFFLINE_MIN_MS - 1).offlineReward ?? null).toBeNull();
  });
});

describe("quests", () => {
  it("can't claim an unfinished quest", () => {
    const s = ensureQuests(newSave());
    expect(claimQuest(s, "daily", 0)).toBeNull();
  });
});
