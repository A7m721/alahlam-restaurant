import React from 'react';
import { X, User, History, Heart, Settings, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />
          
          {/* Drawer Content */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-72 bg-dark z-50 border-r border-gray-800 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="relative h-48 bg-black">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-40"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
              <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-gold">
                <X size={24} />
              </button>
              
              <div className="absolute bottom-6 left-0 right-0 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/20 mb-3">
                  <Utensils className="text-gold" size={24} />
                </div>
                <h2 className="text-gold text-2xl font-bold tracking-widest font-serif">AL AHLAM</h2>
              </div>
            </div>

            {/* Menu Items */}
            <div className="flex-1 py-4">
              <DrawerItem icon={<User size={20} />} label="My Profile" onClick={() => handleNavigation('/profile')} />
              <DrawerItem icon={<History size={20} />} label="Order History" onClick={() => handleNavigation('/history')} />
              <DrawerItem icon={<Heart size={20} />} label="Favorites" onClick={() => handleNavigation('/favorites')} />
              <DrawerItem icon={<Settings size={20} />} label="Settings" onClick={() => handleNavigation('/settings')} />
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-800">
              <p className="text-center text-gray-500 text-sm italic">
                Managed by<br />
                <span className="text-gray-400 font-semibold">Ahmed Ramadan</span>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const DrawerItem: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void }> = ({ icon, label, onClick }) => (
  <button onClick={onClick} className="w-full flex items-center px-6 py-4 text-white hover:bg-white/5 transition-colors group">
    <span className="text-gold mr-4 group-hover:scale-110 transition-transform">{icon}</span>
    <span className="text-sm font-medium">{label}</span>
  </button>
);