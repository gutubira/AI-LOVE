
import React, { useState } from 'react';
import { User, Topic, Article } from '../types';
import { generateArticleDraft, polishArticle } from '../services/geminiService';
import { Icons, TOPICS } from '../constants';

interface WriterPortalProps {
  user: User;
  onPublish: (article: Article) => void;
}

const WriterPortal: React.FC<WriterPortalProps> = ({ user, onPublish }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [topic, setTopic] = useState<Topic>(Topic.POLITICS);
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');

  const handleAIDraft = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    const draft = await generateArticleDraft(topic, prompt);
    
    // Simplistic markdown parser for simulation
    const lines = draft.split('\n');
    const firstTitle = lines.find(l => l.startsWith('#'))?.replace('#', '').trim();
    if (firstTitle) setTitle(firstTitle);
    
    setContent(draft);
    setIsGenerating(false);
  };

  const handleAIPolish = async () => {
    if (!content) return;
    setIsGenerating(true);
    const polished = await polishArticle(content);
    setContent(polished);
    setIsGenerating(false);
  };

  const handlePublish = () => {
    if (!title || !content) return;
    const newArticle: Article = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      content,
      topic,
      authorId: user.id,
      authorName: user.name,
      status: 'published',
      createdAt: new Date().toISOString(),
    };
    onPublish(newArticle);
    setTitle('');
    setContent('');
    setPrompt('');
    alert("Article published successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Write New Story</h2>
          <p className="text-gray-500">Draft, refine with AI, and share with your readers</p>
        </div>
        <div className="flex gap-2">
          {TOPICS.map(t => {
            const Icon = (Icons as any)[t];
            return (
              <button 
                key={t}
                onClick={() => setTopic(t as Topic)}
                className={`p-3 rounded-xl border transition-all flex items-center gap-2 ${topic === t ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-200 text-gray-600 hover:border-blue-400'}`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{t}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <input 
            type="text" 
            placeholder="Story Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-4xl font-extrabold outline-none bg-transparent placeholder-gray-300 border-b border-transparent focus:border-gray-200 pb-4"
          />
          <textarea 
            placeholder="Tell your story..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-96 text-lg outline-none bg-transparent resize-none leading-relaxed placeholder-gray-300"
          />
          
          <div className="flex justify-end gap-3 pt-6 border-t">
            <button className="px-6 py-2 text-gray-600 hover:text-gray-900 font-medium">Save Draft</button>
            <button 
              onClick={handlePublish}
              className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg transition-transform active:scale-95"
            >
              Publish Article
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 glass rounded-2xl shadow-sm border border-white/60">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 00-2 0v1a1 1 0 002 0zM13 16v-1a1 1 0 00-2 0v1a1 1 0 002 0zM14.586 11l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414z" /></svg>
              Gemini AI Assist
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Describe your idea</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full mt-1 p-3 text-sm border rounded-xl bg-gray-50 focus:bg-white transition-colors h-24"
                  placeholder="e.g. A breakdown of recent economic shifts in the tech sector..."
                />
              </div>
              
              <button 
                onClick={handleAIDraft}
                disabled={isGenerating || !prompt}
                className="w-full py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-100 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isGenerating ? 'Processing...' : 'Generate AI Draft'}
              </button>
              
              <button 
                onClick={handleAIPolish}
                disabled={isGenerating || !content}
                className="w-full py-2 bg-teal-50 text-teal-700 font-semibold rounded-lg hover:bg-teal-100 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isGenerating ? 'Refining...' : 'AI Polish & Edit'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WriterPortal;
