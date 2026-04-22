import React from 'react';
import { TrendingUp, TrendingDown, Activity, Flame, Target, Calendar } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export function ProgressScreen() {
  const { isDarkMode } = useTheme();
  const weeklyData = [
    { day: 'Mon', workouts: 1, calories: 450 },
    { day: 'Tue', workouts: 1, calories: 520 },
    { day: 'Wed', workouts: 0, calories: 0 },
    { day: 'Thu', workouts: 2, calories: 680 },
    { day: 'Fri', workouts: 1, calories: 490 },
    { day: 'Sat', workouts: 1, calories: 550 },
    { day: 'Sun', workouts: 0, calories: 0 },
  ];

  const maxCalories = Math.max(...weeklyData.map(d => d.calories));

  return (
    <div className={`h-full overflow-y-auto p-4 transition-colors ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className={`text-xl font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Progress Tracking</h2>
          <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Monitor your fitness journey</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className={`border rounded-2xl p-4 transition-colors ${
            isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>This Week</span>
            </div>
            <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>6</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="w-3 h-3" />
              <span>+2 from last</span>
            </div>
          </div>

          <div className={`border rounded-2xl p-4 transition-colors ${
            isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Flame className="w-4 h-4 text-white" />
              </div>
              <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Calories</span>
            </div>
            <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>2,690</div>
            <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total burned</div>
          </div>

          <div className={`border rounded-2xl p-4 transition-colors ${
            isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
              <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Goal</span>
            </div>
            <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>75%</div>
            <div className="text-xs text-cyan-600">On track</div>
          </div>

          <div className={`border rounded-2xl p-4 transition-colors ${
            isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Streak</span>
            </div>
            <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>7</div>
            <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>days</div>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className={`border rounded-3xl p-4 mb-6 transition-colors ${
          isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
        }`}>
          <h3 className={`text-base font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Weekly Activity</h3>
          
          <div className="flex items-end justify-between gap-2 h-48 mb-3">
            {weeklyData.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                {/* Bar */}
                <div className="relative w-full flex-1 flex items-end">
                  <div
                    className="w-full bg-gradient-to-t from-cyan-500 via-blue-500 to-purple-600 rounded-t-lg relative overflow-hidden group hover:shadow-md transition-all"
                    style={{ height: `${(day.calories / maxCalories) * 100}%` || '4%' }}
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <div className="bg-gray-900 border border-gray-700 rounded-lg px-2 py-1.5 whitespace-nowrap shadow-lg">
                        <div className="text-white text-xs font-bold">{day.calories} cal</div>
                        <div className="text-cyan-400 text-[10px]">{day.workouts} workout{day.workouts !== 1 ? 's' : ''}</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Day label */}
                <span className={`text-xs font-semibold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{day.day}</span>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full"></div>
              <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Calories Burned</span>
            </div>
          </div>
        </div>

        {/* Body Measurements */}
        <div className={`border rounded-3xl p-4 mb-6 transition-colors ${
          isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
        }`}>
          <h3 className={`text-base font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Body Measurements</h3>
          
          <div className="grid gap-4">
            {/* Weight Progress */}
            <div className={`border rounded-2xl p-4 transition-colors ${
              isDarkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-100'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Weight</span>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <TrendingDown className="w-3 h-3" />
                  <span>-2 kg</span>
                </div>
              </div>
              <div className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>70 kg</div>
              <div className={`h-1.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <div className={`mt-2 text-[10px] ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Goal: 65 kg</div>
            </div>

            {/* Body Fat */}
            <div className={`border rounded-2xl p-4 transition-colors ${
              isDarkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-100'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Body Fat</span>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <TrendingDown className="w-3 h-3" />
                  <span>-3%</span>
                </div>
              </div>
              <div className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>18%</div>
              <div className={`h-1.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <div className={`mt-2 text-[10px] ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Goal: 15%</div>
            </div>

            {/* Muscle Mass */}
            <div className={`border rounded-2xl p-4 transition-colors ${
              isDarkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-100'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Muscle Mass</span>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <TrendingUp className="w-3 h-3" />
                  <span>+1 kg</span>
                </div>
              </div>
              <div className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>42 kg</div>
              <div className={`h-1.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: '70%' }}></div>
              </div>
              <div className={`mt-2 text-[10px] ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Goal: 45 kg</div>
            </div>
          </div>
        </div>

        {/* Recent Achievements */}
        <div className={`border rounded-3xl p-4 transition-colors ${
          isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
        }`}>
          <h3 className={`text-base font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Recent Achievements</h3>
          
          <div className="grid gap-3">
            <div className={`flex items-center gap-3 border rounded-2xl p-3 ${
              isDarkMode 
                ? 'bg-cyan-900/20 border-cyan-800' 
                : 'bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200'
            }`}>
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">🔥</span>
              </div>
              <div>
                <div className={`text-sm font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>7 Day Streak</div>
                <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Achieved today</div>
              </div>
            </div>

            <div className={`flex items-center gap-3 border rounded-2xl p-3 ${
              isDarkMode 
                ? 'bg-purple-900/20 border-purple-800' 
                : 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200'
            }`}>
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">💪</span>
              </div>
              <div>
                <div className={`text-sm font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Strength Goal</div>
                <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Completed 25 workouts</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}