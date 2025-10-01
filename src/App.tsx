import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import ProjectsPage from './components/ProjectsPage';
import GalleryPage from './components/GalleryPage';
import ContactsPage from './components/ContactsPage';
import TeamPage from './components/TeamPage';
import AnnouncementsPage from './components/AnnouncementsPage';
import AchievementsPage from './components/AchievementsPage';
import LoginModal from './components/LoginModal';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('brainlab-auth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (password: string) => {
    // Simple password check - in production, this should be more secure
    if (password === 'brainlab2025') {
      setIsAuthenticated(true);
      localStorage.setItem('brainlab-auth', 'true');
      setShowLogin(false);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('brainlab-auth');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage isAuthenticated={isAuthenticated} />;
      case 'projects':
        return <ProjectsPage isAuthenticated={isAuthenticated} />;
      case 'gallery':
        return <GalleryPage isAuthenticated={isAuthenticated} />;
      case 'team':
        return <TeamPage isAuthenticated={isAuthenticated} />;
      case 'announcements':
        return <AnnouncementsPage isAuthenticated={isAuthenticated} />;
      case 'achievements':
        return <AchievementsPage isAuthenticated={isAuthenticated} />;
      case 'contacts':
        return <ContactsPage />;
      default:
        return <HomePage isAuthenticated={isAuthenticated} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        isAuthenticated={isAuthenticated}
        onLogin={() => setShowLogin(true)}
        onLogout={handleLogout}
      />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      
      {showLogin && (
        <LoginModal
          onLogin={handleLogin}
          onClose={() => setShowLogin(false)}
        />
      )}
    </div>
  );
}

export default App;