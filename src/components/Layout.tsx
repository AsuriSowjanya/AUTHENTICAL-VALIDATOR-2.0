import React from 'react';
import { Shield, Home, FileText, Users, BarChart3, LogOut } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  userRole: string;
  onNavigate: (route: string) => void;
  currentRoute: string;
  userName?: string;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  userRole, 
  onNavigate, 
  currentRoute, 
  userName 
}) => {
  const getNavItems = () => {
    switch (userRole) {
      case 'student':
        return [
          { icon: Home, label: 'Wallet', route: 'wallet' },
          { icon: FileText, label: 'Certificates', route: 'certificates' },
        ];
      case 'employer':
        return [
          { icon: Home, label: 'Scanner', route: 'scanner' },
          { icon: FileText, label: 'History', route: 'history' },
        ];
      case 'university':
        return [
          { icon: Home, label: 'Dashboard', route: 'dashboard' },
          { icon: FileText, label: 'Issue Certificate', route: 'issue' },
          { icon: Users, label: 'Students', route: 'students' },
        ];
      case 'admin':
        return [
          { icon: Home, label: 'Dashboard', route: 'dashboard' },
          { icon: BarChart3, label: 'Analytics', route: 'analytics' },
          { icon: Users, label: 'Users', route: 'users' },
          { icon: Shield, label: 'Fraud Alerts', route: 'fraud' },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-lg font-bold text-gray-900">Authentical</h1>
              <p className="text-sm text-gray-500 capitalize">{userRole} Portal</p>
            </div>
          </div>
        </div>
        
        <nav className="mt-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.route;
            
            return (
              <button
                key={item.route}
                onClick={() => onNavigate(item.route)}
                className={`w-full flex items-center space-x-3 px-6 py-3 text-left hover:bg-gray-50 transition-colors ${
                  isActive ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          {userName && (
            <div className="p-3 bg-gray-100 rounded-lg mb-3">
              <p className="text-sm text-gray-600">Signed in as</p>
              <p className="font-medium text-gray-900">{userName}</p>
            </div>
          )}
          <button 
            onClick={() => onNavigate('login')}
            className="w-full flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
};