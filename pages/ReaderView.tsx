
import React, { useState } from 'react';
import { Article, User, Topic } from '../types';
import { Icons, TOPICS } from '../constants';

interface ReaderViewProps {
  articles: Article[];
  user: User;
}

const ReaderView: React.FC<ReaderViewProps> = ({ articles, user }) => {
  const [filter, setFilter] = useState<Topic | 'All'>('All');

  const filteredArticles = filter === 'All' 
    ? articles 
    : articles.filter(a => a.topic === filter);

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Today's Headlines</h2>
          <p className="text-gray-500 mt-2 text-lg">Curated news for {user.name}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={() => setFilter('All')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'All' ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            All Topics
          </button>
          {TOPICS.map(t => (
            <button 
              key={t}
              onClick={() => setFilter(t as Topic)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === t ? 'bg-black text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.map((article, i) => (
          <article key={article.id} className="group flex flex-col glass rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-white/40 cursor-pointer">
            <div className="h-56 bg-gray-200 overflow-hidden relative">
              <img 
                src={`https://picsum.photos/600/400?random=${i}`} 
                alt={article.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-black text-xs font-bold rounded-lg uppercase tracking-wider border border-white/20">
                  {article.topic}
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {article.title}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-3 mb-6 leading-relaxed">
                {article.content}
              </p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                    {article.authorName[0]}
                  </div>
                  <span className="text-xs font-medium text-gray-500">{article.authorName}</span>
                </div>
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">
                  {new Date(article.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-gray-400 font-medium">No articles found in this topic yet.</p>
        </div>
      )}
    </div>
  );
};

export default ReaderView;
