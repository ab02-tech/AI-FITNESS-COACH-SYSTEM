import React from 'react';
import { MessageSquare, Calendar, TrendingUp, User } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface NavigationProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Navigation({ currentView, onNavigate }: NavigationProps) {
  const { isDarkMode } = useTheme();
  const navItems = [
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'history', label: 'History', icon: Calendar },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className={`border-t pb-2 transition-colors ${
      isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all ${
                isActive 
                  ? (isDarkMode ? 'text-gray-100' : 'text-gray-900')
                  : (isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700')
              }`}
            >
              {/* Icon container */}
              <div className={`relative z-10 flex items-center justify-center w-9 h-9 rounded-lg transition-all ${
                isActive 
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 shadow-md' 
                  : (isDarkMode ? 'bg-gray-700' : 'bg-gray-100')
              }`}>
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : (isDarkMode ? 'text-gray-300' : 'text-gray-600')}`} />
              </div>
              
              {/* Label */}
              <span className={`relative z-10 text-[10px] font-semibold ${
                isActive ? 'text-cyan-600' : ''
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}