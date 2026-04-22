import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logoutUser } from '../services/api';
import { Menu, X, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed', error);
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  if (!user) return null;

  return (
    <nav className="border-b border-gray-100 shrink-0 bg-white relative z-50">
      <div className="h-16 flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-2 md:gap-4">
          {location.pathname !== '/dashboard' && (
            <button 
              onClick={() => navigate(-1)} 
              className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
              title="Go Back"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
          )}
          <Link to="/dashboard" className="font-bold text-xl tracking-tight text-gray-900 hidden sm:block">TASK_CORE</Link>
          <Link to="/dashboard" className="font-bold text-xl tracking-tight text-gray-900 sm:hidden">TC</Link>
          <div className="hidden md:flex ml-4 gap-6 text-sm font-medium text-gray-500">
            <Link to="/dashboard" className={`transition-colors ${location.pathname === '/dashboard' ? 'text-black font-bold' : 'hover:text-black'}`}>Dashboard</Link>
            <Link to="/create-task" className={`transition-colors ${location.pathname === '/create-task' ? 'text-black font-bold' : 'hover:text-black'}`}>New Task</Link>
            {user.role === 'admin' && (
              <Link to="/assign-task" className={`transition-colors ${location.pathname === '/assign-task' ? 'text-black font-bold' : 'hover:text-black'}`}>Assign</Link>
            )}
            <Link to="/users" className={`transition-colors ${location.pathname === '/users' ? 'text-black font-bold' : 'hover:text-black'}`}>Team</Link>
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
            className="hidden md:block ml-2 text-xs font-bold px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 cursor-pointer"
          >
            Logout
          </button>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 -mr-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-gray-600" /> : <Menu className="w-5 h-5 text-gray-600" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-100 shadow-lg px-4 py-4 flex flex-col gap-4">
          <div className="flex flex-col gap-3 text-sm font-medium text-gray-600">
            <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className={`p-2 rounded-lg ${location.pathname === '/dashboard' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50'}`}>Dashboard</Link>
            <Link to="/create-task" onClick={() => setIsMobileMenuOpen(false)} className={`p-2 rounded-lg ${location.pathname === '/create-task' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50'}`}>Create Task</Link>
            {user.role === 'admin' && (
              <Link to="/assign-task" onClick={() => setIsMobileMenuOpen(false)} className={`p-2 rounded-lg ${location.pathname === '/assign-task' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50'}`}>Assign Tasks</Link>
            )}
            <Link to="/users" onClick={() => setIsMobileMenuOpen(false)} className={`p-2 rounded-lg ${location.pathname === '/users' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50'}`}>Team Directory</Link>
          </div>
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                  {user.username.charAt(0).toUpperCase()}
               </div>
               <div>
                  <p className="text-sm font-bold text-gray-900">{user.username}</p>
                  <p className="text-xs text-gray-500 capitalize">{user.role} Account</p>
               </div>
            </div>
            <button 
              onClick={handleLogout}
              className="text-xs font-bold px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
