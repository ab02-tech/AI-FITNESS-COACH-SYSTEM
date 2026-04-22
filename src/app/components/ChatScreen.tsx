import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Paperclip, Sparkles } from 'lucide-react';
import { WorkoutCard } from './WorkoutCard';
import { generateAIResponse, generateSuggestions } from '../utils/aiCoach';
import { useTheme } from '../contexts/ThemeContext';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  workoutData?: any;
}

export function ChatScreen() {
  const { isDarkMode } = useTheme();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hello! 👋 I'm your AI Fitness Coach. I'm here to help you achieve your fitness goals with personalized guidance, motivation, and support.\n\nWhether you need workout plans, nutrition advice, or just someone to keep you accountable - I've got your back! What would you like to work on today?",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([
    'Create workout plan',
    'Show meal plan',
    'Track progress',
    'Set new goal',
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    const currentMessage = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    try {
      // Console indicator for RAG + LLM status
      console.log('🤖 Generating response with RAG + Ollama LLM...');
      
      // Call generateAIResponse and await the result
      const aiResponse = await generateAIResponse(currentMessage);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse.content + (aiResponse.followUpQuestion ? `\n\n${aiResponse.followUpQuestion}` : ''),
        timestamp: new Date(),
        workoutData: aiResponse.workoutData,
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
      
      // Update suggestions based on context
      setSuggestions(generateSuggestions(currentMessage));
    } catch (error) {
      console.error('Error generating response:', error);
      setIsTyping(false);
      
      // Fallback error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: "I encountered an issue generating a response. Please try again.",
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  return (
    <div className={`h-full flex flex-col transition-colors ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] ${message.type === 'user' ? 'order-1' : 'order-2'}`}>
              {message.type === 'ai' && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-white" />
                  </div>
                  <span className={`text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>AI Coach</span>
                </div>
              )}

              <div className="space-y-3">
                {/* Message Bubble */}
                <div className={`relative ${
                  message.type === 'user'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                    : (isDarkMode ? 'bg-gray-700 border border-gray-600 text-gray-100' : 'bg-white border border-gray-200 text-gray-900')
                } rounded-2xl px-4 py-3 shadow-sm`}>
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                </div>

                {/* Workout Card */}
                {message.workoutData && (
                  <WorkoutCard data={message.workoutData} />
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="px-4 pb-2">
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`px-3 py-1.5 border rounded-full text-xs font-medium transition-all ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 hover:border-cyan-500 hover:text-cyan-400'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-cyan-500 hover:text-cyan-600'
              }`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className={`p-4 border-t transition-colors ${
        isDarkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'
      }`}>
        <div className={`flex items-center gap-2 border rounded-3xl p-2 transition-colors ${
          isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <button className={`p-2 rounded-xl transition-all group ${isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>
            <Paperclip className={`w-4 h-4 transition-colors ${
              isDarkMode ? 'text-gray-400 group-hover:text-cyan-400' : 'text-gray-500 group-hover:text-cyan-500'
            }`} />
          </button>
          
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask your AI coach..."
            className={`flex-1 bg-transparent outline-none text-sm px-1 ${
              isDarkMode ? 'text-gray-100 placeholder:text-gray-500' : 'text-gray-900 placeholder:text-gray-500'
            }`}
          />
          
          <button className={`p-2 rounded-xl transition-all group ${isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>
            <Mic className={`w-4 h-4 transition-colors ${
              isDarkMode ? 'text-gray-400 group-hover:text-purple-400' : 'text-gray-500 group-hover:text-purple-500'
            }`} />
          </button>
          
          <button
            onClick={handleSendMessage}
            className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl hover:shadow-md transition-all active:scale-95"
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}