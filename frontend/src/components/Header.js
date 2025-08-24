import React from 'react';
import { UtensilsCrossed, Github, Heart } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-primary-500 to-indian-500 p-2 rounded-lg">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Indian Diet Planner</h1>
              <p className="text-sm text-gray-500">Authentic Indian Foods Database</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/nodef/ifct2017"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              <Github className="w-5 h-5" />
              <span className="hidden sm:inline">IFCT 2017</span>
            </a>
            
            <div className="flex items-center space-x-1 text-gray-500">
              <span className="text-sm">Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span className="text-sm">in India</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
