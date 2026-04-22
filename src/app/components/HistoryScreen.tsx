import React, { useState } from 'react';
import { Search, Pin, MessageSquare, Calendar, TrendingUp } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface ChatHistory {
  id: string;
  title: string;
  preview: string;
  date: string;
  isPinned: boolean;
  category: 'workout' | 'nutrition' | 'progress';
}

export function HistoryScreen() {
  const { isDarkMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [chatHistories, setChatHistories] = useState<ChatHistory[]>([
    {
      id: '1',
      title: 'Full Body Workout Plan',
      preview: 'Created a comprehensive 5-day workout routine focusing on...',
      date: '2026-02-05',
      isPinned: true,
      category: 'workout',
    },
    {
      id: '2',
      title: 'Meal Planning Discussion',
      preview: 'Discussed macro nutrients and meal prep strategies for...',
      date: '2026-02-04',
      isPinned: true,
      category: 'nutrition',
    },
    {
      id: '3',
      title: 'Progress Review - Week 4',
      preview: 'Analyzed weekly progress, discussed achievements and...',
      date: '2026-02-03',
      isPinned: false,
      category: 'progress',
    },
    {
      id: '4',
      title: 'Cardio Training Tips',
      preview: 'Explored different cardio exercises and heart rate zones...',
      date: '2026-02-02',
      isPinned: false,
      category: 'workout',
    },
    {
      id: '5',
      title: 'Supplement Recommendations',
      preview: 'Discussed essential supplements based on fitness goals...',
      date: '2026-02-01',
      isPinned: false,
      category: 'nutrition',
    },
  ]);

  const togglePin = (id: string) => {
    setChatHistories(prev =>
      prev.map(chat =>
        chat.id === id ? { ...chat, isPinned: !chat.isPinned } : chat
      )
    );
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'workout': return 'from-cyan-500 to-blue-500';
      case 'nutrition': return 'from-green-500 to-emerald-500';
      case 'progress': return 'from-purple-500 to-pink-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'workout': return MessageSquare;
      case 'nutrition': return Calendar;
      case 'progress': return TrendingUp;
      default: return MessageSquare;
    }
  };

  const filteredChats = chatHistories.filter(chat =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pinnedChats = filteredChats.filter(chat => chat.isPinned);
  const regularChats = filteredChats.filter(chat => !chat.isPinned);

  return (
    <div className={`h-full overflow-y-auto p-4 transition-colors ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className={`text-xl font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Chat History</h2>
          <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Review your previous conversations</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <div className={`relative flex items-center border rounded-2xl px-4 py-3 transition-colors ${
            isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
          }`}>
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-500 ${
                isDarkMode ? 'text-gray-100' : 'text-gray-900'
              }`}
            />
          </div>
        </div>

        {/* Pinned Chats */}
        {pinnedChats.length > 0 && (
          <div className="mb-6">
            <h3 className={`text-sm font-bold mb-3 flex items-center gap-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
              <Pin className="w-4 h-4 text-cyan-500" />
              Pinned Chats
            </h3>
            <div className="space-y-2">
              {pinnedChats.map((chat) => {
                const CategoryIcon = getCategoryIcon(chat.category);
                return (
                  <div
                    key={chat.id}
                    className={`group relative border rounded-2xl p-4 hover:shadow-sm transition-all cursor-pointer ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 hover:border-cyan-500' 
                        : 'bg-white border-gray-200 hover:border-cyan-500'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Category Icon */}
                      <div className={`w-10 h-10 bg-gradient-to-br ${getCategoryColor(chat.category)} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <CategoryIcon className="w-5 h-5 text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className={`text-sm font-bold line-clamp-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>{chat.title}</h4>
                          <button
                            onClick={() => togglePin(chat.id)}
                            className={`p-1.5 rounded-lg transition-all flex-shrink-0 ${
                              isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100'
                            }`}
                          >
                            <Pin className={`w-3 h-3 ${chat.isPinned ? 'text-cyan-500 fill-cyan-500' : 'text-gray-400'}`} />
                          </button>
                        </div>
                        <p className={`text-xs mb-2 line-clamp-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{chat.preview}</p>
                        <div className={`flex items-center gap-2 text-[10px] ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          <span>{new Date(chat.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                          <span>•</span>
                          <span className="capitalize">{chat.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* All Chats */}
        <div>
          <h3 className={`text-sm font-bold mb-3 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>All Conversations</h3>
          <div className="space-y-2">
            {regularChats.map((chat) => {
              const CategoryIcon = getCategoryIcon(chat.category);
              return (
                <div
                  key={chat.id}
                  className={`group relative border rounded-2xl p-4 hover:shadow-sm transition-all cursor-pointer ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 hover:border-gray-500' 
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Category Icon */}
                    <div className={`w-10 h-10 bg-gradient-to-br ${getCategoryColor(chat.category)} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <CategoryIcon className="w-5 h-5 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className={`text-sm font-bold line-clamp-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>{chat.title}</h4>
                        <button
                          onClick={() => togglePin(chat.id)}
                          className={`p-1.5 rounded-lg transition-all opacity-0 group-hover:opacity-100 flex-shrink-0 ${
                            isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100'
                          }`}
                        >
                          <Pin className="w-3 h-3 text-gray-400 hover:text-cyan-500 transition-colors" />
                        </button>
                      </div>
                      <p className={`text-xs mb-2 line-clamp-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{chat.preview}</p>
                      <div className={`flex items-center gap-2 text-[10px] ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        <span>{new Date(chat.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        <span>•</span>
                        <span className="capitalize">{chat.category}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredChats.length === 0 && (
          <div className="text-center py-12">
            <div className={`inline-flex items-center justify-center w-16 h-16 border rounded-full mb-3 ${
              isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-200'
            }`}>
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className={`text-base font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>No chats found</h3>
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Try adjusting your search query</p>
          </div>
        )}
      </div>
    </div>
  );
}