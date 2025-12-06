import React from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate, Link } from 'react-router-dom';
import { Home as HomeIcon, ShoppingCart } from 'lucide-react';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { Details } from './pages/Details';
import { Cart } from './pages/Cart';
import { Profile } from './pages/Profile';
import { OrderHistory } from './pages/OrderHistory';
import { Favorites } from './pages/Favorites';
import { Settings } from './pages/Settings';
import { Search } from './pages/Search';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';

// Layout component to handle conditional rendering of Bottom Nav
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  // Only show bottom nav on Home and Cart pages
  const showBottomNav = ['/home', '/cart'].includes(location.pathname);

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-black relative shadow-2xl overflow-hidden">
      {/* Main View Area */}
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>

      {/* Bottom Navigation */}
      {showBottomNav && (
        <nav className="bg-dark border-t border-zinc-800 h-20 flex justify-around items-center px-6 shrink-0 z-40">
          <NavItem to="/home" icon={<HomeIcon size={28} />} label="Home" active={location.pathname === '/home'} />
          <NavItem to="/cart" icon={<ShoppingCart size={28} />} label="Cart" active={location.pathname === '/cart'} />
        </nav>
      )}
    </div>
  );
};

const NavItem: React.FC<{ to: string; icon: React.ReactNode; label: string; active: boolean }> = ({ to, icon, label, active }) => (
  <Link to={to} className="flex flex-col items-center justify-center w-full h-full">
    <div className={`mb-1 transition-colors duration-200 ${active ? 'text-gold' : 'text-gray-500'}`}>
      {icon}
    </div>
  </Link>
);

export default function App() {
  return (
    <FavoritesProvider>
      <CartProvider>
        <HashRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Onboarding />} />
              <Route path="/home" element={<Home />} />
              <Route path="/details/:id" element={<Details />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/history" element={<OrderHistory />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/search" element={<Search />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppLayout>
        </HashRouter>
      </CartProvider>
    </FavoritesProvider>
  );
}