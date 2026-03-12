import { useState, useEffect } from "react";
import { AQUA } from "./constants/theme";
import { MOCK_INGREDIENTS, ALL_RECIPES } from "./constants/data";
import { daysUntil } from "./utils/expiry";
import { Recipe, ShoppingItem } from "./types";
import { fetchRecipesByIngredients, fetchRecipesDetailed } from "./services/spoonacular";
import { IngredientsTab }  from "./tabs/IngredientsTab";
import { RecipesTab }      from "./tabs/RecipesTab";
import { ExploreTab }      from "./tabs/ExploreTab";
import { ShoppingListTab } from "./tabs/ShoppingListTab";
import { ProfileTab }      from "./tabs/ProfileTab";

const TAB_CONFIG = [
  { id: "ingredients", icon: "🧂", label: "Pantry"                 },
  { id: "explore",     icon: "🔎", label: "Explore"                },
  { id: "recipes",     icon: "👨‍🍳", label: "Cook!", center: true   },
  { id: "shopping",    icon: "🛒", label: "List"                   },
  { id: "profile",     icon: "👤", label: "Profile"                },
];

const TITLES: Record<string, string> = {
  ingredients: "My Pantry",
  explore:     "Explore",
  recipes:     "Let's Cook!",
  shopping:    "Shopping List",
  profile:     "My Profile",
};

export default function App() {
  const [tab, setTab]                           = useState("ingredients");
  const [shoppingList, setShoppingList]         = useState<ShoppingItem[]>([]);
  const [recipes, setRecipes]                   = useState<Recipe[]>(ALL_RECIPES);
  const [recipesLoading, setRecipesLoading]     = useState(true);
  const [recipesError, setRecipesError]         = useState<string | null>(null);

  // Fetch recipes once on app load based on current pantry
  useEffect(() => {
    const ingredientNames = [...new Set(MOCK_INGREDIENTS.map((i) => i.name))];

    fetchRecipesByIngredients(ingredientNames)
      .then((results) => fetchRecipesDetailed(results))
      .then((enriched) => {
        setRecipes(enriched);
        setRecipesError(null);
      })
      .catch((err) => {
        console.error("Failed to fetch recipes:", err);
        setRecipesError("Couldn't load recipes — showing suggestions instead.");
        setRecipes(ALL_RECIPES);
      })
      .finally(() => setRecipesLoading(false));
  }, []);

  const onAddToShoppingList = (items: string[]) => {
    setShoppingList((prev) => {
      const fresh = items
        .filter((name) => !prev.some((i) => i.name === name))
        .map((name) => ({ id: Date.now() + Math.random(), name, checked: false, source: "recipe" as const }));
      return [...prev, ...fresh];
    });
  };

  const expiringSoon = MOCK_INGREDIENTS.filter((i) => {
    const d = daysUntil(i.expiry);
    return d >= 0 && d <= 5;
  }).length;

  const cartCount = shoppingList.filter((i) => !i.checked).length;

  const tabs = TAB_CONFIG.map((t) => ({
    ...t,
    redDot: t.id === "ingredients" && expiringSoon > 0,
    badge:  t.id === "shopping" ? cartCount : 0,
  }));

  const subtitle: Record<string, string | null> = {
    ingredients: `${MOCK_INGREDIENTS.length} items · ${expiringSoon} expiring soon`,
    explore:     "Browse & discover new recipes",
    recipes:     recipesLoading
      ? "Loading recipes..."
      : `${recipes.filter((r) => r.missing.length === 0).length} ready · ${recipes.filter((r) => r.missing.length > 0).length} almost there`,
    shopping:    `${cartCount} items remaining`,
    profile:     null,
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: AQUA.bg,
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      display: "flex", flexDirection: "column",
      maxWidth: 480, margin: "0 auto",
      position: "relative",
    }}>
      {/* Status bar */}
      <div style={{ padding: "14px 20px 0", display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, color: AQUA.textSoft }}>
        <span>9:41</span>
        <span>●●● 📶 🔋</span>
      </div>

      {/* Page header */}
      <div style={{ padding: "10px 20px 14px" }}>
        <div style={{ fontWeight: 800, fontSize: 26, color: AQUA.text, letterSpacing: -0.5 }}>
          {TITLES[tab]}
        </div>
        {subtitle[tab] && (
          <div style={{ fontSize: 13, color: AQUA.textMuted, marginTop: 2 }}>{subtitle[tab]}</div>
        )}
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {tab === "ingredients" && <IngredientsTab />}
        {tab === "explore"     && <ExploreTab shoppingList={shoppingList} onAddToShoppingList={onAddToShoppingList} />}
        {tab === "recipes"     && (
          <RecipesTab
            shoppingList={shoppingList}
            onAddToShoppingList={onAddToShoppingList}
            recipes={recipes}
            loading={recipesLoading}
            error={recipesError}
          />
        )}
        {tab === "shopping"    && <ShoppingListTab shoppingList={shoppingList} setShoppingList={setShoppingList} />}
        {tab === "profile"     && <ProfileTab />}
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 480,
        background: AQUA.navBg,
        backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
        borderTop: "1.5px solid rgba(255,255,255,0.85)",
        display: "flex", alignItems: "flex-end", paddingBottom: 18,
        zIndex: 50,
      }}>
        {tabs.map((t) => {
          const isActive = tab === t.id;

          if (t.center) {
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, paddingBottom: 0, paddingTop: 0 }}>
                <div style={{
                  width: 62, height: 62, borderRadius: "50%",
                  background: isActive ? `linear-gradient(145deg, ${AQUA.accentLight}, ${AQUA.accentDark})` : "linear-gradient(145deg, #ffffff, #cce8f8)",
                  boxShadow: isActive ? `0 -6px 22px ${AQUA.accent}55, 0 4px 18px ${AQUA.accent}44` : "0 -4px 16px rgba(100,180,240,0.32), 0 4px 12px rgba(100,180,240,0.22)",
                  border: `3px solid ${isActive ? AQUA.accentLight : "rgba(255,255,255,0.98)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 26, marginTop: -28,
                  transform: isActive ? "scale(1.07)" : "scale(1)",
                  transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
                }}>
                  {t.icon}
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, color: isActive ? AQUA.accent : AQUA.textMuted, letterSpacing: 0.3, marginTop: 2 }}>{t.label}</span>
              </button>
            );
          }

          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "10px 0 0" }}>
              <div style={{ position: "relative" }}>
                <span style={{ fontSize: 22, display: "block", filter: isActive ? "none" : "grayscale(0.3) opacity(0.65)", transform: isActive ? "scale(1.12)" : "scale(1)", transition: "all 0.2s" }}>
                  {t.icon}
                </span>
                {t.redDot && <span style={{ position: "absolute", top: -1, right: -3, width: 8, height: 8, borderRadius: "50%", background: AQUA.danger, border: "1.5px solid white" }} />}
                {t.badge > 0 && (
                  <span style={{ position: "absolute", top: -4, right: -9, minWidth: 16, height: 16, borderRadius: 8, background: AQUA.accent, border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 800, color: "#fff", padding: "0 3px" }}>
                    {t.badge}
                  </span>
                )}
              </div>
              <span style={{ fontSize: 10, fontWeight: 700, color: isActive ? AQUA.accent : AQUA.textMuted, letterSpacing: 0.3 }}>{t.label}</span>
              {isActive && <div style={{ width: 4, height: 4, borderRadius: "50%", background: AQUA.accent, marginTop: -1 }} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
