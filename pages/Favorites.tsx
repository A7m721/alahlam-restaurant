import React from 'react';
import { ArrowLeft, Heart } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { FOOD_MENU } from '../constants';
import { motion } from 'framer-motion';

export const Favorites: React.FC = () => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useFavorites();
  
  const favoriteMeals = FOOD_MENU.filter(meal => favorites.includes(meal.id));

  return (
    <div className="min-h-screen bg-black">
      <div className="p-4 flex items-center bg-black sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="text-white p-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-gold text-xl font-bold ml-4">Favorites</h1>
      </div>

      <div className="p-5">
        {favoriteMeals.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-zinc-600">
            <Heart size={60} className="mb-4 opacity-20" />
            <p>No favorites yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {favoriteMeals.map((meal) => (
              <motion.div 
                layout
                key={meal.id} 
                className="bg-zinc-900 rounded-2xl overflow-hidden shadow-lg border border-zinc-800"
              >
                <div className="relative h-48">
                   <img src={meal.image} alt={meal.title} className="w-full h-full object-cover" />
                   <button 
                     onClick={() => toggleFavorite(meal.id)}
                     className="absolute top-3 right-3 bg-black/50 p-2 rounded-full text-gold backdrop-blur-sm"
                   >
                     <Heart size={20} fill="#FFD700" />
                   </button>
                </div>
                <Link to={`/details/${meal.id}`} className="block p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-white font-bold text-lg">{meal.title}</h3>
                    <span className="text-gold font-bold">${meal.price}</span>
                  </div>
                  <p className="text-zinc-500 text-sm">{meal.subtitle}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};