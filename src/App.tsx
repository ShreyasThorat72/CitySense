import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { Chatbot } from './components/Chatbot';
import { Home } from './pages/Home';
import { ReportIssue } from './pages/ReportIssue';
import { IssueMap } from './pages/IssueMap';
import { GovContacts } from './pages/GovContacts';
import { Dashboard } from './pages/Dashboard';
import { AdminPanel } from './pages/AdminPanel';
import { Services } from './pages/Services';
import { Electricity } from './pages/Electricity';
import { WaterSupply } from './pages/WaterSupply';
import { Wards } from './pages/Wards';
import { Schools } from './pages/Schools';
import { Game } from './pages/Game';
import { About } from './pages/About';
import { useStore } from './store';

export default function App() {
  const { user, issues, users, login, signup, logout, addIssue, updateIssueStatus, deleteIssue } = useStore();
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');

  const handlePageChange = (page: string) => {
    // Auth guard
    if ((page === 'dashboard' || page === 'report' || page === 'admin') && !user) {
      setAuthTab('login');
      setIsAuthOpen(true);
      return;
    }
    if (page === 'admin' && user?.role !== 'admin') {
      setCurrentPage('home');
      return;
    }
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const openAuth = (tab: 'login' | 'signup') => {
    setAuthTab(tab);
    setIsAuthOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        user={user} 
        onLogout={logout} 
        onOpenAuth={openAuth} 
        currentPage={currentPage} 
        onPageChange={handlePageChange} 
      />

      <main className="flex-1">
        {currentPage === 'home' && <Home onPageChange={handlePageChange} onOpenAuth={openAuth} />}
        {currentPage === 'report' && user && <ReportIssue user={user} onAddIssue={addIssue} onPageChange={handlePageChange} />}
        {currentPage === 'map' && <IssueMap issues={issues} />}
        {currentPage === 'govt' && <GovContacts />}
        {currentPage === 'services' && <Services onPageChange={handlePageChange} />}
        {currentPage === 'electricity' && <Electricity onPageChange={handlePageChange} />}
        {currentPage === 'water' && <WaterSupply onPageChange={handlePageChange} />}
        {currentPage === 'wards' && <Wards />}
        {currentPage === 'schools' && <Schools />}
        {currentPage === 'game' && <Game onPageChange={handlePageChange} />}
        {currentPage === 'about' && <About onPageChange={handlePageChange} />}
        {currentPage === 'dashboard' && user && <Dashboard user={user} issues={issues} onPageChange={handlePageChange} />}
        {currentPage === 'admin' && user?.role === 'admin' && (
          <AdminPanel 
            issues={issues} 
            users={users} 
            onUpdateStatus={updateIssueStatus} 
            onDeleteIssue={deleteIssue} 
          />
        )}
      </main>

      <Footer onPageChange={handlePageChange} />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        initialTab={authTab} 
        onLogin={login} 
        onSignup={signup} 
      />

      <Chatbot />
    </div>
  );
}
