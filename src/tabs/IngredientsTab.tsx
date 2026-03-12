import { useState } from "react";
import { AQUA, GLASS } from "../constants/theme";
import { MOCK_INGREDIENTS } from "../constants/data";
import { daysUntil, expiryColor, expiryLabel } from "../utils/expiry";
import { AddModal } from "../components/AddModal";

export function IngredientsTab() {
  const [items, setItems] = useState(MOCK_INGREDIENTS);
  const [showAdd, setShowAdd] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch] = useState("");

  // Group duplicate ingredient names together
  const grouped = {};
  items.forEach((i) => {
    const key = i.name.toLowerCase();
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(i);
  });

  const filtered = Object.entries(grouped).filter(([key]) =>
    key.includes(search.toLowerCase())
  );

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 110px" }}>
      {showAdd && (
        <AddModal
          onClose={() => setShowAdd(false)}
          onAdd={(item) => setItems((p) => [...p, item])}
        />
      )}

      {/* Search */}
      <div style={{ position: "relative", marginBottom: 14 }}>
        <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search ingredients..."
          style={{
            width: "100%", padding: "12px 14px 12px 42px", borderRadius: 16,
            border: `1.5px solid ${AQUA.glassBorder}`, background: AQUA.glass,
            fontSize: 14, color: AQUA.text, outline: "none",
            backdropFilter: "blur(12px)", boxSizing: "border-box",
          }}
        />
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        {[
          { label: "Total",         value: items.length,                                                                       color: AQUA.accent },
          { label: "Expiring Soon", value: items.filter((i) => { const d = daysUntil(i.expiry); return d >= 0 && d <= 5; }).length, color: AQUA.warn   },
          { label: "Expired",       value: items.filter((i) => daysUntil(i.expiry) < 0).length,                                color: AQUA.danger },
        ].map((s) => (
          <div key={s.label} style={{ ...GLASS, flex: 1, padding: "10px 12px", textAlign: "center", borderRadius: 16 }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 10, color: AQUA.textMuted, fontWeight: 600 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Ingredient rows */}
      {filtered.map(([key, dupes]) => {
        const isDupe = dupes.length > 1;
        const isOpen = expanded === key;
        const soonest = [...dupes].sort((a, b) => new Date(a.expiry) - new Date(b.expiry))[0];
        const days = daysUntil(soonest.expiry);
        const hasSoon    = dupes.some((i) => { const d = daysUntil(i.expiry); return d >= 0 && d <= 5; });
        const hasExpired = dupes.some((i) => daysUntil(i.expiry) < 0);

        return (
          <div key={key} style={{ marginBottom: 10 }}>
            {/* Row */}
            <div
              onClick={() => isDupe && setExpanded(isOpen ? null : key)}
              style={{
                ...GLASS, padding: "14px 16px",
                display: "flex", alignItems: "center", gap: 12,
                cursor: isDupe ? "pointer" : "default",
                borderLeft: `4px solid ${expiryColor(days)}`,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: AQUA.text }}>{soonest.name}</span>
                  {/* Red dot for expiring / expired items */}
                  {(hasSoon || hasExpired) && (
                    <span style={{
                      width: 8, height: 8, borderRadius: "50%",
                      background: hasExpired ? AQUA.danger : AQUA.warn,
                      display: "inline-block",
                      boxShadow: `0 0 0 2px ${(hasExpired ? AQUA.danger : AQUA.warn) + "44"}`,
                      flexShrink: 0,
                    }} />
                  )}
                  {isDupe && (
                    <span style={{ background: AQUA.accent + "22", color: AQUA.accent, borderRadius: 999, padding: "1px 8px", fontSize: 11, fontWeight: 700 }}>
                      {dupes.length}×
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: AQUA.textMuted, marginTop: 2 }}>
                  {soonest.quantity} {soonest.unit} · {soonest.category}
                  {isDupe && " · tap to expand"}
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: expiryColor(days), background: expiryColor(days) + "18", borderRadius: 8, padding: "3px 9px" }}>
                {expiryLabel(days)}
              </div>
              {!isDupe && (
                <button onClick={() => setItems((p) => p.filter((i) => i.id !== soonest.id))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16, color: AQUA.textMuted }}>🗑</button>
              )}
              {isDupe && <span style={{ color: AQUA.textMuted, fontSize: 12 }}>{isOpen ? "▲" : "▼"}</span>}
            </div>

            {/* Expanded duplicate entries */}
            {isDupe && isOpen && (
              <div style={{ marginTop: 4, paddingLeft: 12, display: "flex", flexDirection: "column", gap: 6 }}>
                {[...dupes]
                  .sort((a, b) => new Date(a.expiry) - new Date(b.expiry))
                  .map((item) => {
                    const d = daysUntil(item.expiry);
                    return (
                      <div key={item.id} style={{ ...GLASS, padding: "10px 14px", borderRadius: 14, display: "flex", alignItems: "center", borderLeft: `3px solid ${expiryColor(d)}` }}>
                        <div style={{ flex: 1 }}>
                          <span style={{ fontSize: 13, color: AQUA.text }}>{item.quantity} {item.unit}</span>
                          <span style={{ fontSize: 12, color: AQUA.textMuted, marginLeft: 8 }}>
                            Exp {new Date(item.expiry).toLocaleDateString("en-CA", { month: "short", day: "numeric" })}
                          </span>
                        </div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: expiryColor(d), background: expiryColor(d) + "18", borderRadius: 8, padding: "2px 8px", marginRight: 8 }}>
                          {expiryLabel(d)}
                        </div>
                        <button onClick={() => setItems((p) => p.filter((i) => i.id !== item.id))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 15, color: AQUA.textMuted }}>🗑</button>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        );
      })}

      {/* FAB */}
      <button
        onClick={() => setShowAdd(true)}
        style={{
          position: "fixed", bottom: 96, right: 24,
          width: 56, height: 56, borderRadius: "50%",
          background: `linear-gradient(135deg, ${AQUA.accentLight}, ${AQUA.accent})`,
          border: "none", boxShadow: `0 6px 20px ${AQUA.accent}55`,
          fontSize: 28, color: "#fff", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 50,
        }}
      >+</button>
    </div>
  );
}
