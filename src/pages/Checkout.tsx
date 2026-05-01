import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { OrderService } from '../services/api';
import { Truck, ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';

const Checkout: React.FC = () => {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    customerName: '',
    address: '',
    phone: '',
    secondaryPhone: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setLoading(true);
    try {
      await OrderService.create({
        ...formData,
        items,
        totalAmount
      });
      clearCart();
      navigate('/order-success');
    } catch (error) {
      console.error(error);
      alert('Failed to place order. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-500 font-bold hover:text-brand-red transition-colors mb-8"
          >
            <ArrowLeft size={18} /> Back to cart
          </button>
          
          <h1 className="text-5xl mb-4">Complete Order</h1>
          <p className="text-gray-500 mb-10 font-medium">Please provide your store delivery details.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-600 ml-1">Store / Full Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="e.g. Snack Shop Downtown / Ahmed"
                  value={formData.customerName}
                  onChange={e => setFormData({...formData, customerName: e.target.value})}
                  className="w-full px-5 py-4 bg-white border border-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-red-100 font-medium transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-600 ml-1">Delivery Address</label>
                <textarea 
                  required
                  placeholder="Detailed address and city"
                  rows={3}
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full px-5 py-4 bg-white border border-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-red-100 font-medium transition-all resize-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600 ml-1">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="05 / 06 / 07 ..."
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-5 py-4 bg-white border border-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-red-100 font-medium transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600 ml-1">Secondary Phone (Optional)</label>
                  <input 
                    type="tel" 
                    placeholder="Alternate contact"
                    value={formData.secondaryPhone}
                    onChange={e => setFormData({...formData, secondaryPhone: e.target.value})}
                    className="w-full px-5 py-4 bg-white border border-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-red-100 font-medium transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="card bg-gray-50 border-gray-200 mt-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex-shrink-0 flex items-center justify-center text-brand-red shadow-sm">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Cash on Delivery</h4>
                  <p className="text-sm text-gray-500 font-medium">No payment needed now. Pay only when you receive your snacks.</p>
                </div>
              </div>
            </div>

            <button 
              disabled={loading || items.length === 0}
              className="btn-primary w-full py-5 text-xl font-display uppercase tracking-widest disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Confirm Wholesale Order'}
            </button>
          </form>
        </div>

        <div>
          <div className="card sticky top-32">
            <h2 className="text-2xl mb-8 border-b border-gray-100 pb-4">Order Review</h2>
            <div className="max-h-[400px] overflow-y-auto pr-2 space-y-4 mb-8 custom-scrollbar">
              {items.map((item, i) => (
                <div key={i} className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-xs font-bold text-brand-red shadow-sm">
                      {item.size}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{item.name}</div>
                      <div className="text-xs text-gray-500">Qty: {item.quantity} × {item.price} DA</div>
                    </div>
                  </div>
                  <div className="font-bold text-brand-dark">
                    {item.price * item.quantity} DA
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-6">
              <div className="flex justify-between items-center text-2xl font-extrabold">
                <span>Total Amount</span>
                <span className="text-brand-red">{totalAmount} DA</span>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-2 text-xs text-gray-400 justify-center font-medium">
              <Truck size={14} /> Free delivery for orders above 5000 DA
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
