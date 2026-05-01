import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Package, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const { isAdmin, user } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const links = [
    { name: 'Products', href: '/products' },
    ...(isAdmin ? [{ name: 'Admin', href: '/admin' }] : []),
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b-2 border-brand-orange">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-[70px] items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center shadow-lg transform rotate-3 transition-transform group-hover:rotate-0">
              <span className="text-white font-black text-xl">S</span>
            </div>
            <span className="font-display font-black text-2xl tracking-tighter text-brand-orange uppercase">
              Snack<span className="text-brand-yellow">Zone</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(link => (
              <Link 
                key={link.href} 
                to={link.href}
                className={`text-xs font-black uppercase tracking-widest transition-colors ${
                  location.pathname === link.href ? 'text-brand-orange border-b-2 border-brand-orange' : 'text-gray-500 hover:text-brand-orange'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-4">
              <div className="bg-brand-dark text-white px-4 py-2 rounded-full text-[10px] font-black tracking-widest hidden lg:block">
                CASH ON DELIVERY ONLY
              </div>
              <Link to="/cart" className="relative p-2 text-brand-dark hover:text-brand-orange transition-colors">
                <ShoppingCart size={24} strokeWidth={3} />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-black text-brand-yellow text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile actions */}
          <div className="flex md:hidden items-center gap-4">
            <Link to="/cart" className="relative p-2 text-gray-600">
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-brand-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {links.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-xl text-lg font-bold text-gray-700 hover:bg-red-50 hover:text-brand-red"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
