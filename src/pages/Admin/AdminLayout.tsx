import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, ListOrdered, BarChart3, LogOut } from 'lucide-react';
import { logout } from '../../firebase';

const AdminLayout: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Analytics', href: '/admin', icon: LayoutDashboard },
    { name: 'Manage Products', href: '/admin/products', icon: ShoppingBag },
    { name: 'Manage Orders', href: '/admin/orders', icon: ListOrdered },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Sidebar */}
        <aside className="lg:w-72">
          <div className="mb-12 border-l-4 border-brand-orange pl-6 py-2">
            <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1 leading-none">Administrative Panel</h2>
            <p className="text-3xl font-display font-black text-brand-dark italic">CONTROL</p>
          </div>
          
          <nav className="space-y-4">
            {navItems.map(item => (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-4 px-6 py-5 border-2 border-brand-dark font-black tracking-widest uppercase text-xs transition-all ${
                  location.pathname === item.href 
                    ? 'bg-brand-orange text-white shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] -translate-x-1 -translate-y-1' 
                    : 'bg-white text-gray-500 hover:text-brand-orange hover:border-brand-orange'
                }`}
              >
                <item.icon size={18} strokeWidth={3} />
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-12 pt-12 border-t-2 border-brand-dark/10">
            <button 
              onClick={() => logout()}
              className="group flex items-center gap-4 px-6 py-4 border-2 border-transparent font-black tracking-widest uppercase text-[10px] text-gray-400 hover:text-brand-dark w-full transition-all"
            >
              <div className="p-2 border-2 border-transparent group-hover:border-brand-dark transition-all">
                <LogOut size={18} strokeWidth={3} />
              </div>
              Sign Out Securely
            </button>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-grow">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
