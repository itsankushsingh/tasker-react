import { Link, useNavigate } from 'react-router-dom';
import { logoutUser } from '../services/api';
import { LogOut, CheckSquare, PlusCircle, UserPlus, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed', error);
      // fallback even if API fails
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  if (!user) return null;

  return (
    <nav className="h-16 border-b border-gray-100 flex items-center justify-between px-8 shrink-0 bg-white">
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="font-bold text-xl tracking-tight text-gray-900">TASK_CORE</Link>
        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-500">
          <Link to="/dashboard" className="hover:text-black transition-colors">Dashboard</Link>
          <Link to="/create-task" className="hover:text-black transition-colors">New Task</Link>
          {user.role === 'admin' && (
            <Link to="/assign-task" className="hover:text-black transition-colors">Assign</Link>
          )}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-xs font-bold text-gray-900">{user.username}</p>
          <p className="text-[10px] text-gray-400 capitalize">{user.role} Account</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <button 
          onClick={handleLogout}
          className="ml-2 text-xs font-bold px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
