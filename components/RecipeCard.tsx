import React from 'react';
import { Clock, Users, ChevronRight } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClick }) => {
  // Using Picsum with grayscale/sepia filter for a more "vintage/traditional" vibe if supported, or just standard
  // Using specific IDs to keep images somewhat consistent across re-renders
  const imageUrl = `https://picsum.photos/id/${recipe.imagePlaceholderId}/400/300`;

  return (
    <div 
      className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col h-full border border-stone-100"
      onClick={() => onClick(recipe)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={recipe.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-bg-bulgaria-red uppercase tracking-wider shadow-sm">
          {recipe.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-bg-bulgaria-green transition-colors">
          {recipe.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">
          {recipe.description}
        </p>
        
        <div className="flex items-center justify-between text-gray-500 text-xs border-t border-gray-100 pt-4 mt-auto">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{recipe.cookTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{recipe.servings} порции</span>
          </div>
          <div className="text-bg-bulgaria-red flex items-center font-bold group-hover:translate-x-1 transition-transform">
            Виж <ChevronRight className="w-3 h-3 ml-1" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
