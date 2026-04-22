import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';
import { LogIn, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await loginUser({ email, password });
      localStorage.setItem('accessToken', response.data.accessToken);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 md:px-0">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm p-6 md:p-10 bg-white border border-gray-100 rounded-[2rem] shadow-sm"
      >
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center mb-4">
            <LogIn className="w-6 h-6 text-gray-900" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Sign in to TaskFlow</h1>
          <p className="text-gray-400 text-xs mt-2 font-medium uppercase tracking-widest">Management Portal</p>
        </div>

        {error && (
          <div className="mb-6 p-4 text-xs font-bold text-red-500 bg-red-50/50 rounded-xl border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 ml-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-gray-900 text-sm shadow-sm"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 ml-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-gray-900 text-sm shadow-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-gray-900 hover:bg-black text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-50 shadow-lg shadow-gray-200 cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Login</span>}
          </button>
        </form>

        <p className="mt-10 text-center text-[10px] font-bold uppercase tracking-widest text-gray-400">
          New here?{' '}
          <Link to="/register" className="text-blue-600 hover:text-blue-700">
            Create Account
          </Link>
        </p>
        <div className="mt-6 p-4 text-[10px] text-gray-500 bg-gray-50 rounded-xl border border-gray-100 text-center leading-relaxed">
          Note: The backend is deployed on Render’s free tier, which may go into a sleep state after inactivity. The first request may take up to 60 seconds to respond. If you experience delays, please retry after a short wait.
        </div>
      </motion.div>
    </div>
  );
}
