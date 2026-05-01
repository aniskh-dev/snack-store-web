import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Package, Truck, ShieldCheck, ChevronRight, ArrowRight } from 'lucide-react';
import { ProductService } from '../services/api';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    ProductService.getAll().then(products => {
      setFeaturedProducts(products.slice(0, 4));
    });
  }, []);

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden border-b-4 border-brand-dark">
        <div className="absolute inset-0 bg-[radial-gradient(#FF4D00_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.05] -z-10" />
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center py-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-2 border-2 border-brand-dark shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] font-black uppercase tracking-widest text-xs mb-8">
              <Package size={16} strokeWidth={3} /> Wholesale Premium Distribution
            </div>
            <h1 className="text-7xl md:text-8xl font-display font-black mb-8 leading-[0.9] text-brand-dark italic">
              STOCK YOUR <span className="text-brand-orange">SHELVES</span> WITH QUALITY
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed font-bold">
              We are Algeria's most reliable snack distributor. Supplying retail owners with high-volume, high-quality stock since 2023.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link to="/products" className="btn-primary px-12 py-6 text-lg">
                View Catalog <ArrowRight size={22} strokeWidth={3} />
              </Link>
              <div className="flex items-center gap-4 px-6 py-4 bg-white border-2 border-brand-dark shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
                <div className="w-12 h-12 bg-brand-yellow border-2 border-brand-dark flex items-center justify-center text-brand-dark">
                  <Truck size={24} strokeWidth={3} />
                </div>
                <div>
                  <div className="font-black text-xs uppercase tracking-widest text-gray-400 leading-none mb-1">Logistics</div>
                  <div className="font-black text-brand-dark">Fast Store Delivery</div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-4 bg-brand-yellow/10 blur-3xl rounded-full" />
            <div className="relative z-10 border-4 border-brand-dark shadow-[20px_20px_0px_0px_rgba(255,77,0,1)] rotate-2 hover:rotate-0 transition-all duration-500 overflow-hidden bg-white">
              <img 
                src="https://images.unsplash.com/photo-1599490659223-930bcb4c65bb?q=80&w=2670&auto=format&fit=crop" 
                alt="Snacks variety"
                className="w-full grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-5xl mb-4 leading-none italic">WHOLESALE CATALOG</h2>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Best-selling displays for kiosks and stores</p>
          </div>
          <Link to="/products" className="btn-secondary">
            Browse All <ChevronRight size={20} strokeWidth={3} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.length > 0 ? (
            featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            [...Array(4)].map((_, i) => (
              <div key={i} className="card h-[400px] geometric-border animate-pulse bg-white/50" />
            ))
          )}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-brand-dark py-24 text-white overflow-hidden relative border-y-4 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12">
          <div className="card bg-transparent border-brand-orange border-2 p-10 space-y-4 relative">
            <div className="absolute -top-6 -left-6 w-12 h-12 bg-brand-orange border-2 border-brand-dark flex items-center justify-center text-white">
              <Truck size={24} strokeWidth={3} />
            </div>
            <h3 className="text-2xl text-brand-orange italic">RELIABLE BULK</h3>
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest leading-relaxed">
              Efficient logistics network ensuring fresh inventory is delivered directly to your store front without delays.
            </p>
          </div>
          <div className="card bg-transparent border-brand-yellow border-2 p-10 space-y-4 relative">
            <div className="absolute -top-6 -left-6 w-12 h-12 bg-brand-yellow border-2 border-brand-dark flex items-center justify-center text-brand-dark">
              <ShieldCheck size={24} strokeWidth={3} />
            </div>
            <h3 className="text-2xl text-brand-yellow italic">DIRECT SOURCE</h3>
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest leading-relaxed">
              We partner directly with leading factories to ensure the lowest wholesale margins and highest product quality.
            </p>
          </div>
          <div className="card bg-transparent border-white/20 border-2 p-10 space-y-4 relative">
            <div className="absolute -top-6 -left-6 w-12 h-12 bg-white border-2 border-brand-dark flex items-center justify-center text-brand-dark">
              <Package size={24} strokeWidth={3} />
            </div>
            <h3 className="text-2xl text-white italic">SIMPLE COD</h3>
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest leading-relaxed">
              No complex registration or online payment needed. Cash on delivery ensures trust and convenience for bulk buyers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
