import React from 'react';
import { User, Target, Activity, TrendingUp, Bell, Palette, LogOut, Calendar, Flame, Award } from 'lucide-react';
import { Switch } from './ui/switch';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';

interface ProfileScreenProps {
  onLogout?: () => void;
}

export function ProfileScreen({ onLogout }: ProfileScreenProps) {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { user, logout } = useUser();
  const [notifications, setNotifications] = React.useState(true);

  const handleLogout = () => {
    logout();
    onLogout?.();
  };

  const stats = [
    { label: 'Workouts', value: '24', icon: Activity, color: 'from-cyan-400 to-blue-500' },
    { label: 'Streak', value: '7 days', icon: Flame, color: 'from-orange-400 to-red-500' },
    { label: 'Goals', value: '3/5', icon: Target, color: 'from-purple-400 to-pink-500' },
    { label: 'Achievements', value: '12', icon: Award, color: 'from-green-400 to-emerald-500' },
  ];

  return (
    <div className={`h-full overflow-y-auto p-4 transition-colors ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h2 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Profile & Settings</h2>

        {/* Profile Card */}
        <div className={`relative rounded-3xl p-5 mb-6 shadow-md border transition-colors ${
          isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
        }`}>
          <div className="relative z-10">
            {/* Avatar & Info */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="relative w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className={`text-lg font-bold mb-0.5 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                  {user?.name || 'User'}
                </h3>
                <p className={`text-xs mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {user?.email || 'email@example.com'}
                </p>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-cyan-500" />
                  <span className={`text-xs ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Member since {user?.memberSince || 'Jan 2026'}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, index) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={index}
                    className={`border rounded-2xl p-3 hover:brightness-95 transition-all ${
                      isDarkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-100'
                    }`}
                  >
                    <div className={`inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br ${stat.color} rounded-lg mb-2`}>
                      <StatIcon className="w-4 h-4 text-white" />
                    </div>
                    <div className={`text-xl font-bold mb-0.5 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>{stat.value}</div>
                    <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fitness Stats Dashboard */}
        <div className={`border rounded-3xl p-4 mb-6 transition-colors ${
          isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
        }`}>
          <h3 className={`text-base font-bold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
            <TrendingUp className="w-5 h-5 text-cyan-500" />
            Fitness Progress
          </h3>

          <div className="grid gap-4">
            {/* Current Weight */}
            <div className={`border rounded-2xl p-4 transition-colors ${
              isDarkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-100'
            }`}>
              <div className={`text-xs mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Current Weight</div>
              <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>70 kg</div>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="w-3 h-3" />
                <span>-2 kg this month</span>
              </div>
            </div>

            {/* Goal Weight */}
            <div className={`border rounded-2xl p-4 transition-colors ${
              isDarkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-100'
            }`}>
              <div className={`text-xs mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Goal Weight</div>
              <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>65 kg</div>
              <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>5 kg to go</div>
            </div>

            {/* BMI */}
            <div className={`border rounded-2xl p-4 transition-colors ${
              isDarkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-100'
            }`}>
              <div className={`text-xs mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>BMI</div>
              <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>23.5</div>
              <div className="text-xs text-cyan-600">Healthy range</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className={`flex justify-between text-xs mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              <span>Overall Progress</span>
              <span>40%</span>
            </div>
            <div className={`h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
              <div className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-full" style={{ width: '40%' }}></div>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className={`border rounded-3xl p-4 mb-6 transition-colors ${
          isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
        }`}>
          <h3 className={`text-base font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Settings</h3>

          <div className="space-y-3">
            {/* Notifications */}
            <div className={`flex items-center justify-between p-3 border rounded-2xl transition-colors ${
              isDarkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-100'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Bell className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className={`text-sm font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Notifications</div>
                  <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Receive reminders</div>
                </div>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>

            {/* Theme */}
            <div className={`flex items-center justify-between p-3 border rounded-2xl transition-colors ${
              isDarkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-100'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Palette className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className={`text-sm font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Dark Mode</div>
                  <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Toggle theme</div>
                </div>
              </div>
              <Switch checked={isDarkMode} onCheckedChange={toggleDarkMode} />
            </div>

            {/* Goals */}
            <button className={`w-full flex items-center justify-between p-3 border rounded-2xl transition-all text-left ${
              isDarkMode ? 'bg-gray-600 border-gray-500 hover:bg-gray-500' : 'bg-gray-50 border-gray-100 hover:bg-gray-100'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Target className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className={`text-sm font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Fitness Goals</div>
                  <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Update objectives</div>
                </div>
              </div>
              <svg className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <button className={`w-full flex items-center justify-center gap-2 p-4 border rounded-2xl transition-all ${
          isDarkMode ? 'bg-red-900/30 border-red-800 text-red-400 hover:bg-red-900/50' : 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
        }`} onClick={handleLogout}>
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-semibold">Logout</span>
        </button>
      </div>
    </div>
  );
}