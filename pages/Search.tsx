import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Search as SearchIcon, X } from 'lucide-react';
import { FOOD_MENU } from '../constants';

export const Search: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  
  const filteredMeals = query.length > 0 
    ? FOOD_MENU.filter(meal => meal.title.toLowerCase().includes(query.toLowerCase()) || meal.category.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="p-4 pt-6 bg-dark border-b border-zinc-800 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-white p-2">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              autoFocus
              type="text"
              placeholder="Search for steak, sushi..."
              className="w-full bg-zinc-900 text-white rounded-full py-3 pl-10 pr-10 focus:outline-none focus:ring-1 focus:ring-gold"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 p-5 overflow-y-auto">
        {query.length === 0 ? (
          <div className="text-center mt-20 text-zinc-600">
            <SearchIcon size={48} className="mx-auto mb-4 opacity-50" />
            <p>Type to search the menu</p>
          </div>
        ) : filteredMeals.length === 0 ? (
          <div className="text-center mt-20 text-zinc-600">
            <p>No results found for "{query}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredMeals.map((meal) => (
              <Link to={`/details/${meal.id}`} key={meal.id} className="flex bg-zinc-900 rounded-xl overflow-hidden hover:bg-zinc-800 transition-colors">
                <img src={meal.image} alt={meal.title} className="w-24 h-24 object-cover" />
                <div className="p-3 flex flex-col justify-center">
                  <h3 className="text-white font-bold">{meal.title}</h3>
                  <p className="text-gray-500 text-xs mb-1">{meal.category}</p>
                  <span className="text-gold font-bold">${meal.price}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};