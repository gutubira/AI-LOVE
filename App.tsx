
import React, { useState, useEffect } from 'react';
import { User, UserRole, Topic, Article } from './types';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import WriterPortal from './pages/WriterPortal';
import AdminPanel from './pages/AdminPanel';
import ReaderView from './pages/ReaderView';
import Navbar from './components/Navbar';

const MOCK_USERS: User[] = [
  { id: '1', email: 'admin@nexus.com', memberId: 'ADM-001', name: 'System Admin', role: UserRole.ADMIN, isVerified: true, subscriptions: [] },
  { id: '2', email: 'writer@nexus.com', memberId: 'WRT-001', name: 'John Writer', role: UserRole.WRITER, isVerified: true, subscriptions: [] },
  { id: '3', email: 'reader@nexus.com', memberId: 'RED-001', name: 'Alice Reader', role: UserRole.READER, isVerified: true, subscriptions: [Topic.ECONOMICS, Topic.SPORTS] },
];

const INITIAL_ARTICLES: Article[] = [
  { id: 'a1', title: 'The Future of Sports Tech', content: 'Sports technology is changing the game...', topic: Topic.SPORTS, authorId: '2', authorName: 'John Writer', status: 'published', createdAt: new Date().toISOString() },
  { id: 'a2', title: 'Global Inflation Trends', content: 'Inflation is cooling down in major markets...', topic: Topic.ECONOMICS, authorId: '2', authorName: 'John Writer', status: 'published', createdAt: new Date().toISOString() },
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [currentPage, setCurrentPage] = useState<'login' | 'dashboard' | 'writer' | 'admin' | 'reader'>('login');

  useEffect(() => {
    const savedUser = localStorage.getItem('nexus_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      navigateByUserRole(user.role);
    }
  }, []);

  const navigateByUserRole = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN: setCurrentPage('admin'); break;
      case UserRole.WRITER: setCurrentPage('writer'); break;
      case UserRole.READER: setCurrentPage('reader'); break;
      default: setCurrentPage('dashboard');
    }
  };

  const handleLogin = (email: string, memberId: string) => {
    const user = MOCK_USERS.find(u => u.email === email && u.memberId === memberId);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('nexus_user', JSON.stringify(user));
      navigateByUserRole(user.role);
    } else {
      alert("Invalid credentials. For testing try: \nAdmin: admin@nexus.com / ADM-001\nWriter: writer@nexus.com / WRT-001\nReader: reader@nexus.com / RED-001\n\nOr use the Sign Up / Google Login buttons!");
    }
  };

  const handleSignUp = (userData: { name: string; email: string; role: UserRole }) => {
    // In a real app, this would be a database call
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: userData.email,
      memberId: `MBR-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      name: userData.name,
      role: userData.role,
      isVerified: true,
      subscriptions: []
    };
    
    setCurrentUser(newUser);
    localStorage.setItem('nexus_user', JSON.stringify(newUser));
    navigateByUserRole(newUser.role);
    alert(`Account created! Your unique Member ID is: ${newUser.memberId}. Keep it safe!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('login');
    localStorage.removeItem('nexus_user');
  };

  const addArticle = (article: Article) => {
    setArticles(prev => [article, ...prev]);
  };

  const deleteArticle = (id: string) => {
    setArticles(prev => prev.filter(a => a.id !== id));
  };

  const renderPage = () => {
    if (!currentUser && currentPage !== 'login') return <Login onLogin={handleLogin} onSignUp={handleSignUp} />;

    switch (currentPage) {
      case 'login': return <Login onLogin={handleLogin} onSignUp={handleSignUp} />;
      case 'admin': return <AdminPanel articles={articles} onDelete={deleteArticle} />;
      case 'writer': return <WriterPortal user={currentUser!} onPublish={addArticle} />;
      case 'reader': return <ReaderView articles={articles} user={currentUser!} />;
      default: return <Dashboard user={currentUser!} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {currentUser && (
        <Navbar 
          user={currentUser} 
          onLogout={handleLogout} 
          onNavigate={(page: any) => setCurrentPage(page)} 
        />
      )}
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <footer className="py-6 text-center text-gray-500 text-sm border-t glass">
        &copy; {new Date().getFullYear()} Nexus News. Powered by Gemini AI.
      </footer>
    </div>
  );
};

export default App;
