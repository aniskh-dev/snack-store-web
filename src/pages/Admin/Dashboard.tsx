import React, { useEffect, useState } from 'react';
import { TransactionService, OrderService } from '../../services/api';
import { Transaction, Order } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, DollarSign, Package, CheckCircle2, ArrowUpRight } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      TransactionService.getAll(),
      OrderService.getAll()
    ]).then(([txs, ords]) => {
      setTransactions(txs);
      setOrders(ords);
      setLoading(false);
    });
  }, []);

  const totalRevenue = transactions.reduce((acc, t) => acc + t.totalRevenue, 0);
  const totalProfit = transactions.reduce((acc, t) => acc + t.totalProfit, 0);
  const totalCompleted = transactions.length;
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;

  const stats = [
    { name: 'Total Revenue', value: `${totalRevenue} DA`, icon: DollarSign, color: 'bg-brand-orange text-white' },
    { name: 'Total Profit', value: `${totalProfit} DA`, icon: TrendingUp, color: 'bg-brand-yellow text-brand-dark' },
    { name: 'Completed Orders', value: totalCompleted, icon: CheckCircle2, color: 'bg-brand-dark text-white' },
    { name: 'Pending Orders', value: pendingOrders, icon: Package, color: 'bg-white text-brand-orange border-2 border-brand-orange' },
  ];

  // Prepare chart data (last 7 days - mock grouped data from actual txs)
  const chartData = transactions.slice(0, 10).reverse().map(t => ({
    name: new Date(t.createdAt?.seconds * 1000).toLocaleDateString(undefined, { day: '2-digit', month: 'short' }),
    revenue: t.totalRevenue,
    profit: t.totalProfit
  }));

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-5xl italic mb-2">BUSINESS OVERVIEW</h1>
        <p className="text-gray-500 font-black uppercase tracking-widest text-xs">Tracking wholesale performance and margins</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="card geometric-border p-8 flex flex-col gap-6 group hover:-translate-x-1 hover:-translate-y-1 transition-all">
            <div className={`w-14 h-14 border-2 border-brand-dark flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] ${stat.color}`}>
              <stat.icon size={28} strokeWidth={3} />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">{stat.name}</p>
              <h3 className="text-2xl font-black italic">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card geometric-border">
          <h3 className="text-2xl italic mb-10 flex items-center gap-2">
            REVENUE & PROFIT <ArrowUpRight size={22} className="text-brand-orange" strokeWidth={3} />
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="0" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="name" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={{ stroke: '#1A1A1A', strokeWidth: 2 }} 
                  tick={{ fill: '#9CA3AF', fontWeight: 'bold' }}
                />
                <YAxis 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={{ stroke: '#1A1A1A', strokeWidth: 2 }}
                  tick={{ fill: '#9CA3AF', fontWeight: 'bold' }}
                />
                <Tooltip 
                  cursor={{ fill: '#FFFBF0' }}
                  contentStyle={{ 
                    backgroundColor: '#1A1A1A', 
                    border: '2px solid #FF4D00',
                    color: '#fff',
                    fontWeight: 'black',
                    fontSize: '12px',
                    textTransform: 'uppercase'
                  }}
                />
                <Bar dataKey="revenue" fill="#FF4D00" radius={0} barSize={25} />
                <Bar dataKey="profit" fill="#FFCC00" radius={0} barSize={25} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card geometric-border">
          <h3 className="text-2xl italic mb-10 flex items-center gap-2">
            PERFORMANCE TREND <ArrowUpRight size={22} className="text-brand-yellow" strokeWidth={3} />
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="0" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="name" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={{ stroke: '#1A1A1A', strokeWidth: 2 }} 
                  tick={{ fill: '#9CA3AF', fontWeight: 'bold' }}
                />
                <YAxis 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={{ stroke: '#1A1A1A', strokeWidth: 2 }}
                  tick={{ fill: '#9CA3AF', fontWeight: 'bold' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1A1A1A', 
                    border: '2px solid #FFCC00',
                    color: '#fff',
                    fontWeight: 'black',
                    fontSize: '12px',
                    textTransform: 'uppercase'
                  }}
                />
                <Line 
                  type="stepAfter" 
                  dataKey="revenue" 
                  stroke="#FF4D00" 
                  strokeWidth={4} 
                  dot={{ r: 0 }} 
                  activeDot={{ r: 6, fill: '#FFCC00', stroke: '#1A1A1A', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card geometric-border p-0 overflow-hidden">
        <div className="p-8 border-b-2 border-brand-dark bg-gray-50 flex justify-between items-center">
          <h3 className="text-2xl italic">RECENT TRANSACTIONS</h3>
          <span className="text-[10px] font-black uppercase tracking-widest bg-brand-dark text-white px-3 py-1">LIVE DATA</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white border-b-2 border-brand-dark text-gray-400 text-[10px] font-black uppercase tracking-widest">
                <th className="py-4 px-8">Date</th>
                <th className="py-4 px-8">Order ID</th>
                <th className="py-4 px-8">Revenue</th>
                <th className="py-4 px-8">Cost</th>
                <th className="py-4 px-8">Profit</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-brand-dark/10">
              {transactions.slice(0, 5).map(tx => (
                <tr key={tx.id} className="group hover:bg-brand-orange/5 transition-colors">
                  <td className="py-6 px-8 font-black text-sm text-brand-dark">
                    {new Date(tx.createdAt?.seconds * 1000).toLocaleDateString()}
                  </td>
                  <td className="py-6 px-8 text-xs font-mono text-gray-400">
                    #{tx.orderId.substring(0, 8).toUpperCase()}
                  </td>
                  <td className="py-6 px-8 font-black text-brand-orange">{tx.totalRevenue} DA</td>
                  <td className="py-6 px-8 text-gray-500 font-bold">{tx.totalCost} DA</td>
                  <td className="py-6 px-8">
                    <span className="bg-brand-yellow text-brand-dark px-4 py-1.5 font-black text-[10px] uppercase tracking-widest border border-brand-dark shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]">
                      +{tx.totalProfit} DA
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
