import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useIPOs } from './hooks/useIPOs';
import Login from './components/Auth/Login';
import CreateAccount from './components/Auth/CreateAccount';
import ForgotPassword from './components/Auth/ForgotPassword';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Dashboard/Dashboard';
import ManageIPO from './components/IPO/ManageIPO';

type AuthView = 'login' | 'register' | 'forgot-password';

function App() {
  const { user, login, register, forgotPassword, logout, loading } = useAuth();
  const { ipos, stats, addIPO, updateIPO, deleteIPO } = useIPOs();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [authView, setAuthView] = useState<AuthView>('login');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    switch (authView) {
      case 'register':
        return (
          <CreateAccount
            onCreateAccount={register}
            onBackToLogin={() => setAuthView('login')}
          />
        );
      case 'forgot-password':
        return (
          <ForgotPassword
            onForgotPassword={forgotPassword}
            onBackToLogin={() => setAuthView('login')}
          />
        );
      default:
        return (
          <Login
            onLogin={login}
            onShowCreateAccount={() => setAuthView('register')}
            onShowForgotPassword={() => setAuthView('forgot-password')}
          />
        );
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} />;
      case 'manage-ipo':
        return (
          <ManageIPO
            ipos={ipos}
            onAdd={addIPO}
            onUpdate={updateIPO}
            onDelete={deleteIPO}
          />
        );
      case 'ipo-subscription':
      case 'ipo-allotment':
      case 'settings':
      case 'api-manager':
      case 'accounts':
      case 'help':
        return (
          <div className="p-6 bg-gray-50 min-h-screen">
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {activeTab.split('-').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ')}
              </h2>
              <p className="text-gray-600">
                This section is under development. Please check back later.
              </p>
            </div>
          </div>
        );
      default:
        return <Dashboard stats={stats} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={(tab) => {
          setActiveTab(tab);
          setSidebarOpen(false);
        }}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          user={user} 
          onLogout={logout}
          onMenuClick={() => setSidebarOpen(true)}
        />
        
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;