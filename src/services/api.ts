const API_URL = process.env.EXPO_PUBLIC_API_URL;

// Temporary hardcoded user ID until we add auth
const USER_ID = "oliver";

async function request(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-user-id": USER_ID,
      ...options.headers,
    },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function getSavedRecipes() {
  return request("/api/recipes");
}

export async function saveRecipe(recipe: object) {
  return request("/api/recipes", {
    method: "POST",
    body: JSON.stringify(recipe),
  });
}

export async function deleteSavedRecipe(recipeId: number) {
  return request("/api/recipes", {
    method: "DELETE",
    body: JSON.stringify({ recipe_id: recipeId }),
  });
}
