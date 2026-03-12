export interface Ingredient {
  id: number;
  name: string;
  quantity: string;
  unit: string;
  expiry: string;
  category: string;
}

export interface Recipe {
  id: number;
  title: string;
  missing: string[];
  ingredients: string[];
  image: string;
  time: string;
  difficulty: "Easy" | "Medium" | "Hard";
  tags: string[];
  description: string;
}

export interface ShoppingItem {
  id: number;
  name: string;
  checked: boolean;
  source: "manual" | "recipe";
}