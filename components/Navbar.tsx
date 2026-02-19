
import React from 'react';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User;
  onLogout: () => void;
  onNavigate: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onNavigate }) => {
  return (
    <nav className="glass sticky top-0 z-50 border-b shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 
            className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent cursor-pointer"
            onClick={() => onNavigate('dashboard')}
          >
            Nexus News
          </h1>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-600">
            {user.role === UserRole.READER && (
              <button onClick={() => onNavigate('reader')} className="hover:text-blue-600">Explore</button>
            )}
            {user.role === UserRole.WRITER && (
              <button onClick={() => onNavigate('writer')} className="hover:text-blue-600">Writer Portal</button>
            )}
            {user.role === UserRole.ADMIN && (
              <button onClick={() => onNavigate('admin')} className="hover:text-blue-600">Admin Dashboard</button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-gray-500 uppercase">{user.role}</p>
          </div>
          <button 
            onClick={onLogout}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
