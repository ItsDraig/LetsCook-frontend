import { useState } from "react";
import { AQUA, GLASS } from "../constants/theme";
import { Recipe, ShoppingItem } from "../types";
import { fetchRecipeDetail, normalizeRecipeDetail } from "../services/spoonacular";
import { RecipeCard } from "../components/RecipeCard";
import { RecipeDetail } from "../components/RecipeDetail";

interface RecipesTabProps {
  shoppingList: ShoppingItem[];
  onAddToShoppingList: (items: string[]) => void;
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
}

const FILTERS = [
  { id: "all",   label: "All"       },
  { id: "ready", label: "✅ Ready"  },
  { id: "close", label: "🛒 Almost" },
];

export function RecipesTab({ shoppingList, onAddToShoppingList, recipes, loading, error }: RecipesTabProps) {
  const [filter, setFilter]           = useState("all");
  const [selected, setSelected]       = useState<Recipe | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [aiLoading, setAiLoading]     = useState(false);
  const [aiRecipe, setAiRecipe]       = useState<Recipe | null>(null);

  const displayed = recipes.filter((r) => {
    if (filter === "ready") return r.missing.length === 0;
    if (filter === "close") return r.missing.length > 0;
    return true;
  });

  // Fetch full recipe details when a card is tapped
  const handleSelectRecipe = async (recipe: Recipe) => {
    setDetailLoading(true);
    try {
      const detail = await fetchRecipeDetail(recipe.id);
      setSelected(normalizeRecipeDetail(detail, recipe.missing));
    } catch {
      setSelected(recipe); // fall back to partial data if detail fetch fails
    } finally {
      setDetailLoading(false);
    }
  };

  const handleAISuggest = () => {
    setAiLoading(true);
    // TODO: replace with real OpenAI API call
    setTimeout(() => {
      setAiLoading(false);
      setAiRecipe({
        id: 99, title: "Egg & Tomato Shakshuka", time: "20 min", difficulty: "Easy",
        missing: [],
        ingredients: ["Eggs", "Tomatoes", "Onion", "Garlic", "Olive Oil"],
        image: "🥚", tags: ["Breakfast", "Mediterranean"],
        description: "AI-generated: Rich tomato sauce with poached eggs.",
      });
    }, 2000);
  };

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

      {/* Detail loading overlay */}
      {detailLoading && (
        <div style={{ position: "fixed", inset: 0, zIndex: 150, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(20,50,80,0.2)", backdropFilter: "blur(3px)" }}>
          <div style={{ ...GLASS, padding: "20px 32px", borderRadius: 20, fontSize: 14, color: AQUA.text, fontWeight: 600 }}>
            Loading recipe...
          </div>
        </div>
      )}

      {/* AI suggestion banner */}
      <div style={{ ...GLASS, padding: "14px 16px", marginBottom: 16, background: "linear-gradient(135deg, rgba(33,150,196,0.13), rgba(21,101,160,0.07))", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: AQUA.text }}>✨ AI Recipe Generator</div>
          <div style={{ fontSize: 12, color: AQUA.textSoft, marginTop: 2 }}>Creative suggestions from what you have</div>
        </div>
        <button
          onClick={handleAISuggest}
          disabled={aiLoading}
          style={{ background: `linear-gradient(135deg, ${AQUA.accent}, ${AQUA.accentDark})`, color: "#fff", border: "none", borderRadius: 12, padding: "10px 16px", fontWeight: 700, fontSize: 13, cursor: aiLoading ? "wait" : "pointer", whiteSpace: "nowrap" }}
        >
          {aiLoading ? "⏳..." : "Suggest"}
        </button>
      </div>

      {/* AI result */}
      {aiRecipe && (
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: AQUA.accent, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>✨ AI Suggestion</div>
          <RecipeCard recipe={aiRecipe} onClick={() => handleSelectRecipe(aiRecipe)} onAddToShoppingList={onAddToShoppingList} shoppingList={shoppingList} />
        </div>
      )}

      {/* Filter pills */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {FILTERS.map((f) => (
          <button key={f.id} onClick={() => setFilter(f.id)} style={{ padding: "7px 16px", borderRadius: 999, border: filter === f.id ? `2px solid ${AQUA.accent}` : `1.5px solid ${AQUA.glassBorder}`, background: filter === f.id ? AQUA.accent + "18" : "transparent", color: filter === f.id ? AQUA.accent : AQUA.textSoft, fontWeight: 600, fontSize: 12, cursor: "pointer" }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Loading state */}
      {loading && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ ...GLASS, height: 100, borderRadius: 20, opacity: 0.5, animation: "pulse 1.5s infinite" }} />
          ))}
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div style={{ ...GLASS, padding: "12px 16px", marginBottom: 14, borderLeft: `4px solid ${AQUA.warn}`, fontSize: 12, color: AQUA.warn, fontWeight: 600 }}>
          ⚠️ {error}
        </div>
      )}

      {/* Recipe list */}
      {!loading && (
        <>
          <div style={{ fontSize: 12, color: AQUA.textMuted, marginBottom: 10, fontWeight: 600 }}>
            {displayed.length} recipes found
          </div>
          {displayed.map((r) => (
            <RecipeCard
              key={r.id}
              recipe={r}
              onClick={() => handleSelectRecipe(r)}
              onAddToShoppingList={onAddToShoppingList}
              shoppingList={shoppingList}
            />
          ))}
        </>
      )}
    </div>
  );
}
