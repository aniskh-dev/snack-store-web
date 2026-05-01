import React, { useEffect, useState } from 'react';
import { OrderService } from '../../services/api';
import { Order, OrderStatus } from '../../types';
import { Package, MapPin, Phone, Calendar, Clock, ChevronDown, CheckCircle2, Truck, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const loadOrders = async () => {
    const data = await OrderService.getAll();
    setOrders(data);
    setLoading(false);
  };

  useEffect(() => { loadOrders(); }, []);

  const handleStatusChange = async (id: string, status: OrderStatus) => {
    await OrderService.updateStatus(id, status);
    loadOrders();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-orange-100 text-orange-600';
      case 'Out for Delivery': return 'bg-blue-100 text-blue-600';
      case 'Delivered': return 'bg-purple-100 text-purple-600';
      case 'Confirmed': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl mb-2">Order Management</h1>
          <p className="text-gray-500 font-medium font-bold uppercase tracking-widest text-xs">Handle your wholesale requests</p>
        </div>
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex gap-4 px-6">
          <div className="text-center">
            <div className="text-xs font-bold text-gray-400 uppercase">Total</div>
            <div className="font-display font-extrabold text-xl">{orders.length}</div>
          </div>
          <div className="w-px bg-gray-100 h-8 self-center" />
          <div className="text-center text-orange-600">
            <div className="text-xs font-bold uppercase opacity-60">Pending</div>
            <div className="font-display font-extrabold text-xl">{orders.filter(o => o.status === 'Pending').length}</div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="card p-0 overflow-hidden group">
            <div 
              className={`p-6 cursor-pointer hover:bg-gray-50 transition-colors flex flex-col md:flex-row gap-6 md:items-center ${expandedOrder === order.id ? 'bg-red-50/20' : ''}`}
              onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
            >
              <div className="flex-grow grid md:grid-cols-4 gap-6 items-center">
                <div>
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <Calendar size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">{new Date(order.createdAt?.seconds * 1000).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-brand-dark">{order.customerName}</h3>
                  <div className="text-xs font-mono text-gray-400">#{order.id.substring(0, 8)}</div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                    <MapPin size={14} className="flex-shrink-0" />
                    <span className="line-clamp-1">{order.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                    <Phone size={14} className="flex-shrink-0" />
                    <span>{order.phone}</span>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase mb-1">Order Value</div>
                  <div className="text-2xl font-display font-extrabold text-brand-red">{order.totalAmount} DA</div>
                </div>

                <div>
                  <span className={`px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-2 ${getStatusColor(order.status)}`}>
                    <Clock size={14} /> {order.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t md:border-t-0 pt-4 md:pt-0">
                <div className="flex-grow md:flex-grow-0">
                  <select 
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                    onClick={(e) => e.stopPropagation()}
                    className={`w-full md:w-32 px-3 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-red-100 outline-none ${order.status === 'Confirmed' ? 'opacity-50 pointer-events-none' : ''}`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Confirmed">Confirmed</option>
                  </select>
                </div>
                <ChevronDown size={20} className={`text-gray-400 transition-transform ${expandedOrder === order.id ? 'rotate-180' : ''}`} />
              </div>
            </div>

            <AnimatePresence>
              {expandedOrder === order.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-gray-100 bg-gray-50/50 overflow-hidden"
                >
                  <div className="p-8 grid md:grid-cols-2 gap-12">
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Ordered Items</h4>
                      <div className="space-y-3">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between items-center bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[10px] font-bold text-brand-red">
                                {item.size}
                              </div>
                              <div>
                                <div className="font-bold text-sm">{item.name}</div>
                                <div className="text-[10px] text-gray-400">Qty: {item.quantity} × {item.price} DA</div>
                              </div>
                            </div>
                            <div className="text-sm font-bold text-brand-dark">
                              {item.price * item.quantity} DA
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-200 flex justify-between items-end">
                        <div>
                          <p className="text-xs font-bold text-gray-400 uppercase mb-1">Total Margin (Profit)</p>
                          <p className="text-green-600 font-bold">
                            +{order.items.reduce((sum, item) => sum + ((item.price - item.cost) * item.quantity), 0)} DA
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-gray-400 uppercase mb-1">Final Amount</p>
                          <p className="text-2xl font-display font-extrabold text-brand-red">{order.totalAmount} DA</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div>
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Customer Details</h4>
                        <div className="grid gap-4">
                          <div className="bg-white p-4 rounded-3xl border border-gray-100">
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Secondary Contact</p>
                            <p className="font-bold">{order.secondaryPhone || 'N/A'}</p>
                          </div>
                          <div className="bg-white p-4 rounded-3xl border border-gray-100">
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Special Instructions</p>
                            <p className="text-sm text-gray-500 italic">No specific instructions provided.</p>
                          </div>
                        </div>
                      </div>

                      {order.status !== 'Confirmed' && (
                        <div className="p-4 bg-orange-50 rounded-3xl border border-orange-100 flex gap-4">
                          <AlertCircle className="text-orange-600 flex-shrink-0" size={20} />
                          <p className="text-xs text-orange-800 font-medium">
                            Setting status to <span className="font-bold">Confirmed</span> will lock the order and record it as a final transaction for analytics.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        
        {orders.length === 0 && !loading && (
          <div className="text-center py-20 bg-gray-100 rounded-3xl border-2 border-dashed border-gray-200">
            <Package size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-bold uppercase tracking-widest">No orders found yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
