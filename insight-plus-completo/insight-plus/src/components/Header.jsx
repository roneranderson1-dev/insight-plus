import React from 'react';
import { useAuth } from '../context/AuthContext';

export const Header = ({ onShowAdmin, onBackHome }) => {
  const { user, logout } = useAuth();

  const firstName = user?.name.split(' ')[0] || '';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={onBackHome}>
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center shadow-lg">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                Insight+
              </h1>
              <p className="text-sm text-slate-600">Olá, {firstName}! 👋</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user?.isAdmin && (
              <button
                onClick={onShowAdmin}
                className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors"
              >
                📊 Ver Leads
              </button>
            )}

            <button
              onClick={logout}
              className="px-4 py-2 bg-slate-500 text-white rounded-lg text-sm hover:bg-slate-600 transition-colors"
            >
              🚪 Sair
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
