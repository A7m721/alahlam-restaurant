import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Heart } from 'lucide-react';
import { FOOD_MENU } from '../constants';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { motion } from 'framer-motion';

export const Details: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [quantity, setQuantity] = useState(1);

  const meal = FOOD_MENU.find(m => m.id === id);

  if (!meal) {
    return <div className="text-white text-center mt-20">Meal not found</div>;
  }

  const handleAddToCart = () => {
    addToCart(meal, quantity);
    navigate(-1); // Go back to the previous screen
  };

  const isFav = isFavorite(meal.id);

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header Image */}
      <div className="relative h-96 w-full shrink-0">
        <img src={meal.image} alt={meal.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60 transition"
          >
            <ArrowLeft size={24} />
          </button>

          <button 
            onClick={() => toggleFavorite(meal.id)}
            className="p-2 rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60 transition"
          >
            <Heart size={24} fill={isFav ? "#FFD700" : "transparent"} className={isFav ? "text-gold" : "text-white"} />
          </button>
        </div>
      </div>

      {/* Content */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex-1 bg-dark -mt-10 rounded-t-[2.5rem] relative z-10 px-8 pt-10 pb-8 flex flex-col"
      >
        <div className="flex justify-between items-start mb-2">
          <h1 className="text-3xl font-bold text-white leading-tight w-2/3">{meal.title}</h1>
          <span className="text-3xl font-bold text-gold">${meal.price}</span>
        </div>
        
        <p className="text-gray-500 text-lg mb-8">{meal.subtitle}</p>

        <div className="mb-6">
          <h3 className="text-white text-lg font-bold mb-3">Description</h3>
          <p className="text-gray-400 leading-relaxed">
            Enjoy a luxurious dining experience with ingredients sourced from the finest locations, 
            prepared exclusively by Chef Ahmed Ramadan's team.
          </p>
        </div>

        <div className="mt-auto pt-8">
          <div className="flex items-center gap-6">
            {/* Quantity Selector */}
            <div className="flex items-center gap-4 border border-zinc-700 rounded-2xl px-4 py-3 bg-zinc-900/50">
              <button 
                onClick={() => quantity > 1 && setQuantity(q => q - 1)}
                className="text-white hover:text-gold transition-colors"
              >
                <Minus size={20} />
              </button>
              <span className="text-white font-bold text-lg w-4 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="text-white hover:text-gold transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>

            {/* Add to Cart Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="flex-1 bg-gold text-black h-14 rounded-2xl font-bold text-lg shadow-lg hover:bg-yellow-300 transition-colors"
            >
              Add to Cart
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};