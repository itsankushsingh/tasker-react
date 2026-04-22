import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { updateTask, getAllTasks } from '../services/api';
import { Edit3, Loader2, Calendar, ClipboardList, Type, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function UpdateTaskPage() {
  const { id } = useParams<{ id: string }>();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    status: 'pending' as 'pending' | 'completed'
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      // Typically we'd have a getTaskById, but API spec says get all tasks. 
      // We'll filter from all tasks for now.
      const response = await getAllTasks();
      const task = response.data.tasks.find((t: any) => t._id === id);
      if (task) {
        setFormData({
          title: task.title,
          description: task.description,
          dueDate: new Date(task.dueDate).toISOString().split('T')[0],
          status: task.status
        });
      } else {
        setError('Task not found.');
      }
    } catch (err) {
      setError('Failed to fetch task details.');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setLoading(true);
    setError('');
    
    try {
      await updateTask(id, formData);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update task.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (fetching) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-sky-400" /></div>;

  return (
    <div className="max-w-2xl mx-auto py-6 md:py-12 px-4 md:px-0">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm"
      >
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="p-4 bg-sky-50 rounded-2xl mb-4">
            <Edit3 className="w-10 h-10 text-sky-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Update Task</h1>
          <p className="text-gray-500 mt-2">Modify task details and tracking status</p>
        </div>

        {error && (
          <div className="mb-8 p-4 text-sm text-red-600 bg-red-50 rounded-xl border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
              <Type className="w-4 h-4 text-sky-400" />
              <span>Task Title</span>
            </label>
            <input
              name="title"
              type="text"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition-all text-black text-lg"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
              <ClipboardList className="w-4 h-4 text-sky-400" />
              <span>Description</span>
            </label>
            <textarea
              name="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition-all text-black resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
                <Calendar className="w-4 h-4 text-sky-400" />
                <span>Due Date</span>
              </label>
              <input
                name="dueDate"
                type="date"
                required
                value={formData.dueDate}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition-all text-black"
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
                <CheckCircle className="w-4 h-4 text-sky-400" />
                <span>Status</span>
              </label>
              <select
                name="status"
                required
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition-all text-black appearance-none cursor-pointer"
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-[2] py-3 px-4 bg-sky-400 hover:bg-sky-500 text-white font-semibold rounded-xl transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>Update Task</span>}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
