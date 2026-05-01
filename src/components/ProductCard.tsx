import React, { useState } from 'react';
import { Product, PriceData } from '../types';
import { ShoppingCart, Plus, Minus, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L'>(
    (Object.keys(product.sizes)[0] as 'S' | 'M' | 'L') || 'S'
  );
  const [quantity, setQuantity] = useState(1);

  const priceData = product.sizes[selectedSize];

  const handleAddToCart = () => {
    if (!priceData) return;
    addToCart({
      productId: product.id,
      name: product.name,
      size: selectedSize,
      quantity,
      price: priceData.sellingPrice,
      cost: priceData.costPrice
    });
    setQuantity(1);
    // Simple feedback could be added here
  };

  return (
    <div className="card geometric-border group hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200 flex flex-col h-full overflow-hidden">
      <div className="relative aspect-square mb-4 bg-gray-100 border-b-2 border-brand-dark">
        <img 
          src={product.imageUrl || `https://placehold.co/400x400/FF4D00/white?text=${product.name}`} 
          alt={product.name}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all"
        />
        <div className="absolute top-2 right-2">
          <span className="bg-brand-yellow text-brand-dark px-3 py-1 font-black text-[10px] uppercase tracking-widest border border-brand-dark shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
            {product.category}
          </span>
        </div>
      </div>

      <div className="flex-grow p-1">
        <h3 className="text-lg leading-tight mb-1 group-hover:text-brand-orange transition-colors">{product.name}</h3>
        <p className="text-gray-500 text-[11px] mb-4 line-clamp-2 font-medium">{product.description}</p>

        <div className="space-y-4">
          {/* Size Selector */}
          <div className="flex gap-1">
            {(['S', 'M', 'L'] as const).map(size => {
              const available = !!product.sizes[size];
              return (
                <button
                  key={size}
                  disabled={!available}
                  onClick={() => setSelectedSize(size)}
                  className={`flex-1 py-1.5 border-2 border-brand-dark text-[10px] font-black transition-all ${
                    !available ? 'opacity-10 cursor-not-allowed' :
                    selectedSize === size 
                      ? 'bg-brand-yellow text-brand-dark shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] translate-x-[-1px] translate-y-[-1px]' 
                      : 'bg-white text-gray-400 hover:border-brand-orange'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Wholesale price</p>
              <div className="text-xl font-display font-black text-brand-orange">
                {priceData ? `${priceData.sellingPrice} DA` : 'N/A'}
                <span className="text-[10px] text-gray-400 font-bold ml-1">/ BOX</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-brand-dark p-1 rounded-lg">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-6 h-6 flex items-center justify-center text-white hover:text-brand-yellow"
              >
                <Minus size={14} />
              </button>
              <span className="font-black text-white text-sm w-4 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="w-6 h-6 flex items-center justify-center text-white hover:text-brand-yellow"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <button 
        onClick={handleAddToCart}
        className="btn-primary w-full mt-6 py-4"
      >
        <Plus size={18} strokeWidth={3} />
        Add to Order
      </button>
    </div>
  );
};
