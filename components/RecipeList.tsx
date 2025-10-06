import React from 'react';
import { RecipeCard } from './RecipeCard';
import type { Recipe } from '../types';

interface RecipeListProps {
  recipes: Recipe[];
  t: (key: string) => string;
}

export const RecipeList: React.FC<RecipeListProps> = ({ recipes, t }) => {
  return (
    <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
      {recipes.map((recipe, index) => (
        <RecipeCard key={index} recipe={recipe} t={t} />
      ))}
    </div>
  );
};
