import React, { useState } from 'react';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { StudentWallet } from './components/StudentWallet';
import { EmployerPortal } from './components/EmployerPortal';
import { UniversityPortal } from './components/UniversityPortal';
import { AdminDashboard } from './components/AdminDashboard';
import { User } from './types';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRoute, setCurrentRoute] = useState<string>('dashboard');

  const handleLogin = (role: string, userData: User) => {
    setCurrentUser(userData);
    // Set default route based on role
    switch (role) {
      case 'student':
        setCurrentRoute('wallet');
        break;
      case 'employer':
        setCurrentRoute('scanner');
        break;
      case 'university':
        setCurrentRoute('dashboard');
        break;
      case 'admin':
        setCurrentRoute('dashboard');
        break;
      default:
        setCurrentRoute('dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentRoute('login');
  };

  const handleNavigate = (route: string) => {
    if (route === 'login') {
      handleLogout();
      return;
    }
    setCurrentRoute(route);
  };

  const renderContent = () => {
    if (!currentUser) return null;

    switch (currentUser.role) {
      case 'student':
        return (
          <StudentWallet 
            userId={currentUser.id} 
            currentRoute={currentRoute}
          />
        );
      case 'employer':
        return (
          <EmployerPortal 
            userId={currentUser.id} 
            currentRoute={currentRoute}
          />
        );
      case 'university':
        return (
          <UniversityPortal 
            userId={currentUser.id} 
            currentRoute={currentRoute}
          />
        );
      case 'admin':
        return (
          <AdminDashboard 
            userId={currentUser.id} 
            currentRoute={currentRoute}
          />
        );
      default:
        return <div>Invalid user role</div>;
    }
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout 
      userRole={currentUser.role} 
      onNavigate={handleNavigate}
      currentRoute={currentRoute}
      userName={currentUser.name}
    >
      {renderContent()}
    </Layout>
  );
}

export default App;