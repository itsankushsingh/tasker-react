import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, UserPlus, Users, FolderOpen } from 'lucide-react';

export default function Sidebar() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const location = useLocation();

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-64 border-r border-gray-100 p-6 flex flex-col gap-8 shrink-0 bg-white hidden lg:flex">
      <div>
        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-4">Management</p>
        <ul className="flex flex-col gap-2">
          <Link 
            to="/dashboard" 
            className={`flex items-center gap-3 text-sm font-medium p-2 rounded-lg transition-colors ${
              isActive('/dashboard') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isActive('/dashboard') ? 'bg-blue-600' : 'bg-gray-300'}`}></span>
            Dashboard
          </Link>
          <Link 
            to="/create-task" 
            className={`flex items-center gap-3 text-sm font-medium p-2 rounded-lg transition-colors ${
              isActive('/create-task') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isActive('/create-task') ? 'bg-blue-600' : 'bg-gray-300'}`}></span>
            Create Task
          </Link>
          {user.role === 'admin' && (
            <Link 
              to="/assign-task" 
              className={`flex items-center gap-3 text-sm font-medium p-2 rounded-lg transition-colors ${
                isActive('/assign-task') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isActive('/assign-task') ? 'bg-blue-600' : 'bg-gray-300'}`}></span>
              Assign Tasks
            </Link>
          )}
        </ul>
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-4">Resources</p>
        <ul className="flex flex-col gap-2 text-sm text-gray-600">
          <Link 
            to="/users"
            className={`flex items-center gap-2 p-2 hover:text-black cursor-pointer transition-colors rounded-lg ${
              isActive('/users') ? 'bg-blue-50 text-blue-700 font-bold' : ''
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Team Directory</span>
          </Link>
        </ul>
      </div>

      <div className="mt-auto p-4 bg-sky-100 rounded-xl">
        <p className="text-xs font-bold text-sky-800 mb-1">
          {user.role === 'admin' ? 'Admin Access' : 'User Access'}
        </p>
        <p className="text-[10px] text-sky-700 leading-tight">
          {user.role === 'admin' 
            ? 'You have full permission to assign tasks and manage users.' 
            : 'You can track and manage your assigned tasks.'}
        </p>
      </div>
    </aside>
  );
}
