
import React, { useState } from 'react';
import { Article } from '../types';

interface AdminPanelProps {
  articles: Article[];
  onDelete: (id: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ articles, onDelete }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'users' | 'approvals'>('content');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Platform Command Center</h2>
          <p className="text-gray-500">Global oversight and user management</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('content')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'content' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Manage Content
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'users' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Users
          </button>
          <button 
            onClick={() => setActiveTab('approvals')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'approvals' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Writer Approvals
          </button>
        </div>
      </div>

      {activeTab === 'content' && (
        <div className="glass rounded-2xl border border-white/60 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 text-xs font-bold text-gray-500 uppercase tracking-wider border-b">
              <tr>
                <th className="px-6 py-4">Title & Topic</th>
                <th className="px-6 py-4">Author</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {articles.map(article => (
                <tr key={article.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{article.title}</div>
                    <div className="text-xs text-blue-600 font-medium">{article.topic}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{article.authorName}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-md uppercase">
                      {article.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(article.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => onDelete(article.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {articles.length === 0 && (
            <div className="p-12 text-center text-gray-400">No content found.</div>
          )}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-8 glass rounded-2xl border flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
            <h4 className="font-bold text-gray-900">User Management is Offline</h4>
            <p className="text-sm text-gray-500 mt-2">Active database connection required to edit live user profiles.</p>
          </div>
        </div>
      )}

      {activeTab === 'approvals' && (
        <div className="p-12 text-center glass rounded-2xl border-2 border-dashed border-gray-200">
          <p className="text-gray-400">No pending writer applications.</p>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
