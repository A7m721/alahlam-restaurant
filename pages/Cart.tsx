import React from 'react';
import { Trash2, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();
  const [showCheckoutDialog, setShowCheckoutDialog] = React.useState(false);

  const handleCheckout = () => {
    setShowCheckoutDialog(true);
  };

  const confirmCheckout = () => {
    clearCart();
    setShowCheckoutDialog(false);
  };

  return (
    <div className="flex flex-col h-full bg-black">
      <div className="p-5 border-b border-zinc-900 bg-black sticky top-0 z-10">
        <h1 className="text-gold text-xl font-bold text-center tracking-wide">My Order</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-zinc-600">
            <p className="text-lg">Cart is empty</p>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.meal.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  className="flex items-center bg-zinc-900/50 p-3 rounded-2xl border border-zinc-800"
                >
                  <img 
                    src={item.meal.image} 
                    alt={item.meal.title} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-zinc-800"
                  />
                  <div className="ml-4 flex-1">
                    <h3 className="text-white font-bold">{item.meal.title}</h3>
                    <p className="text-gray-500 text-sm">{item.qty} x ${item.meal.price}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.meal.id)}
                    className="p-3 text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="bg-dark p-6 pb-8 border-t border-zinc-800 rounded-t-[2rem]">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-400 text-lg">Total:</span>
            <span className="text-gold text-3xl font-bold">${totalPrice}</span>
          </div>
          <button 
            onClick={handleCheckout}
            className="w-full bg-gold text-black h-14 rounded-2xl font-bold text-lg shadow-lg hover:bg-yellow-300 transition-colors"
          >
            Checkout
          </button>
        </div>
      )}

      {/* Checkout Dialog Overlay */}
      <AnimatePresence>
        {showCheckoutDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowCheckoutDialog(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-zinc-900 border border-zinc-700 p-8 rounded-3xl max-w-sm w-full relative z-10 flex flex-col items-center text-center"
            >
              <CheckCircle size={60} className="text-gold mb-4" />
              <h2 className="text-white text-xl font-bold mb-2">Order Placed!</h2>
              <p className="text-gray-400 mb-6">The kitchen is preparing your luxury meal.</p>
              <button 
                onClick={confirmCheckout}
                className="text-gold font-bold hover:bg-gold/10 px-6 py-2 rounded-full transition-colors"
              >
                OK
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};