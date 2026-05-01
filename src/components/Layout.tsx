import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { motion } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>
      <footer className="bg-brand-dark text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center text-white font-bold">SZ</div>
            <span className="font-display font-extrabold text-xl">SnackZone</span>
          </div>
          <p className="text-gray-400 max-w-md mx-auto mb-8 font-medium">
            Algeria's trusted partner for wholesale snack distribution. Stocking quality, delivering freshness.
          </p>
          <div className="flex justify-center gap-8 mb-8 text-sm font-bold">
            <Link to="/products" className="text-gray-400 hover:text-white transition-colors">Products</Link>
            <Link to="/admin/login" className="text-gray-400 hover:text-white transition-colors">Owner Login</Link>
          </div>
          <div className="border-t border-gray-800 pt-8 text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Snack Zone. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
