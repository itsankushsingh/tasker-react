import React from 'react';

export default function Footer() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (!user) return null;

  return (
    <footer className="min-h-[40px] py-2 bg-white border-t border-gray-100 flex flex-col sm:flex-row items-center px-8 text-[10px] text-gray-400 font-medium shrink-0 gap-4">
      <div className="flex-1 text-center sm:text-left">
        <span>Note: The backend is deployed on Render’s free tier, which may go into a sleep state after inactivity. The first request may take up to 60 seconds to respond. If you experience delays, please retry after a short wait.</span>
      </div>
      <div className="sm:ml-auto flex gap-4 uppercase tracking-widest shrink-0">
        <span>v2.1.0-minimal</span>
      </div>
    </footer>
  );
}
