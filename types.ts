
export interface RecipeIngredient {
  name: string;
  amount: string;
}

export interface Recipe {
  recipeName: string;
  description: string;
  ingredients: {
    have: RecipeIngredient[];
    need: RecipeIngredient[];
  };
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: string;
}
