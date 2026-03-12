const BASE_URL = "https://api.spoonacular.com";
const API_KEY = process.env.EXPO_PUBLIC_SPOONACULAR_KEY;

import { Recipe } from "../types";

// ── Types ────────────────────────────────────────────────────────────────────

export interface SpoonacularRecipe {
  id: number;
  title: string;
  image: string;
  usedIngredientCount: number;
  missedIngredientCount: number;
  missedIngredients: { name: string }[];
  usedIngredients: { name: string }[];
}

export interface SpoonacularRecipeDetail {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  difficulty?: string;
  summary: string;
  dishTypes: string[];
  extendedIngredients: { name: string; amount: number; unit: string }[];
}

// ── Helpers ──────────────────────────────────────────────────────────────────

// Maps Spoonacular dish types to our tag format
function tagsFromDishTypes(dishTypes: string[]): string[] {
  const tagMap: Record<string, string> = {
    "breakfast":       "Breakfast",
    "lunch":           "Lunch",
    "dinner":          "Dinner",
    "salad":           "Light",
    "soup":            "Soup",
    "appetizer":       "Light",
    "main course":     "Main",
    "side dish":       "Side",
    "dessert":         "Dessert",
    "vegetarian":      "Vegetarian",
    "vegan":           "Vegan",
    "gluten free":     "Gluten Free",
  };
  return dishTypes
    .map((t) => tagMap[t.toLowerCase()])
    .filter((t): t is string => Boolean(t))
    .slice(0, 3); // cap at 3 tags
}

// Estimates difficulty from ready time since Spoonacular doesn't provide it
function difficultyFromTime(minutes: number): "Easy" | "Medium" | "Hard" {
  if (minutes <= 15) return "Easy";
  if (minutes <= 35) return "Medium";
  return "Hard";
}

// ── API Calls ────────────────────────────────────────────────────────────────

/**
 * Finds recipes based on a list of ingredient names.
 * Returns recipes ranked by how many pantry ingredients they use,
 * along with which ingredients are missing.
 */
export async function fetchRecipesByIngredients(
  ingredientNames: string[],
  number = 10
): Promise<SpoonacularRecipe[]> {
  const ingredients = ingredientNames.join(",");
  const url = `${BASE_URL}/recipes/findByIngredients?ingredients=${encodeURIComponent(ingredients)}&number=${number}&ranking=2&ignorePantry=true&apiKey=${API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Spoonacular error: ${res.status}`);
  return res.json();
}

/**
 * Fetches full details for a single recipe by ID.
 * Used when a user taps a recipe card to open the detail sheet.
 */
export async function fetchRecipeDetail(
  id: number
): Promise<SpoonacularRecipeDetail> {
  const url = `${BASE_URL}/recipes/${id}/information?apiKey=${API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Spoonacular error: ${res.status}`);
  return res.json();
}

/**
 * Fetches full details for multiple recipes in parallel.
 * Called after findByIngredients to enrich all cards with
 * time, difficulty, tags and description upfront.
 */
export async function fetchRecipesDetailed(
  recipes: SpoonacularRecipe[]
): Promise<Recipe[]> {
  const details = await Promise.all(
    recipes.map((r) => fetchRecipeDetail(r.id).catch(() => null))
  );
  return recipes.map((r, i) => {
    const detail = details[i];
    if (!detail) return normalizeRecipe(r); // fall back if detail fetch failed
    return normalizeRecipeDetail(detail, r.missedIngredients.map((i) => i.name));
  });
}

/**
 * Converts a SpoonacularRecipe (from findByIngredients) into our
 * internal Recipe format used throughout the app.
 */
export function normalizeRecipe(r: SpoonacularRecipe) {
  return {
    id:          r.id,
    title:       r.title,
    image:       r.image,           // URL string from Spoonacular
    missing:     r.missedIngredients.map((i) => i.name),
    ingredients: [
      ...r.usedIngredients.map((i) => i.name),
      ...r.missedIngredients.map((i) => i.name),
    ],
    time:        "? min",           // not returned by findByIngredients, filled in on detail fetch
    difficulty:  "Easy" as const,   // same — filled in on detail fetch
    tags:        [],                // same — filled in on detail fetch
    description: "",                // same — filled in on detail fetch
  };
}

/**
 * Converts a SpoonacularRecipeDetail into our internal Recipe format.
 * Call this when the user opens a recipe to get full info.
 */
export function normalizeRecipeDetail(
  r: SpoonacularRecipeDetail,
  missing: string[]
) {
  return {
    id:          r.id,
    title:       r.title,
    image:       r.image,
    missing,
    ingredients: r.extendedIngredients.map((i) => i.name),
    time:        `${r.readyInMinutes} min`,
    difficulty:  difficultyFromTime(r.readyInMinutes),
    tags:        tagsFromDishTypes(r.dishTypes),
    description: r.summary.replace(/<[^>]+>/g, "").slice(0, 120) + "...", // strip HTML tags
  };
}