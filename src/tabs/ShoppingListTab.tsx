import { useState } from "react";
import { AQUA, GLASS } from "../constants/theme";

export function ShoppingListTab({ shoppingList, setShoppingList }) {
  const [newItem, setNewItem] = useState("");

  const addItem = () => {
    if (!newItem.trim()) return;
    setShoppingList((p) => [...p, { id: Date.now(), name: newItem.trim(), checked: false, source: "manual" }]);
    setNewItem("");
  };

  const toggle = (id) =>
    setShoppingList((p) => p.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)));

  const remove = (id) =>
    setShoppingList((p) => p.filter((i) => i.id !== id));

  const clearChecked = () =>
    setShoppingList((p) => p.filter((i) => !i.checked));

  const unchecked = shoppingList.filter((i) => !i.checked);
  const checked   = shoppingList.filter((i) => i.checked);

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 110px" }}>
      {/* Add item input */}
      <div style={{ ...GLASS, padding: "12px 14px", marginBottom: 16, display: "flex", gap: 10, alignItems: "center" }}>
        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
          placeholder="Add an item..."
          style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: 14, color: AQUA.text }}
        />
        <button
          onClick={addItem}
          style={{ background: AQUA.accent, color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}
        >
          + Add
        </button>
      </div>

      {/* Empty state */}
      {shoppingList.length === 0 && (
        <div style={{ textAlign: "center", padding: "48px 20px", color: AQUA.textMuted }}>
          <div style={{ fontSize: 52, marginBottom: 12 }}>🛒</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: AQUA.textSoft, marginBottom: 6 }}>Your list is empty</div>
          <div style={{ fontSize: 13, lineHeight: 1.6 }}>
            Add items above, or tap "+ List" on any recipe missing ingredients
          </div>
        </div>
      )}

      {/* To Buy */}
      {unchecked.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: AQUA.textMuted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
            To Buy · {unchecked.length}
          </div>
          {unchecked.map((item) => (
            <div key={item.id} style={{ ...GLASS, padding: "13px 16px", marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
              <div
                onClick={() => toggle(item.id)}
                style={{ width: 22, height: 22, borderRadius: 7, border: `2px solid ${AQUA.accent}`, cursor: "pointer", flexShrink: 0 }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: AQUA.text, fontWeight: 500 }}>{item.name}</div>
                {item.source !== "manual" && (
                  <div style={{ fontSize: 11, color: AQUA.textMuted }}>From recipe</div>
                )}
              </div>
              <button onClick={() => remove(item.id)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 15, color: AQUA.textMuted }}>🗑</button>
            </div>
          ))}
        </div>
      )}

      {/* Got it */}
      {checked.length > 0 && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: AQUA.textMuted, textTransform: "uppercase", letterSpacing: 1 }}>
              Got it · {checked.length}
            </div>
            <button onClick={clearChecked} style={{ fontSize: 11, color: AQUA.danger, background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
              Clear all
            </button>
          </div>
          {checked.map((item) => (
            <div key={item.id} style={{ ...GLASS, padding: "13px 16px", marginBottom: 8, display: "flex", alignItems: "center", gap: 12, opacity: 0.55 }}>
              <div
                onClick={() => toggle(item.id)}
                style={{
                  width: 22, height: 22, borderRadius: 7,
                  background: AQUA.ok, border: `2px solid ${AQUA.ok}`,
                  cursor: "pointer", flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 12, fontWeight: 700,
                }}
              >✓</div>
              <div style={{ flex: 1, fontSize: 14, color: AQUA.textMuted, textDecoration: "line-through" }}>{item.name}</div>
              <button onClick={() => remove(item.id)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 15, color: AQUA.textMuted }}>🗑</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
