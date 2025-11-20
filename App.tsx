import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import AIChef from './components/AIChef';
import { TRADITIONAL_RECIPES } from './constants';
import { Recipe, RecipeCategory } from './types';

const App: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(TRADITIONAL_RECIPES);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [filter, setFilter] = useState<RecipeCategory>('All');
  const [showApiKeyWarning, setShowApiKeyWarning] = useState(false);

  useEffect(() => {
    if (!process.env.API_KEY) {
      setShowApiKeyWarning(true);
    }
  }, []);

  const handleRecipeGenerated = (newRecipe: Recipe) => {
    // Add new AI recipe to the top of the list
    setRecipes(prev => [newRecipe, ...prev]);
    setSelectedRecipe(newRecipe); // Open it immediately
  };

  const filteredRecipes = filter === 'All' 
    ? recipes 
    : recipes.filter(r => r.category === filter);

  const categories: RecipeCategory[] = ['All', 'Main', 'Salad', 'Soup', 'Dessert', 'Breakfast'];

  return (
    <div className="min-h-screen flex flex-col bg-clay-100">
      <Header onHomeClick={() => setFilter('All')} />

      {/* Hero Section */}
      <div className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <svg className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white transform translate-x-1/2" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="50,0 100,0 50,100 0,100" />
            </svg>
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-serif font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Вкусът на</span>{' '}
                  <span className="block text-bg-bulgaria-red xl:inline">Българската Традиция</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Открийте автентични рецепти, предавани от поколение на поколение. От уханието на топла баница до свежестта на шопската салата - пътешествие през вековете.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <a href="#popular" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-bg-bulgaria-green hover:bg-green-700 md:py-4 md:text-lg transition-all">
                      Разгледай рецепти
                    </a>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" src="https://picsum.photos/id/429/1920/1080" alt="Traditional food spread" />
        </div>
      </div>

      {/* AI Section */}
      {showApiKeyWarning ? (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 text-center" role="alert">
          <p className="font-bold">Внимание</p>
          <p>API ключът липсва. AI функциите няма да работят, но можете да разгледате готовите рецепти.</p>
        </div>
      ) : (
        <AIChef onRecipeGenerated={handleRecipeGenerated} />
      )}

      {/* Recipes Grid */}
      <div id="popular" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl">Любими Рецепти</h2>
          <p className="mt-4 text-lg text-gray-500">Избрана селекция от най-обичаните български ястия.</p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                filter === cat 
                  ? 'bg-bg-bulgaria-red text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat === 'All' ? 'Всички' : cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRecipes.map((recipe) => (
            <RecipeCard 
              key={recipe.id} 
              recipe={recipe} 
              onClick={setSelectedRecipe} 
            />
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">Няма намерени рецепти в тази категория.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-clay-800 text-clay-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="font-serif text-2xl text-white mb-4">Българска Трапеза</h3>
          <p className="mb-8 text-gray-400">Пазители на българския вкус и традиции.</p>
          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Всички права запазени.</p>
            <p>Сготвено с любов и React.</p>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {selectedRecipe && (
        <RecipeModal 
          recipe={selectedRecipe} 
          onClose={() => setSelectedRecipe(null)} 
        />
      )}
    </div>
  );
};

export default App;
