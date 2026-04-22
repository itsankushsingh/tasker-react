/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import CreateTaskPage from './pages/CreateTaskPage';
import AssignTaskPage from './pages/AssignTaskPage';
import UpdateTaskPage from './pages/UpdateTaskPage';
import UsersPage from './pages/UsersPage';

import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) {
  const token = localStorage.getItem('accessToken');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  if (!token) return <Navigate to="/login" />;
  if (adminOnly && user?.role !== 'admin') return <Navigate to="/dashboard" />;

  return <>{children}</>;
}

function DynamicTitle() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    let title = 'TaskFlow Pro';
    
    if (path.startsWith('/dashboard')) title = 'Dashboard | TaskFlow Pro';
    else if (path.startsWith('/login')) title = 'Login | TaskFlow Pro';
    else if (path.startsWith('/register')) title = 'Register | TaskFlow Pro';
    else if (path.startsWith('/create-task')) title = 'Create Task | TaskFlow Pro';
    else if (path.startsWith('/assign-task')) title = 'Assign Task | TaskFlow Pro';
    else if (path.startsWith('/update-task')) title = 'Update Task | TaskFlow Pro';
    else if (path.startsWith('/users')) title = 'Users | TaskFlow Pro';

    document.title = title;
  }, [location]);

  return null;
}

export default function App() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  return (
    <Router>
      <DynamicTitle />
      <div className="h-screen flex flex-col bg-white text-gray-900 font-sans overflow-hidden">
        <Navbar />
        <main className="flex-1 flex overflow-hidden">
          {user && <Sidebar />}
          <section className="flex-1 overflow-y-auto bg-gray-50/50">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                
                <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                } />
                
                <Route path="/create-task" element={
                  <ProtectedRoute>
                    <CreateTaskPage />
                  </ProtectedRoute>
                } />
                
                <Route path="/assign-task" element={
                  <ProtectedRoute adminOnly>
                    <AssignTaskPage />
                  </ProtectedRoute>
                } />
                
                <Route path="/update-task/:id" element={
                  <ProtectedRoute>
                    <UpdateTaskPage />
                  </ProtectedRoute>
                } />

                <Route path="/users" element={
                  <ProtectedRoute>
                    <UsersPage />
                  </ProtectedRoute>
                } />

                <Route path="/" element={<Navigate to="/dashboard" />} />
              </Routes>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </Router>
  );
}


