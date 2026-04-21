import React from 'react';

export default function Footer() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (!user) return null;

  return (
    <footer className="h-10 bg-white border-t border-gray-100 flex items-center px-8 text-[10px] text-gray-400 font-medium shrink-0">
      <div className="ml-auto flex gap-4 uppercase tracking-widest">
        <span>v2.1.0-minimal</span>
      </div>
    </footer>
  );
}
