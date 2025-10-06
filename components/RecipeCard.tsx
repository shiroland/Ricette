import React from 'react';
import type { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  t: (key: string) => string;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, t }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 transition-transform transform hover:scale-[1.02]">
      <div className="p-6">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">{recipe.recipeName}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">{recipe.description}</p>

        <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6 border-y border-gray-200 dark:border-gray-700 py-3">
          {recipe.prepTime && <span><strong>{t('prepTime')}:</strong> {recipe.prepTime}</span>}
          {recipe.cookTime && <span><strong>{t('cookTime')}:</strong> {recipe.cookTime}</span>}
          {recipe.servings && <span><strong>{t('servings')}:</strong> {recipe.servings}</span>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-xl font-semibold mb-3 text-green-700 dark:text-green-400">{t('youHave')}</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
              {recipe.ingredients.have.map((ing, index) => (
                <li key={`have-${index}`}><strong>{ing.amount}</strong> {ing.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3 text-yellow-600 dark:text-yellow-400">{t('youNeed')}</h3>
             {recipe.ingredients.need.length > 0 ? (
                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                  {recipe.ingredients.need.map((ing, index) => (
                    <li key={`need-${index}`}><strong>{ing.amount}</strong> {ing.name}</li>
                  ))}
                </ul>
             ) : (
                <p className="text-gray-500 dark:text-gray-400 italic">{t('nothingNeeded')}</p>
             )}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">{t('instructions')}</h3>
          <ol className="list-decimal list-inside space-y-4 text-gray-700 dark:text-gray-300">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="ps-2 leading-relaxed">{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};
