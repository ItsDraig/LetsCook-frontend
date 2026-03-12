import { useState } from "react";
import { AQUA } from "../constants/theme";
import { ALL_RECIPES } from "../constants/data";
import { RecipeCard } from "../components/RecipeCard";
import { RecipeDetail } from "../components/RecipeDetail";

const TAGS = ["All", "Quick", "Vegetarian", "High Protein", "Breakfast", "Italian", "Mediterranean", "Light"];

export function ExploreTab({ shoppingList, onAddToShoppingList }) {
  const [search, setSearch]       = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [selected, setSelected]   = useState(null);

  const filtered = ALL_RECIPES.filter((r) => {
    const matchSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag === "All" || r.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 110px" }}>
      {selected && (
        <RecipeDetail
          recipe={selected}
          onClose={() => setSelected(null)}
          onAddToShoppingList={onAddToShoppingList}
          shoppingList={shoppingList}
        />
      )}

      {/* Search */}
      <div style={{ position: "relative", marginBottom: 14 }}>
        <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search all recipes..."
          style={{
            width: "100%", padding: "12px 14px 12px 42px", borderRadius: 16,
            border: `1.5px solid ${AQUA.glassBorder}`, background: AQUA.glass,
            fontSize: 14, color: AQUA.text, outline: "none",
            backdropFilter: "blur(12px)", boxSizing: "border-box",
          }}
        />
      </div>

      {/* Tag filter pills */}
      <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 16, paddingBottom: 2 }}>
        {TAGS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTag(t)}
            style={{
              padding: "6px 14px", borderRadius: 999, whiteSpace: "nowrap",
              border: activeTag === t ? `2px solid ${AQUA.accent}` : `1.5px solid ${AQUA.glassBorder}`,
              background: activeTag === t ? AQUA.accent + "18" : "transparent",
              color: activeTag === t ? AQUA.accent : AQUA.textSoft,
              fontWeight: 600, fontSize: 12, cursor: "pointer",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 12, color: AQUA.textMuted, marginBottom: 10, fontWeight: 600 }}>
        {filtered.length} recipes
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 20px", color: AQUA.textMuted }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🍽</div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>No recipes found</div>
          <div style={{ fontSize: 12, marginTop: 4 }}>Try a different search or tag</div>
        </div>
      )}

      {filtered.map((r) => (
        <RecipeCard
          key={r.id}
          recipe={r}
          onClick={() => setSelected(r)}
          onAddToShoppingList={onAddToShoppingList}
          shoppingList={shoppingList}
        />
      ))}
    </div>
  );
}
