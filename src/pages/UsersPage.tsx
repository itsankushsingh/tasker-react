import { useState, useEffect } from 'react';
import { getAllUsers } from '../services/api';
import { User } from '../types';
import { Users, Mail, Shield, User as UserIcon, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await getAllUsers();
      // Assuming pattern matches tasks: response.data.users
      const usersData = response.data.users || response.data;
      setUsers(Array.isArray(usersData) ? usersData : []);
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-sky-400" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Team Directory</h1>
        <p className="text-gray-500 text-sm mt-1">Manage and view all registered team members</p>
      </header>

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((u) => (
          <motion.div
            key={u._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-sky-50 group-hover:text-sky-500 transition-colors">
                <UserIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{u.username}</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Shield className={`w-3 h-3 ${u.role === 'admin' ? 'text-blue-500' : 'text-gray-400'}`} />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">{u.role}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-gray-500 px-3 py-2 bg-gray-50 rounded-lg">
                <Mail className="w-3.5 h-3.5" />
                <span className="truncate">{u.email}</span>
              </div>
              {u.fullName && (
                <div className="text-xs text-gray-400 px-3">
                  <span className="font-medium text-gray-600 font-mono text-[10px] mr-2">NAME:</span>
                  {u.fullName}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
