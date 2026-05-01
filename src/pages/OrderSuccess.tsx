import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, Truck, Package, Home } from 'lucide-react';

const OrderSuccess: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 15 }}
        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600"
      >
        <CheckCircle size={48} />
      </motion.div>
      
      <h1 className="text-5xl font-display font-extrabold mb-4">Order Received!</h1>
      <p className="text-xl text-gray-500 mb-12 max-w-lg mx-auto leading-relaxed">
        Thank you for choosing Snack Zone. Your order has been registered and is currently being processed.
      </p>

      <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-16">
        <div className="card bg-gray-50 border-gray-100 flex flex-col items-center p-8">
          <Truck className="text-brand-orange mb-4" size={32} />
          <h3 className="text-lg mb-2">Delivery Contact</h3>
          <p className="text-sm text-gray-500">Our logistics team will call you within 24 hours to confirm the delivery window.</p>
        </div>
        <div className="card bg-gray-50 border-gray-100 flex flex-col items-center p-8">
          <Package className="text-brand-red mb-4" size={32} />
          <h3 className="text-lg mb-2">Inventory Ready</h3>
          <p className="text-sm text-gray-500">All products are being picked and packed from our main distribution center.</p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-primary px-10">
          <Home size={18} /> Back to Home
        </Link>
        <Link to="/products" className="btn-secondary px-10 bg-white border border-gray-200 hover:bg-gray-50 shadow-sm text-gray-700">
          Order More
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
