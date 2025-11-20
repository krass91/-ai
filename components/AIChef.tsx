import React, { useState } from 'react';
import { Sparkles, Search, Loader2 } from 'lucide-react';
import { generateRecipeFromAI } from '../services/geminiService';
import { Recipe } from '../types';

interface AIChefProps {
  onRecipeGenerated: (recipe: Recipe) => void;
}

const AIChef: React.FC<AIChefProps> = ({ onRecipeGenerated }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const recipe = await generateRecipeFromAI(query);
      if (recipe) {
        onRecipeGenerated(recipe);
        setQuery('');
      } else {
        setError('Съжаляваме, не успяхме да намерим тази рецепта. Моля, опитайте отново или проверете API ключа.');
      }
    } catch (err) {
      setError('Възникна грешка при комуникацията с главния готвач.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-chef" className="py-16 bg-gradient-to-br from-clay-800 to-stone-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-block p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="w-8 h-8 text-yellow-400" />
        </div>
        
        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
          AI Готвачът на <span className="text-bg-bulgaria-green">България</span>
        </h2>
        <p className="text-gray-300 mb-10 text-lg max-w-2xl mx-auto">
          Не намирате любимата си рецепта от детството? Попитайте нашия интелигентен асистент и той ще възстанови традицията за вас за секунди.
        </p>

        <form onSubmit={handleGenerate} className="max-w-xl mx-auto relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например: Пататник, Кавърма или 'нещо с агнешко'..."
            className="w-full py-4 pl-6 pr-14 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-bg-bulgaria-green/50 text-lg shadow-xl placeholder:text-gray-400"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="absolute right-2 top-2 bottom-2 bg-bg-bulgaria-red hover:bg-red-700 text-white rounded-full p-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed aspect-square flex items-center justify-center"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Search className="w-6 h-6" />}
          </button>
        </form>
        
        {error && (
          <div className="mt-4 bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg inline-block text-sm">
            {error}
          </div>
        )}

        <div className="mt-8 flex justify-center gap-2 flex-wrap">
          <span className="text-sm text-gray-400 uppercase tracking-wider mr-2 pt-1">Опитайте:</span>
          {['Смилянски боб', 'Пълнени чушки', 'Капама'].map((item) => (
            <button 
              key={item}
              onClick={() => setQuery(item)}
              className="px-3 py-1 rounded-full border border-white/20 hover:bg-white/10 text-sm text-gray-300 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIChef;
