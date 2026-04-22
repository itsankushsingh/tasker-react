import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { assignTask, getAllUsers } from '../services/api';
import { User } from '../types';
import { UserPlus, Loader2, Calendar, ClipboardList, Type, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function AssignTaskPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    assignedTo: ''
  });
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchingUsers, setFetchingUsers] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await getAllUsers();
      setUsers(response.data.users);
    } catch (err) {
      setError('Failed to load users list.');
    } finally {
      setFetchingUsers(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.assignedTo) {
      setError('Please select a user to assign the task to.');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      await assignTask(formData);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to assign task.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-2xl mx-auto py-6 md:py-12 px-4 md:px-0">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-gray-100 rounded-[2.5rem] p-6 md:p-12 shadow-sm"
      >
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-[1.5rem] flex items-center justify-center mb-6">
            <UserPlus className="w-8 h-8 text-gray-900" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Assign New Task</h1>
          <p className="text-gray-400 text-xs mt-2 font-medium uppercase tracking-widest leading-relaxed">Delegate to your team</p>
        </div>

        {error && (
          <div className="mb-8 p-4 text-xs font-bold text-red-500 bg-red-50/50 rounded-xl border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 ml-1">Task Title</label>
            <input
              name="title"
              type="text"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all text-gray-900 text-lg font-bold shadow-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 ml-1">Instructions</label>
            <textarea
              name="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all text-gray-900 text-sm shadow-sm resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 ml-1">Deadline</label>
              <input
                name="dueDate"
                type="date"
                required
                value={formData.dueDate}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all text-gray-900 text-sm shadow-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 ml-1">Assignee</label>
              <div className="relative">
                <select
                  name="assignedTo"
                  required
                  value={formData.assignedTo}
                  onChange={handleChange}
                  disabled={fetchingUsers}
                  className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all text-gray-900 text-sm shadow-sm appearance-none cursor-pointer disabled:opacity-50"
                >
                  <option value="">Select teammate</option>
                  {users.map(user => (
                    <option key={user._id} value={user._id}>{user.username}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <span className="text-[10px]">▼</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 py-4 px-6 bg-gray-50 hover:bg-gray-100 text-gray-500 text-xs font-bold uppercase tracking-widest rounded-2xl transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || fetchingUsers}
              className="flex-[2] py-4 px-6 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-2xl transition-all border border-blue-100 flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Confirm Assignment</span>}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
