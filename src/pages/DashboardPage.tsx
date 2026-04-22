import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllTasks, deleteTask, updateTaskStatus } from '../services/api';
import { Task } from '../types';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Edit3, 
  AlertCircle,
  Search,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await getAllTasks();
      const sortedTasks = (response.data.tasks as Task[]).sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setTasks(sortedTasks);
    } catch (err: any) {
      setError('Failed to load tasks. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (task: Task) => {
    const id = task._id || (task as any).id || (task as any)._id;
    if (!id) return;
    
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => {
        const tid = t._id || (t as any).id || (t as any)._id;
        return tid !== id;
      }));
    } catch (err: any) {
      const message = err.response?.data?.message || err.message || 'Delete failed';
      setError(message);
      setTimeout(() => setError(''), 5000);
    }
  };

  const handleToggleStatus = async (task: Task) => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    try {
      await updateTaskStatus(task._id, newStatus);
      setTasks(tasks.map(t => t._id === task._id ? { ...t, status: newStatus } : t));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Status update failed');
      setTimeout(() => setError(''), 5000);
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || task.status === filter;
    return matchesSearch && matchesFilter;
  });

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      >
        <Clock className="w-8 h-8 text-sky-400" />
      </motion.div>
    </div>
  );

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Team Tasks</h1>
          <p className="text-gray-500 text-sm mt-1">Overview of current sprint workload</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/create-task')}
            className="px-4 py-2 bg-sky-100 text-sky-700 text-sm font-bold rounded-lg border border-sky-200 hover:bg-sky-200 transition-colors cursor-pointer"
          >
            + Create Task
          </button>
          {user.role === 'admin' && (
            <button 
              onClick={() => navigate('/assign-task')}
              className="px-4 py-2 bg-blue-50 text-blue-700 text-sm font-bold rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              Assign Task
            </button>
          )}
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm">
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Total Tasks</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{tasks.length}</p>
        </div>
        <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm">
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest text-sky-600">Pending</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{tasks.filter(t => t.status === 'pending').length}</p>
        </div>
        <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm">
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest text-green-600">Completed</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{tasks.filter(t => t.status === 'completed').length}</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 w-full shadow-sm"
          />
        </div>
        <div className="flex bg-white p-1 rounded-lg border border-gray-100 shadow-sm">
          {(['all', 'pending', 'completed'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all uppercase tracking-tight cursor-pointer ${
                filter === f ? 'bg-gray-100 text-black' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 flex items-center space-x-2">
          <AlertCircle className="w-5 h-5" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      {/* Task List / Table */}
      <div className="bg-white border border-gray-200 rounded-2xl flex flex-col overflow-hidden shadow-sm">
        <div className="hidden md:grid grid-cols-6 text-[10px] uppercase font-bold text-gray-400 px-8 py-4 border-b border-gray-100 bg-gray-50/30">
          <div className="col-span-2">Task Details</div>
          <div>Assigned To</div>
          <div>Due Date</div>
          <div>Status</div>
          <div className="text-right">Actions</div>
        </div>

        <div className="divide-y divide-gray-50">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-gray-400 text-sm font-medium">No tasks found matching your criteria</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <motion.div
                  key={task._id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col md:grid md:grid-cols-6 md:items-center px-4 md:px-8 py-4 md:py-5 border-b border-gray-50 hover:bg-gray-50/80 transition-colors group gap-3 md:gap-0"
                >
                  <div className="md:col-span-2 md:pr-6">
                    <p className={`text-sm font-bold text-gray-900 ${task.status === 'completed' ? 'line-through text-gray-400' : ''}`}>
                      {task.title}
                    </p>
                    <p className="text-xs text-gray-400 truncate mt-0.5">
                      {task.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {task.assignedTo ? (
                      <>
                        <div className="w-6 h-6 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-[10px] font-bold text-sky-700">
                          {(task.assignedTo as any).username?.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-xs text-gray-600">{(task.assignedTo as any).username}</span>
                      </>
                    ) : (
                      <span className="text-xs text-gray-300 italic">Unassigned</span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-gray-300" />
                    <span>{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>

                  <div>
                    <button 
                      onClick={() => handleToggleStatus(task)}
                      className={`px-2.5 py-1 text-[10px] font-bold rounded uppercase tracking-tight transition-all cursor-pointer ${
                        task.status === 'completed' 
                          ? 'bg-green-50 text-green-700 border border-green-100' 
                          : 'bg-yellow-50 text-yellow-700 border border-yellow-100'
                      }`}
                    >
                      {task.status}
                    </button>
                  </div>

                  <div className="flex justify-start md:justify-end gap-2 mt-2 md:mt-0 pt-3 md:pt-0 border-t border-gray-50 md:border-none">
                    <button 
                      onClick={() => navigate(`/update-task/${task._id || (task as any).id}`)}
                      className="w-8 h-8 flex items-center justify-center border border-gray-100 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-400 hover:text-gray-900 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(task)}
                      className="w-8 h-8 flex items-center justify-center border border-red-50 text-red-400 rounded-lg hover:bg-red-50 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
