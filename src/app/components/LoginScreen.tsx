import React, { useState } from 'react';
import { Mail, Lock, Chrome, Github, Apple } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useUser } from '../contexts/UserContext';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const { setUser } = useUser();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Extract name from email (before @)
    const name = email.split('@')[0]
      .replace(/[._-]/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    // Set user context
    setUser({
      name: name || 'User',
      email: email,
      memberSince: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
    });

    onLogin();
  };

  return (
    <div className="h-full relative overflow-hidden bg-white">
      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-6 py-8">
        <div className="w-full max-w-md">
          {/* Logo/Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 shadow-lg">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-1">
              AI Fitness Coach
            </h1>
            <p className="text-sm text-gray-600">Your personal holographic trainer</p>
          </div>

          {/* Login/Signup Form */}
          <div className="relative bg-white border border-gray-200 rounded-3xl p-6 shadow-lg">
            <div className="relative z-10">
              {/* Tab Switcher */}
              <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-2xl">
                <button
                  onClick={() => setIsSignUp(false)}
                  className={`flex-1 py-2.5 text-sm rounded-xl transition-all font-medium ${
                    !isSignUp
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-md'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setIsSignUp(true)}
                  className={`flex-1 py-2.5 text-sm rounded-xl transition-all font-medium ${
                    isSignUp
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-md'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Input */}
                <div className="relative">
                  <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 focus-within:border-cyan-500 focus-within:bg-white transition-all">
                    <Mail className="w-5 h-5 text-cyan-500 mr-3" />
                    <input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 bg-transparent outline-none text-gray-900 text-sm placeholder:text-gray-400"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="relative">
                  <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 focus-within:border-cyan-500 focus-within:bg-white transition-all">
                    <Lock className="w-5 h-5 text-cyan-500 mr-3" />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="flex-1 bg-transparent outline-none text-gray-900 text-sm placeholder:text-gray-400"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3.5 text-sm bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-2xl text-white font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-gray-200"></div>
                <span className="text-gray-500 text-xs">or continue with</span>
                <div className="flex-1 h-px bg-gray-200"></div>
              </div>

              {/* Social Login Buttons */}
              <div className="grid grid-cols-3 gap-2">
                <button className="flex items-center justify-center p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-white hover:border-cyan-500 transition-all group">
                  <Chrome className="w-4 h-4 text-gray-500 group-hover:text-cyan-500 transition-colors" />
                </button>
                <button className="flex items-center justify-center p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-white hover:border-cyan-500 transition-all group">
                  <Github className="w-4 h-4 text-gray-500 group-hover:text-cyan-500 transition-colors" />
                </button>
                <button className="flex items-center justify-center p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-white hover:border-cyan-500 transition-all group">
                  <Apple className="w-4 h-4 text-gray-500 group-hover:text-cyan-500 transition-colors" />
                </button>
              </div>

              {/* Footer Link */}
              {!isSignUp && (
                <div className="text-center mt-4">
                  <button className="text-cyan-600 hover:text-cyan-700 text-xs font-medium transition-colors">
                    Forgot password?
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}