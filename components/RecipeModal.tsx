import React from 'react';
import { X, Clock, Users, ChefHat, Info, Flame } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeModalProps {
  recipe: Recipe;
  onClose: () => void;
}

const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, onClose }) => {
  if (!recipe) return null;
  
  const imageUrl = `https://picsum.photos/id/${recipe.imagePlaceholderId}/800/400`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto scrollbar-hide animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white rounded-full text-gray-800 shadow-md transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="h-64 sm:h-80 relative">
          <img 
            src={imageUrl} 
            alt={recipe.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 sm:p-8 text-white">
             <span className="bg-bg-bulgaria-green px-3 py-1 rounded-md text-xs font-bold uppercase mb-2 inline-block">
              {recipe.category}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold shadow-sm">{recipe.title}</h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Column: Info & Ingredients */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-clay-100 p-4 rounded-xl border border-clay-200 shadow-sm">
              <div className="grid grid-cols-2 gap-4 mb-2">
                <div className="flex flex-col items-center p-2 bg-white rounded-lg">
                  <Clock className="w-5 h-5 text-bg-bulgaria-red mb-1" />
                  <span className="text-xs text-gray-500">Готвене</span>
                  <span className="font-bold text-gray-800">{recipe.cookTime}</span>
                </div>
                 <div className="flex flex-col items-center p-2 bg-white rounded-lg">
                  <ChefHat className="w-5 h-5 text-bg-bulgaria-red mb-1" />
                  <span className="text-xs text-gray-500">Подготовка</span>
                  <span className="font-bold text-gray-800">{recipe.prepTime}</span>
                </div>
                 <div className="flex flex-col items-center p-2 bg-white rounded-lg col-span-2">
                  <Users className="w-5 h-5 text-bg-bulgaria-green mb-1" />
                  <span className="text-xs text-gray-500">Порции</span>
                  <span className="font-bold text-gray-800">{recipe.servings}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-1 h-6 bg-bg-bulgaria-red mr-2 rounded-full"></span>
                Необходими продукти
              </h3>
              <ul className="space-y-3">
                {recipe.ingredients.map((ing, idx) => (
                  <li key={idx} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2 last:border-0">
                    <span className="font-medium text-gray-700">{ing.item}</span>
                    <span className="text-gray-500 bg-gray-50 px-2 py-0.5 rounded">{ing.amount}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-stone-50 p-4 rounded-xl border-l-4 border-bg-bulgaria-green">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-bg-bulgaria-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-gray-800 mb-1">Традиция</h4>
                  <p className="text-xs text-gray-600 italic leading-relaxed">"{recipe.traditionNote}"</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Instructions */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center">
              <Flame className="w-6 h-6 text-orange-500 mr-2" />
              Начин на приготвяне
            </h3>
            
            <div className="space-y-6">
              {recipe.instructions.map((step, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-clay-200 text-clay-800 font-bold flex items-center justify-center group-hover:bg-bg-bulgaria-red group-hover:text-white transition-colors">
                    {idx + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed mt-1 text-lg group-hover:text-gray-900 transition-colors">
                    {step}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mt-10 p-6 bg-bg-bulgaria-red/5 rounded-xl border border-bg-bulgaria-red/10 text-center">
              <p className="text-bg-bulgaria-red font-serif italic text-xl">"Добър апетит!"</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RecipeModal;
