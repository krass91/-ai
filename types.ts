export interface Ingredient {
  item: string;
  amount: string;
}

export interface Recipe {
  id: string;
  title: string; // Bulgarian title
  description: string;
  imagePlaceholderId: number; // ID for picsum
  ingredients: Ingredient[];
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: number;
  traditionNote: string; // Cultural context
  category: 'Main' | 'Salad' | 'Soup' | 'Dessert' | 'Breakfast';
}

export type RecipeCategory = Recipe['category'] | 'All';
