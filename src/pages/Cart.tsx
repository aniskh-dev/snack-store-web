import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Cart: React.FC = () => {
  const { items, totalAmount, removeFromCart, updateQuantity } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-8 text-brand-red">
          <ShoppingBag size={48} />
        </div>
        <h1 className="text-4xl mb-4">Your cart is empty</h1>
        <p className="text-gray-500 mb-10 max-w-sm mx-auto">
          Shop owners, stock up your shelves with our premium snacks! Add some items to your order to get started.
        </p>
        <Link to="/products" className="btn-primary inline-flex">
          Go to Shop <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-5xl mb-12">Review Your Order</h1>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div 
                key={`${item.productId}-${item.size}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="card flex flex-col sm:flex-row items-center gap-6"
              >
                <div className="w-24 h-24 bg-gray-100 rounded-2xl flex-shrink-0 flex items-center justify-center font-bold text-brand-red">
                  {item.size}
                </div>
                
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-xl mb-1">{item.name}</h3>
                  <p className="text-gray-500 text-sm font-medium">Size: {item.size} • {item.price} DA each</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-gray-100 p-1 rounded-xl">
                    <button 
                      onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-brand-red"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="font-bold w-6 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-brand-red"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  
                  <div className="text-xl font-bold w-24 text-right">
                    {item.price * item.quantity} DA
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.productId, item.size)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 font-bold hover:text-brand-red transition-colors pt-4">
            <ArrowLeft size={18} /> Continue adding snacks
          </Link>
        </div>

        <div className="lg:col-span-1">
          <div className="card sticky top-32 space-y-8">
            <h2 className="text-2xl border-b border-gray-100 pb-4">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Items count</span>
                <span>{items.length}</span>
              </div>
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Total quantity</span>
                <span>{items.reduce((a, b) => a + b.quantity, 0)}</span>
              </div>
              <div className="flex justify-between text-2xl font-extrabold text-brand-dark pt-4 border-t border-gray-100">
                <span>Total Amount</span>
                <span className="text-brand-red">{totalAmount} DA</span>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 rounded-2xl border border-yellow-100 flex gap-4">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex-shrink-0 flex items-center justify-center text-white">
                <Truck size={20} />
              </div>
              <p className="text-xs text-yellow-800 leading-relaxed font-bold">
                Payment is Cash on Delivery. Order today and our driver will contact you for delivery.
              </p>
            </div>

            <Link to="/checkout" className="btn-primary w-full py-4 text-lg">
              Proceed to Checkout <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
