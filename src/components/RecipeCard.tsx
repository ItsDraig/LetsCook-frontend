import { AQUA, GLASS } from "../constants/theme";
import { Badge } from "./Badge";
import { Recipe } from "../types";

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
  onAddToShoppingList: (items: string[]) => void;
  shoppingList: { name: string }[];
}

export function RecipeCard({ recipe, onClick, onAddToShoppingList, shoppingList }: RecipeCardProps) {
  const allAdded =
    recipe.missing.length > 0 &&
    recipe.missing.every((m) => shoppingList.some((s) => s.name === m));

  const borderColor =
    recipe.missing.length === 0
      ? AQUA.ok
      : recipe.missing.length === 1
      ? AQUA.warn
      : AQUA.accentLight;

  return (
    <div
      onClick={onClick}
      style={{ ...GLASS, padding: "15px", marginBottom: 11, cursor: "pointer", borderLeft: `4px solid ${borderColor}` }}
    >
      <div style={{ display: "flex", gap: 13, alignItems: "flex-start" }}>
        {recipe.image.startsWith("http") ? (
          <img
            src={recipe.image}
            alt={recipe.title}
            style={{
              width: 56, height: 56, borderRadius: 15,
              flexShrink: 0, objectFit: "cover",
            }}
          />
        ) : (
          <div style={{
            width: 56, height: 56, borderRadius: 15, flexShrink: 0,
            background: `linear-gradient(135deg, ${AQUA.accentLight}33, ${AQUA.accent}22)`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28,
          }}>
            {recipe.image}
          </div>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: AQUA.text, marginBottom: 3 }}>{recipe.title}</div>
          <div style={{ fontSize: 12, color: AQUA.textSoft, marginBottom: 7, lineHeight: 1.4 }}>{recipe.description}</div>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
            <Badge color={AQUA.textMuted}>⏱ {recipe.time}</Badge>
            <Badge color={AQUA.textMuted}>{recipe.difficulty}</Badge>
            {recipe.tags.map((t) => <Badge key={t} color={AQUA.accent}>{t}</Badge>)}
          </div>
        </div>
      </div>

      {recipe.missing.length > 0 && (
        <div style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{
            flex: 1, padding: "6px 11px", borderRadius: 11,
            background: AQUA.warn + "18", fontSize: 12, color: AQUA.warn, fontWeight: 600,
          }}>
            🛒 Need: {recipe.missing.join(", ")}
          </div>
          {onAddToShoppingList && (
            <button
              onClick={(e) => { e.stopPropagation(); onAddToShoppingList(recipe.missing); }}
              style={{
                padding: "6px 12px", borderRadius: 11,
                background: allAdded ? AQUA.ok + "22" : AQUA.accent,
                color: allAdded ? AQUA.ok : "#fff",
                border: "none", fontSize: 11, fontWeight: 700,
                cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
              }}
            >
              {allAdded ? "✓ Added" : "+ List"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
