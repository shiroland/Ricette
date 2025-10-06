
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { IngredientInput } from './components/IngredientInput';
import { RecipeList } from './components/RecipeList';
import { Loader } from './components/Loader';
import { generateRecipes } from './services/geminiService';
import type { Recipe } from './types';
import { ChefHatIcon } from './components/icons/ChefHatIcon';
import { translations } from './translations';

type Language = 'en' | 'ar';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>(['flour', 'sugar', 'eggs']);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.body.className = language === 'ar' ? 'font-arabic' : 'font-sans';
  }, [language]);

  const t = useCallback((key: keyof typeof translations.en) => {
    return translations[language][key] || key;
  }, [language]);

  const addIngredient = (ingredient: string) => {
    if (ingredient && !ingredients.includes(ingredient.toLowerCase())) {
      setIngredients([...ingredients, ingredient.toLowerCase()]);
    }
  };

  const removeIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(ingredient => ingredient !== ingredientToRemove));
  };

  const handleGenerateRecipes = useCallback(async () => {
    if (ingredients.length === 0) {
      setError(t('errorAddOneIngredient'));
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipes([]);
    setShowWelcome(false);

    try {
      const result = await generateRecipes(ingredients, language);
      setRecipes(result);
    } catch (err) {
      console.error(err);
      setError(t('errorCouldNotGenerate'));
    } finally {
      setIsLoading(false);
    }
  }, [ingredients, language, t]);

  const WelcomeState: React.FC = () => (
    <div className="text-center p-8">
      <div className="inline-block bg-white/20 p-6 rounded-full mb-6">
        <ChefHatIcon className="w-16 h-16 text-white" />
      </div>
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">{t('welcomeTitle')}</h2>
      <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
        {t('welcomeMessage')}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Header t={t} language={language} setLanguage={setLanguage} />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200 dark:border-gray-700">
          <h1 className="text-4xl font-bold text-center mb-2">{t('pantryTitle')}</h1>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-6">{t('pantrySubtitle')}</p>
          <IngredientInput onAddIngredient={addIngredient} onRemoveIngredient={removeIngredient} ingredients={ingredients} t={t} />

          <div className="mt-6 text-center">
            <button
              onClick={handleGenerateRecipes}
              disabled={isLoading || ingredients.length === 0}
              className="w-full md:w-auto bg-green-600 hover:bg-green-700 disabled:bg-green-400 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 shadow-lg disabled:shadow-none"
            >
              {isLoading ? t('thinkingButton') : t('generateButton')}
            </button>
          </div>
        </div>

        <div className="mt-12 max-w-5xl mx-auto">
            {isLoading && <Loader t={t} />}
            {error && <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div>}
            {!isLoading && !error && recipes.length > 0 && <RecipeList recipes={recipes} t={t} />}
            {showWelcome && !isLoading && recipes.length === 0 && <WelcomeState />}
        </div>
      </main>
      <footer className="text-center py-6 text-sm text-gray-500 dark:text-gray-400">
        <p>{t('footerText')}</p>
      </footer>
    </div>
  );
};

export default App;