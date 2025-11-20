import React from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface HeaderProps {
  onHomeClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHomeClick }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer group" onClick={onHomeClick}>
            <div className="p-2 bg-bg-bulgaria-red rounded-full mr-3 group-hover:rotate-12 transition-transform duration-300">
              <UtensilsCrossed className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-gray-900 tracking-wide">
                Българска<span className="text-bg-bulgaria-green">Трапеза</span>
              </h1>
              <p className="text-xs text-gray-500 font-sans uppercase tracking-wider">Традиция & Вкус</p>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button onClick={onHomeClick} className="text-gray-700 hover:text-bg-bulgaria-red transition-colors font-semibold">
              Начало
            </button>
            <a href="#popular" className="text-gray-700 hover:text-bg-bulgaria-green transition-colors font-semibold">
              Популярни
            </a>
            <a href="#ai-chef" className="text-gray-700 hover:text-bg-bulgaria-red transition-colors font-semibold">
              AI Готвач
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
