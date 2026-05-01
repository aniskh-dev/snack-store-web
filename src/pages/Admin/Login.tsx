import React from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginWithGoogle } from '../../firebase';
import { LogIn, ShieldAlert, LayoutDashboard } from 'lucide-react';

const AdminLogin: React.FC = () => {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return null;
  if (isAdmin) return <Navigate to="/admin" />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-24 flex items-center justify-center">
      <div className="card max-w-md w-full p-12 text-center border-2 border-red-50">
        <div className="w-20 h-20 bg-red-100 rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-brand-red">
          <LayoutDashboard size={40} />
        </div>
        
        <h1 className="text-3xl mb-4">Owner Portal</h1>
        <p className="text-gray-500 mb-10 font-medium">
          Access the Snack Zone distribution dashboard. Please sign in with your authorized Google account.
        </p>

        {user && !isAdmin && (
          <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-2xl flex gap-3 text-sm font-bold border border-red-100">
            <ShieldAlert size={20} className="flex-shrink-0" />
            <p className="text-left">Your account ({user.email}) is not authorized to access the admin panel.</p>
          </div>
        )}

        <button 
          onClick={() => loginWithGoogle()}
          className="btn-primary w-full py-4 text-lg"
        >
          <LogIn size={20} /> Sign in with Google
        </button>

        <p className="mt-8 text-xs text-gray-400 font-medium italic">
          If you are the owner and can't log in, verify your email in the system configuration.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
