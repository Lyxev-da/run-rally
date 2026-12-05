import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { RARITIES, type Save } from "../game/data";
import { CHARMS, CHARM_SLOTS, charmFor, type CharmDef, type CharmId } from "../game/charms";
import { Modal } from "./panels";
import { Block, BlockButton, PixelIcon } from "./ui";

/**
 * Eight equip slots, all unlocked, arranged on the ritual circle:
 * one on top, two wide, two tucked in, then three along the base.
 */
const SLOT_LAYOUT: Array<{ col: number; row: number }> = [
  { col: 3, row: 1 },
  { col: 1, row: 2 }, { col: 5, row: 2 },
  { col: 2, row: 3 }, { col: 4, row: 3 },
  { col: 1, row: 4 }, { col: 3, row: 4 }, { col: 5, row: 4 },
];

type HoveredCharm = {
  charm: CharmDef;
  rect: DOMRect;
  source: { kind: "inventory" } | { kind: "slot"; slotIndex: number };
};

const rarityColorFor = (rarityId: CharmDef["rarity"]) =>
  RARITIES.find((r) => r.id === rarityId)?.color ?? "#ffffff";

function CharmHoverPopup({ hovered, slotsFull }: { hovered: HoveredCharm; slotsFull: boolean }) {
  const popRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number; ready: boolean }>({
    left: hovered.rect.left,
    top: hovered.rect.top,
    ready: false,
  });

  useLayoutEffect(() => {
    const el = popRef.current;
    if (!el) return;
    const width = el.offsetWidth || 268;
    const height = el.offsetHeight || 160;
    const gap = 10;
    const margin = 12;

    let left = hovered.rect.left + hovered.rect.width / 2 - width / 2;
    left = Math.max(margin, Math.min(window.innerWidth - width - margin, left));

    let top = hovered.rect.top - height - gap;
    if (top < margin) {
      top = Math.min(window.innerHeight - height - margin, hovered.rect.bottom + gap);
    }

    setPos({ left: Math.round(left), top: Math.round(top), ready: true });
  }, [hovered]);

  const { charm, source } = hovered;
  const rarityColor = rarityColorFor(charm.rarity);

  return createPortal(
    <div
      ref={popRef}
      role="tooltip"
      className={`charm-popup${(charm as CharmDef).rainbow ? " is-rainbow" : ""}`}
      style={{
        left: `${pos.left}px`,
        top: `${pos.top}px`,
        opacity: pos.ready ? 1 : 0,
        "--h": charm.hue,
        "--charm-rarity": rarityColor,
      } as CSSProperties}
    >
      <Block tone="dark" className="charm-popup-blk" faceClassName="charm-popup-face">
        <div className="charm-popup-head">
          <div className="charm-popup-icon-well px">
            <PixelIcon name={charm.icon} className="charm-popup-icon" />
          </div>
          <div className="charm-popup-titles">
            <span className="tx-stroke charm-popup-rarity" style={{ color: rarityColor }}>
              {charm.rarity.toUpperCase()} CHARM
            </span>
            <span className="tx-stroke charm-popup-name">{charm.name}</span>
          </div>
        </div>

        <div className="charm-popup-buffs">
          {charm.buffs.map((buff, idx) => (
            <div key={idx} className="charm-popup-buff px">
              <PixelIcon name={buff.icon} className="charm-popup-buff-icon" />
              <span className="tx-stroke charm-popup-buff-label">{buff.label}</span>
            </div>
          ))}
        </div>

        <p className="tx-label charm-popup-desc">{charm.description}</p>

        <span className={`tx-stroke charm-popup-hint${source.kind === "slot" ? " is-equipped" : slotsFull ? " is-full" : ""}`}>
          {source.kind === "slot"
            ? `SLOT ${source.slotIndex + 1} • CLICK TO UNEQUIP`
            : slotsFull
              ? "ALL 8 SLOTS FULL • UNEQUIP ONE FIRST"
              : "CLICK TO EQUIP"}
        </span>
      </Block>
    </div>,
    document.body,
  );
}

export function CharmsModal({
  save,
  onEquip,
  onUnequipSlot,
  onUnequipAll,
  onClose,
}: {
  save: Save;
  onEquip: (id: CharmId, preferredSlot?: number) => boolean;
  onUnequipSlot: (slotIndex: number) => void;
  onUnequipAll: () => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedEmptySlot, setSelectedEmptySlot] = useState<number | null>(null);
  const [hovered, setHovered] = useState<HoveredCharm | null>(null);
  const [fullNotice, setFullNotice] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const slots = save.charms.slots;
  const equippedIds = save.charms.equipped;
  const equippedSet = useMemo(() => new Set<CharmId>(equippedIds), [equippedIds]);
  const slotsFull = equippedIds.length >= CHARM_SLOTS;

  useEffect(() => {
    if (selectedEmptySlot !== null && slots[selectedEmptySlot] !== null) {
      setSelectedEmptySlot(null);
    }
  }, [slots, selectedEmptySlot]);

  useEffect(() => {
    if (!fullNotice) return;
    const t = window.setTimeout(() => setFullNotice(false), 1600);
    return () => window.clearTimeout(t);
  }, [fullNotice]);

  useEffect(() => {
    const clearHover = () => setHovered(null);
    window.addEventListener("resize", clearHover);
    window.addEventListener("scroll", clearHover, true);
    return () => {
      window.removeEventListener("resize", clearHover);
      window.removeEventListener("scroll", clearHover, true);
    };
  }, []);

  const inventoryCharms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHARMS.filter((charm) => {
      if (equippedSet.has(charm.id)) return false;
      if (!q) return true;
      if (charm.name.toLowerCase().includes(q)) return true;
      if (charm.rarity.toLowerCase().includes(q)) return true;
      if (charm.description.toLowerCase().includes(q)) return true;
      return charm.buffs.some((b) => b.label.toLowerCase().includes(q));
    });
  }, [equippedSet, query]);

  const showHover = (
    el: HTMLElement,
    charm: CharmDef,
    source: HoveredCharm["source"],
  ) => {
    setHovered({ charm, rect: el.getBoundingClientRect(), source });
  };

  const handleEquipClick = (id: CharmId) => {
    setHovered(null);
    const target = selectedEmptySlot !== null && slots[selectedEmptySlot] === null ? selectedEmptySlot : undefined;
    const ok = onEquip(id, target);
    if (!ok) {
      setFullNotice(true);
    } else {
      setSelectedEmptySlot(null);
    }
  };

  const handleSlotClick = (index: number) => {
    const current = slots[index];
    setHovered(null);
    if (current !== null) {
      onUnequipSlot(index);
      return;
    }
    setSelectedEmptySlot((prev) => (prev === index ? null : index));
  };

  return (
    <Modal title="CHARMS!" headTone="tint" headHue={286} icon="charms" onClose={onClose} className="enchants-modal charms-modal">
      <div className="ench-toolbar">
        {equippedIds.length > 0 && (
          <BlockButton
            tone="red"
            className="charm-unequip-all"
            faceClassName="charm-unequip-all-face"
            onClick={() => {
              setHovered(null);
              onUnequipAll();
            }}
            aria-label="Unequip all charms"
          >
            <span className="tx-stroke">UNEQUIP ALL</span>
          </BlockButton>
        )}
        <label className="ench-search" htmlFor="charms-search">
          <PixelIcon name="lens" className="ench-search-icon" />
          <input
            id="charms-search"
            className="ench-search-input"
            type="text"
            placeholder="Search charms..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search charms"
          />
        </label>
      </div>

      <div className="ench-body">
        <Block tone="dark" className="ench-slots" faceClassName="ench-slots-face">
          <div className="ench-stage">
            <svg className="ench-circle" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="86" />
              <circle cx="100" cy="100" r="58" />
              <polygon points="100,14 144.3,202.2 22.9,82.8 177.1,82.8 55.7,202.2" />
            </svg>
            <div
              className="ench-slot-grid"
              role="group"
              aria-label={`Charm slots, ${equippedIds.length} of ${CHARM_SLOTS} equipped`}
            >
              {SLOT_LAYOUT.map((pos, index) => {
                const charmId = slots[index];
                const charm = charmId ? charmFor(charmId) : undefined;
                const isSelectedEmpty = charm === undefined && selectedEmptySlot === index;
                const rarityColor = charm ? rarityColorFor(charm.rarity) : undefined;

                return (
                  <button
                    key={index}
                    type="button"
                    className={`ench-slot px${charm ? " is-filled" : ""}${charm?.rainbow ? " is-rainbow" : ""}${isSelectedEmpty ? " is-target" : ""}`}
                    style={{
                      "--i": index,
                      "--h": charm?.hue ?? 286,
                      "--charm-rarity": rarityColor ?? "#ffffff",
                      gridColumn: `${pos.col} / span 2`,
                      gridRow: pos.row,
                    } as CSSProperties}
                    onClick={() => handleSlotClick(index)}
                    onPointerEnter={(e) => {
                      if (charm) showHover(e.currentTarget, charm, { kind: "slot", slotIndex: index });
                    }}
                    onPointerLeave={() => setHovered((curr) => (curr?.source.kind === "slot" && curr.source.slotIndex === index ? null : curr))}
                    onFocus={(e) => {
                      if (charm) showHover(e.currentTarget, charm, { kind: "slot", slotIndex: index });
                    }}
                    onBlur={() => setHovered((curr) => (curr?.source.kind === "slot" && curr.source.slotIndex === index ? null : curr))}
                    aria-label={
                      charm
                        ? `Charm slot ${index + 1}: ${charm.name} equipped. Click to unequip`
                        : `Charm slot ${index + 1}, empty`
                    }
                  >
                    {charm ? (
                      <PixelIcon name={charm.icon} className="charm-slot-icon" />
                    ) : (
                      <span className="ench-slot-plus tx-stroke" aria-hidden="true">+</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          <span className={`tx-stroke ench-slots-caption${fullNotice ? " is-alert" : ""}`}>
            {fullNotice
              ? "ALL 8 SLOTS FULL! CLICK A SLOT TO UNEQUIP"
              : selectedEmptySlot !== null
                ? `PICK A CHARM FOR SLOT ${selectedEmptySlot + 1}`
                : `CHARM SLOTS • ${equippedIds.length}/${CHARM_SLOTS} EQUIPPED`}
          </span>
        </Block>

        <Block tone="metal" className="ench-list" faceClassName="ench-list-face" aria-label="Charm inventory">
          <div ref={listRef} className="charm-list-scroll">
            {inventoryCharms.length === 0 ? (
              <div className="charm-empty">
                <PixelIcon name="charms" muted className="charm-empty-icon" />
                <span className="tx-stroke charm-empty-title">
                  {query.trim() ? "NO MATCHING CHARMS" : "ALL CHARMS EQUIPPED"}
                </span>
              </div>
            ) : (
              <div className="ench-list-grid" role="list" aria-label="Unequipped charms">
                {inventoryCharms.map((charm) => {
                  const rarityColor = rarityColorFor(charm.rarity);
                  return (
                    <button
                      key={charm.id}
                      type="button"
                      role="listitem"
                      className={`charm-tile px is-${charm.rarity}${(charm as CharmDef).rainbow ? " is-rainbow" : ""}`}
                      style={{
                        "--h": charm.hue,
                        "--charm-rarity": rarityColor,
                      } as CSSProperties}
                      onClick={() => handleEquipClick(charm.id)}
                      onPointerEnter={(e) => showHover(e.currentTarget, charm, { kind: "inventory" })}
                      onPointerLeave={() => setHovered((curr) => (curr?.charm.id === charm.id && curr.source.kind === "inventory" ? null : curr))}
                      onFocus={(e) => showHover(e.currentTarget, charm, { kind: "inventory" })}
                      onBlur={() => setHovered((curr) => (curr?.charm.id === charm.id && curr.source.kind === "inventory" ? null : curr))}
                      aria-label={`${charm.name}. Hover or focus for buffs, click to equip`}
                    >
                      <span className="charm-tile-pip" aria-hidden="true" />
                      <PixelIcon name={charm.icon} className="charm-tile-icon" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Block>
      </div>

      {hovered && <CharmHoverPopup hovered={hovered} slotsFull={slotsFull} />}
    </Modal>
  );
}
