import React, { useState } from 'react';
import { X, Smartphone, Palette, Zap, Lock, Heart, TrendingUp, MessageSquare, Calendar, User, Moon, Sun } from 'lucide-react';
import { LoginScreen } from './LoginScreen';
import { OnboardingScreen } from './OnboardingScreen';
import { ChatScreen } from './ChatScreen';
import { HistoryScreen } from './HistoryScreen';
import { ProgressScreen } from './ProgressScreen';
import { ProfileScreen } from './ProfileScreen';
import { Navigation } from './Navigation';
import { ThemeProvider, useTheme } from '../contexts/ThemeContext';

// iPhone Mockup for portfolio
function PortfolioMockup({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        {/* iPhone Frame */}
        <div className="relative w-[280px] h-[570px] bg-gray-900 rounded-[45px] p-3 shadow-2xl">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-3xl z-20"></div>
          
          {/* Screen */}
          <div className="relative w-full h-full bg-white rounded-[35px] overflow-hidden">
            {children}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold text-gray-700">{title}</p>
    </div>
  );
}

// Mock screens for portfolio
function MockChatScreen() {
  const { isDarkMode } = useTheme();
  return (
    <div className={`h-full flex flex-col transition-colors ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <header className={`border-b px-4 py-3 pt-12 ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <div className={`w-4 h-4 rounded-full ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}></div>
            </div>
            <div>
              <h1 className="text-xs font-bold bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI Fitness Coach
              </h1>
            </div>
          </div>
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${isDarkMode ? 'bg-green-900/30 border border-green-700' : 'bg-green-50 border border-green-200'}`}>
            <div className="w-1 h-1 bg-green-500 rounded-full"></div>
            <span className={`text-[9px] font-medium ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Online</span>
          </div>
        </div>
      </header>

      {/* Chat */}
      <div className={`flex-1 p-3 space-y-3 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
        <div className={`max-w-[85%] rounded-2xl px-3 py-2 ${isDarkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-200'}`}>
          <p className={`text-xs ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Hello! 👋 I'm your AI Fitness Coach...</p>
        </div>
        <div className="flex justify-end">
          <div className="max-w-[85%] bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl px-3 py-2">
            <p className="text-xs text-white">Create workout plan</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`border-t pb-2 ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="flex justify-around items-center h-12 px-2">
          {[
            { icon: MessageSquare, label: 'Chat', active: true },
            { icon: Calendar, label: 'History', active: false },
            { icon: TrendingUp, label: 'Progress', active: false },
            { icon: User, label: 'Profile', active: false },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <div className={`flex items-center justify-center w-7 h-7 rounded-lg ${
                  item.active ? 'bg-gradient-to-r from-cyan-500 to-blue-500' : (isDarkMode ? 'bg-gray-700' : 'bg-gray-100')
                }`}>
                  <Icon className={`w-3 h-3 ${item.active ? 'text-white' : (isDarkMode ? 'text-gray-300' : 'text-gray-600')}`} />
                </div>
                <span className={`text-[8px] font-semibold ${item.active ? 'text-cyan-600' : (isDarkMode ? 'text-gray-400' : 'text-gray-500')}`}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function MockProgressScreen() {
  const { isDarkMode } = useTheme();
  return (
    <div className={`h-full overflow-y-auto transition-colors ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <header className={`border-b px-4 py-3 pt-12 ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
        <h1 className={`text-xs font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Progress Tracking</h1>
      </header>

      {/* Content */}
      <div className={`p-3 space-y-3 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Workouts', value: '24', gradient: 'from-cyan-500 to-blue-500' },
            { label: 'Calories', value: '2,690', gradient: 'from-orange-500 to-red-500' },
          ].map((stat, i) => (
            <div key={i} className={`border rounded-2xl p-3 ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'}`}>
              <div className={`w-6 h-6 bg-gradient-to-br ${stat.gradient} rounded-lg mb-2`}></div>
              <div className={`text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>{stat.value}</div>
              <div className={`text-[9px] ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className={`border rounded-2xl p-3 ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'}`}>
          <h3 className={`text-xs font-bold mb-3 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Weekly Activity</h3>
          <div className="flex items-end justify-between gap-1 h-24">
            {[30, 50, 20, 70, 45, 60, 25].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-gradient-to-t from-cyan-500 to-purple-600 rounded-t" style={{ height: `${height}%` }}></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`border-t pb-2 absolute bottom-0 w-full ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="flex justify-around items-center h-12 px-2">
          {[
            { icon: MessageSquare, label: 'Chat', active: false },
            { icon: Calendar, label: 'History', active: false },
            { icon: TrendingUp, label: 'Progress', active: true },
            { icon: User, label: 'Profile', active: false },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <div className={`flex items-center justify-center w-7 h-7 rounded-lg ${
                  item.active ? 'bg-gradient-to-r from-cyan-500 to-blue-500' : (isDarkMode ? 'bg-gray-700' : 'bg-gray-100')
                }`}>
                  <Icon className={`w-3 h-3 ${item.active ? 'text-white' : (isDarkMode ? 'text-gray-300' : 'text-gray-600')}`} />
                </div>
                <span className={`text-[8px] font-semibold ${item.active ? 'text-cyan-600' : (isDarkMode ? 'text-gray-400' : 'text-gray-500')}`}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function PortfolioPages() {
  const [currentPage, setCurrentPage] = useState<'hero' | 'screens' | 'features' | 'design'>('hero');
  const [showLightMode, setShowLightMode] = useState(true);

  if (currentPage === 'hero') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-16">
            <div>
              <h1 className="text-4xl font-bold mb-2">AI Fitness Coach</h1>
              <p className="text-cyan-300">Mobile App UI/UX Design • 2026</p>
            </div>
            <button
              onClick={() => setCurrentPage('screens')}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              View Project
            </button>
          </div>

          {/* Hero Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-sm mb-6">
                <Smartphone className="w-4 h-4" />
                <span>Mobile Application</span>
              </div>
              
              <h2 className="text-5xl font-bold mb-6 leading-tight">
                Your Personal
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  AI Fitness Coach
                </span>
              </h2>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                A futuristic fitness coaching app with AI-powered guidance, personalized workout plans, 
                nutrition tracking, and progress monitoring. Features clean minimal design with vibrant 
                gradient accents and full dark mode support.
              </p>

              {/* Key Features */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Zap, text: 'AI-Powered Coaching' },
                  { icon: Heart, text: 'Personalized Plans' },
                  { icon: TrendingUp, text: 'Progress Tracking' },
                  { icon: Moon, text: 'Dark Mode' },
                ].map((feature, i) => {
                  const Icon = feature.icon;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-sm font-medium">{feature.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-6 border-t border-white/10">
                <div>
                  <div className="text-3xl font-bold text-cyan-400">8</div>
                  <div className="text-sm text-gray-400">Screens</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400">2</div>
                  <div className="text-sm text-gray-400">Themes</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400">100%</div>
                  <div className="text-sm text-gray-400">Responsive</div>
                </div>
              </div>
            </div>

            {/* Hero Mockup */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full blur-3xl opacity-20"></div>
              <div className="relative flex justify-center">
                <ThemeProvider>
                  <PortfolioMockup title="">
                    <MockChatScreen />
                  </PortfolioMockup>
                </ThemeProvider>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-16">
            {['hero', 'screens', 'features', 'design'].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page as any)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentPage === page ? 'w-8 bg-cyan-500' : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'screens') {
    return (
      <div className="min-h-screen bg-gray-50 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <button
              onClick={() => setCurrentPage('hero')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 group"
            >
              <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Overview
            </button>
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Screen Showcase</h1>
                <p className="text-gray-600">Complete user flow from onboarding to daily use</p>
              </div>
              
              {/* Theme Toggle */}
              <button
                onClick={() => setShowLightMode(!showLightMode)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-all"
              >
                {showLightMode ? (
                  <>
                    <Sun className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-medium">Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium">Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Screens Grid */}
          <ThemeProvider>
            <div className="grid md:grid-cols-3 gap-12">
              <PortfolioMockup title="Login & Authentication">
                <LoginScreen onLogin={() => {}} />
              </PortfolioMockup>

              <PortfolioMockup title="User Onboarding">
                <OnboardingScreen onComplete={() => {}} />
              </PortfolioMockup>

              <PortfolioMockup title="AI Chat Interface">
                <MockChatScreen />
              </PortfolioMockup>

              <PortfolioMockup title="Chat History">
                <div className="h-full">
                  <header className="bg-white border-b border-gray-200 px-4 py-3 pt-12">
                    <h1 className="text-xs font-bold text-gray-900">Chat History</h1>
                  </header>
                  <div className="p-3 bg-gray-50 space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="bg-white border border-gray-200 rounded-2xl p-3">
                        <div className="flex items-start gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg"></div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-gray-900 mb-1">Workout Plan</div>
                            <div className="text-[9px] text-gray-600">Created workout routine...</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </PortfolioMockup>

              <PortfolioMockup title="Progress Analytics">
                <MockProgressScreen />
              </PortfolioMockup>

              <PortfolioMockup title="User Profile">
                <div className="h-full overflow-hidden">
                  <header className="bg-white border-b border-gray-200 px-4 py-3 pt-12">
                    <h1 className="text-xs font-bold text-gray-900">Profile</h1>
                  </header>
                  <div className="p-3 bg-gray-50 space-y-3">
                    <div className="bg-white border border-gray-200 rounded-2xl p-3">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full"></div>
                        <div>
                          <div className="text-xs font-bold text-gray-900">Alex Thompson</div>
                          <div className="text-[9px] text-gray-600">alex@email.com</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {['24 Workouts', '7 Day Streak'].map((stat, i) => (
                          <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-2">
                            <div className="text-sm font-bold text-gray-900">{stat.split(' ')[0]}</div>
                            <div className="text-[8px] text-gray-600">{stat.split(' ').slice(1).join(' ')}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </PortfolioMockup>
            </div>
          </ThemeProvider>

          {/* Navigation */}
          <div className="flex justify-center gap-2 mt-16">
            {['hero', 'screens', 'features', 'design'].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page as any)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentPage === page ? 'w-8 bg-cyan-500' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'features') {
    return (
      <div className="min-h-screen bg-white p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <button
              onClick={() => setCurrentPage('hero')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 group"
            >
              <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Overview
            </button>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Key Features</h1>
            <p className="text-gray-600">Comprehensive fitness coaching experience</p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: MessageSquare,
                title: 'AI-Powered Chat',
                description: 'Intelligent conversational interface that provides personalized fitness advice, workout plans, and nutrition guidance in real-time.',
                gradient: 'from-cyan-500 to-blue-500',
                features: ['Natural language processing', 'Context-aware responses', 'Instant plan generation', 'Multi-goal support']
              },
              {
                icon: TrendingUp,
                title: 'Progress Tracking',
                description: 'Comprehensive analytics dashboard to monitor workouts, calories burned, body measurements, and achievement milestones.',
                gradient: 'from-blue-500 to-purple-500',
                features: ['Weekly activity charts', 'Body measurement tracking', 'Achievement system', 'Goal progress indicators']
              },
              {
                icon: Calendar,
                title: 'Chat History',
                description: 'Organized conversation history with search functionality, categorization, and the ability to pin important discussions.',
                gradient: 'from-purple-500 to-pink-500',
                features: ['Searchable conversations', 'Pin favorites', 'Category filtering', 'Date organization']
              },
              {
                icon: User,
                title: 'User Profile',
                description: 'Personalized profile with fitness stats, settings management, theme customization, and progress dashboard.',
                gradient: 'from-pink-500 to-red-500',
                features: ['Fitness statistics', 'Dark mode toggle', 'Notification settings', 'Goal management']
              },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="group bg-gray-50 border border-gray-200 rounded-3xl p-8 hover:shadow-xl transition-all">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                  
                  <ul className="space-y-2">
                    {feature.features.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Technical Features */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-8">Technical Highlights</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'React + TypeScript',
                  description: 'Built with modern React hooks and TypeScript for type safety and maintainability.'
                },
                {
                  title: 'Responsive Design',
                  description: 'Optimized for mobile devices with smooth animations and touch interactions.'
                },
                {
                  title: 'Theme System',
                  description: 'Complete dark mode with persistent preferences using Context API and localStorage.'
                },
              ].map((tech, i) => (
                <div key={i}>
                  <h3 className="text-xl font-bold mb-3 text-cyan-400">{tech.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{tech.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-2 mt-16">
            {['hero', 'screens', 'features', 'design'].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page as any)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentPage === page ? 'w-8 bg-cyan-500' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Design System Page
  return (
    <div className="min-h-screen bg-gray-50 p-8 overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <button
            onClick={() => setCurrentPage('hero')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 group"
          >
            <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Overview
          </button>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Design System</h1>
          <p className="text-gray-600">Visual language and component library</p>
        </div>

        {/* Color Palette */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Color Palette</h2>
          
          {/* Primary Gradients */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">Primary Gradients</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { name: 'Cyan to Blue', gradient: 'from-cyan-500 to-blue-500', usage: 'Primary actions, active states' },
                { name: 'Blue to Purple', gradient: 'from-blue-500 to-purple-600', usage: 'Branding, headers' },
                { name: 'Purple to Pink', gradient: 'from-purple-500 to-pink-500', usage: 'Accents, highlights' },
              ].map((color, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                  <div className={`h-32 bg-gradient-to-r ${color.gradient}`}></div>
                  <div className="p-4">
                    <h4 className="font-bold text-gray-900 mb-1">{color.name}</h4>
                    <p className="text-xs text-gray-600">{color.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Neutral Colors */}
          <div>
            <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">Neutral Palette</h3>
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="flex gap-2">
                {[
                  { name: 'White', bg: 'bg-white border border-gray-300' },
                  { name: 'Gray 50', bg: 'bg-gray-50' },
                  { name: 'Gray 100', bg: 'bg-gray-100' },
                  { name: 'Gray 200', bg: 'bg-gray-200' },
                  { name: 'Gray 600', bg: 'bg-gray-600' },
                  { name: 'Gray 700', bg: 'bg-gray-700' },
                  { name: 'Gray 800', bg: 'bg-gray-800' },
                  { name: 'Gray 900', bg: 'bg-gray-900' },
                ].map((color, i) => (
                  <div key={i} className="flex-1">
                    <div className={`h-20 rounded-lg ${color.bg}`}></div>
                    <p className="text-xs text-gray-600 mt-2 text-center">{color.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Typography</h2>
          <div className="bg-white border border-gray-200 rounded-2xl p-8 space-y-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">Heading Large</p>
              <h1 className="text-4xl font-bold text-gray-900">AI Fitness Coach</h1>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Heading Medium</p>
              <h2 className="text-2xl font-bold text-gray-900">Progress Tracking</h2>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Body Text</p>
              <p className="text-base text-gray-700">Your personal AI fitness coach providing personalized guidance and support.</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Small Text</p>
              <p className="text-sm text-gray-600">Member since Jan 2026</p>
            </div>
          </div>
        </div>

        {/* Components */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Components</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Cards */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Card Styles</h3>
              <div className="space-y-3">
                <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                  <p className="text-sm font-semibold text-gray-900">Standard Card</p>
                  <p className="text-xs text-gray-600 mt-1">Clean white cards with subtle borders</p>
                </div>
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-4 text-white">
                  <p className="text-sm font-semibold">Gradient Card</p>
                  <p className="text-xs opacity-90 mt-1">Used for active states and highlights</p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Buttons</h3>
              <div className="space-y-3">
                <button className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold">
                  Primary Button
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-xl font-semibold border border-gray-200">
                  Secondary Button
                </button>
                <button className="w-full px-4 py-3 bg-white text-gray-700 rounded-xl font-semibold border border-gray-200">
                  Outline Button
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Design Principles */}
        <div className="bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-3xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-8">Design Principles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Palette,
                title: 'Minimal & Clean',
                description: 'Focus on content with clean white cards and crisp borders while maintaining vibrant accent colors.'
              },
              {
                icon: Zap,
                title: 'Smooth Interactions',
                description: 'Thoughtful animations and transitions create a polished, responsive user experience.'
              },
              {
                icon: Lock,
                title: 'Accessibility First',
                description: 'High contrast ratios, readable typography, and full dark mode support for all users.'
              },
            ].map((principle, i) => {
              const Icon = principle.icon;
              return (
                <div key={i}>
                  <Icon className="w-8 h-8 mb-4 opacity-90" />
                  <h3 className="text-xl font-bold mb-3">{principle.title}</h3>
                  <p className="text-white/80 leading-relaxed">{principle.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-2 mt-16">
          {['hero', 'screens', 'features', 'design'].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page as any)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentPage === page ? 'w-8 bg-cyan-500' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
