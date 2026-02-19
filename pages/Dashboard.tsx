
import React from 'react';
import { User } from '../types';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="max-w-4xl mx-auto text-center space-y-8 py-12">
      <div className="inline-flex p-4 rounded-3xl bg-blue-50 text-blue-600 mb-4">
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
      </div>
      
      <h2 className="text-5xl font-extrabold text-gray-900 leading-tight">
        Your Gateway to <br />
        <span className="text-blue-600">Specialized Knowledge.</span>
      </h2>
      
      <p className="text-xl text-gray-500 max-w-2xl mx-auto">
        Welcome back, {user.name}. Nexus News combines expert reporting with the power of Gemini AI to bring you the most relevant updates in Sports, Economics, and Politics.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
        <div className="p-8 glass rounded-3xl border border-white/40 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-blue-600 mb-2">Sports</div>
          <p className="text-sm text-gray-500">From the courts to the analytics, stay ahead of the game.</p>
        </div>
        <div className="p-8 glass rounded-3xl border border-white/40 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-indigo-600 mb-2">Economics</div>
          <p className="text-sm text-gray-500">Market shifts, global trends, and financial clarity.</p>
        </div>
        <div className="p-8 glass rounded-3xl border border-white/40 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-purple-600 mb-2">Politics</div>
          <p className="text-sm text-gray-500">Unbiased reporting on the systems that shape our world.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
