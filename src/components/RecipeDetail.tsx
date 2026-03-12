import { AQUA, GLASS } from "../constants/theme";
import { Badge } from "./Badge";
import { Recipe } from "../types";
import { saveRecipe } from "../services/api";
import { useState } from "react";

interface RecipeDetailProps {
  recipe: Recipe;
  onClose: () => void;
  onAddToShoppingList: (items: string[]) => void;
  shoppingList: { name: string }[];
}

export function RecipeDetail({ recipe, onClose, onAddToShoppingList, shoppingList }: RecipeDetailProps) {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveRecipe(recipe);
      setSaved(true);
    } catch (err) {
      console.error("Failed to save recipe:", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(20,50,80,0.38)", backdropFilter: "blur(6px)",
        display: "flex", alignItems: "flex-end", justifyContent: "center",
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          ...GLASS, borderRadius: "24px 24px 0 0",
          width: "100%", maxWidth: 480,
          padding: "24px 20px 60px", maxHeight: "92vh", overflowY: "auto",
        }}
      >
        <div style={{ width: 40, height: 4, background: AQUA.accentLight, borderRadius: 99, margin: "0 auto 18px" }} />
        {recipe.image.startsWith("http") ? (
          <img
            src={recipe.image}
            alt={recipe.title}
            style={{
              width: 120, 
              height: 120, 
              borderRadius: 15,
              display: "block",
              margin: "0 auto 10px",
              objectFit: "cover",
            }}
          />
        ) : (
          <div style={{ fontSize: 48, textAlign: "center", marginBottom: 10 }}>{recipe.image}</div>
        )}
        <div style={{ fontWeight: 800, fontSize: 20, color: AQUA.text, textAlign: "center", marginBottom: 6 }}>{recipe.title}</div>
        <div style={{ fontSize: 13, color: AQUA.textSoft, textAlign: "center", marginBottom: 14, lineHeight: 1.5 }}>{recipe.description}</div>

        <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap", marginBottom: 20 }}>
          <Badge color={AQUA.accent}>⏱ {recipe.time}</Badge>
          <Badge color={AQUA.accent}>{recipe.difficulty}</Badge>
          {recipe.tags.map((t) => <Badge key={t} color={AQUA.accentDark}>{t}</Badge>)}
        </div>

        <div style={{ fontWeight: 700, fontSize: 14, color: AQUA.text, marginBottom: 10 }}>Ingredients</div>
        {recipe.ingredients.map((ing) => {
          const isMissing = recipe.missing.includes(ing);
          const isAdded = shoppingList.some((s) => s.name === ing);
          return (
            <div
              key={ing}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: `1px solid ${AQUA.glassBorder}` }}
            >
              <span>{isMissing ? "🛒" : "✅"}</span>
              <span style={{ flex: 1, fontSize: 13, color: isMissing ? AQUA.warn : AQUA.text }}>{ing}</span>
              {isMissing && (
                <button
                  onClick={() => onAddToShoppingList([ing])}
                  style={{
                    fontSize: 11, padding: "4px 10px", borderRadius: 8,
                    background: isAdded ? AQUA.ok + "22" : AQUA.accent + "22",
                    color: isAdded ? AQUA.ok : AQUA.accent,
                    border: "none", fontWeight: 700, cursor: "pointer",
                  }}
                >
                  {isAdded ? "✓ Added" : "+ Add"}
                </button>
              )}
            </div>
          );
        })}
        <button
          onClick={handleSave}
          disabled={saving || saved}
          style={{
            marginTop: 12, width: "100%", padding: "15px",
            background: saved ? AQUA.ok + "22" : "rgba(255,255,255,0.6)",
            color: saved ? AQUA.ok : AQUA.accent,
            border: `1.5px solid ${saved ? AQUA.ok : AQUA.accent}`,
            borderRadius: 16, fontSize: 16, fontWeight: 700,
            cursor: saving || saved ? "default" : "pointer",
          }}
        >
          {saving ? "Saving..." : saved ? "✓ Saved" : "🔖 Save Recipe"}
        </button>
        <button style={{
          marginTop: 22, width: "100%", padding: "15px",
          background: `linear-gradient(135deg, ${AQUA.accent}, ${AQUA.accentDark})`,
          color: "#fff", border: "none", borderRadius: 16,
          fontSize: 16, fontWeight: 700, cursor: "pointer",
          boxShadow: `0 4px 16px ${AQUA.accent}44`,
        }}>
          🍳 Start Cooking
        </button>
      </div>
    </div>
  );
}
