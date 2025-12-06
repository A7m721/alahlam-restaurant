import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, Star, ArrowRight } from 'lucide-react';
import { FOOD_MENU, CATEGORIES } from '../constants';
import { Drawer } from '../components/Drawer';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredMenu = selectedCategory === "All" 
    ? FOOD_MENU 
    : FOOD_MENU.filter(m => m.category === selectedCategory || (m.category.includes(selectedCategory)));

  return (
    <div className="min-h-screen bg-black pb-24">
      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

      {/* Parallax Header Effect simulated with relative positioning */}
      <div className="relative h-64 w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1920)' }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        
        {/* AppBar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20">
          <button onClick={() => setIsDrawerOpen(true)} className="p-2 rounded-full bg-black/20 backdrop-blur-sm text-gold">
            <Menu />
          </button>
          <span className="text-gold font-bold tracking-widest text-lg">AL AHLAM</span>
          <button 
            onClick={() => navigate('/search')}
            className="p-2 rounded-full bg-black/20 backdrop-blur-sm text-white hover:text-gold transition-colors"
          >
            <Search />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-5 -mt-10 relative z-10">
        <div className="mb-8">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Chef Ahmed Ramadan Recommends</p>
          <h2 className="text-white text-3xl font-bold">Exquisite Tastes</h2>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto space-x-3 pb-6 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                selectedCategory === cat 
                  ? 'bg-gold text-black' 
                  : 'bg-zinc-800 text-white hover:bg-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Food List */}
        <div className="space-y-6">
          {filteredMenu.map((meal) => (
            <Link to={`/details/${meal.id}`} key={meal.id} className="block group">
              <motion.div 
                whileHover={{ y: -5 }}
                className="relative h-64 rounded-2xl overflow-hidden shadow-lg bg-zinc-900"
              >
                <img 
                  src={meal.image} 
                  alt={meal.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-white text-xl font-bold">{meal.title}</h3>
                    <span className="bg-gold text-black text-sm font-bold px-3 py-1 rounded-lg">
                      ${meal.price}
                    </span>
                  </div>
                  
                  <p className="text-white/70 text-sm mb-3">{meal.subtitle}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gold">
                      <Star size={16} fill="currentColor" />
                      <span className="text-white font-bold ml-1.5">{meal.rating}</span>
                    </div>
                    
                    <div className="flex items-center text-gold text-sm font-bold">
                      View Details
                      <ArrowRight size={16} className="ml-1" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};