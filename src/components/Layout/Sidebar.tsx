import React from 'react';
import { 
  BarChart3, 
  Briefcase, 
  CreditCard, 
  Share, 
  Settings, 
  Database, 
  Users, 
  HelpCircle 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'manage-ipo', label: 'Manage IPO', icon: Briefcase },
    { id: 'ipo-subscription', label: 'IPO Subscription', icon: CreditCard },
    { id: 'ipo-allotment', label: 'IPO Allotment', icon: Share },
  ];

  const otherItems = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'api-manager', label: 'API Manager', icon: Database },
    { id: 'accounts', label: 'Accounts', icon: Users },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white h-screen shadow-sm border-r border-gray-100
        transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <img src="/images/logo.jpg" alt="Company Logo" className="h-10 w-auto"/>
          </div>
          <div>
            <h1 className="font-semibold text-gray-800">Bluestock Fintech</h1>
          </div>
        </div>
      </div>

      <nav className="px-4">
        <div className="mb-2">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider px-3 mb-3">
            MENU
          </p>
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onTabChange(item.id)}
                    className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <IconComponent className="w-5 h-5 mr-3" />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-8">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider px-3 mb-3">
            OTHERS
          </p>
          <ul className="space-y-1">
            {otherItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onTabChange(item.id)}
                    className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <IconComponent className="w-5 h-5 mr-3" />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </div>
    </>
  );
};

export default Sidebar;