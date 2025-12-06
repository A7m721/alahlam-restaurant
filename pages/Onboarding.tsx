import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1920)' }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full p-8 pb-12 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-white/70 text-lg tracking-[0.2em] mb-2 uppercase">Welcome to</p>
          <h1 className="text-gold text-5xl font-black font-serif tracking-tight mb-4">AL AHLAM</h1>
          <p className="text-white text-base leading-relaxed mb-10 opacity-90">
            Experience luxury dining managed by Chef Ahmed Ramadan. 
            Exquisite tastes await you.
          </p>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/home', { replace: true })}
            className="w-full bg-gold text-black h-14 rounded-full font-bold text-lg shadow-lg hover:bg-yellow-300 transition-colors"
          >
            Get Started
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};