import React, { useState } from 'react';
import { TrashIcon } from './icons/TrashIcon';

interface IngredientInputProps {
  ingredients: string[];
  onAddIngredient: (ingredient: string) => void;
  onRemoveIngredient: (ingredient: string) => void;
  t: (key: string) => string;
}

export const IngredientInput: React.FC<IngredientInputProps> = ({ ingredients, onAddIngredient, onRemoveIngredient, t }) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      const trimmedInput = inputValue.trim();
      if (trimmedInput) {
        onAddIngredient(trimmedInput);
        setInputValue('');
      }
    }
  };
  
  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasteData = event.clipboardData.getData('text');
    const pastedIngredients = pasteData.split(/,|\n/).map(i => i.trim()).filter(Boolean);
    pastedIngredients.forEach(onAddIngredient);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg border-2 border-transparent focus-within:border-green-500 transition-colors">
        {ingredients.map((ingredient) => (
          <span key={ingredient} className="flex items-center gap-2 bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-100 text-sm font-medium px-3 py-1.5 rounded-full">
            {ingredient}
            <button
              onClick={() => onRemoveIngredient(ingredient)}
              className="text-green-600 dark:text-green-300 hover:text-green-800 dark:hover:text-green-100 focus:outline-none"
              aria-label={t('removeAriaLabel').replace('{ingredient}', ingredient)}
            >
              <TrashIcon className="w-4 h-4" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={t('addIngredientPlaceholder')}
          className="flex-grow bg-transparent p-1 focus:outline-none min-w-[150px]"
        />
      </div>
       <p className="text-xs text-gray-400 mt-2 ms-1">{t('ingredientHelperText')}</p>
    </div>
  );
};
