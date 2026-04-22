import React from 'react';

interface IPhoneMockupProps {
  children: React.ReactNode;
}

export function IPhoneMockup({ children }: IPhoneMockupProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8">
      {/* iPhone Frame */}
      <div className="relative">
        {/* iPhone Body */}
        <div className="relative bg-gray-800 rounded-[60px] p-3 shadow-2xl">
          {/* Inner bezel */}
          <div className="bg-gray-900 rounded-[52px] p-2">
            {/* Screen */}
            <div className="relative bg-white rounded-[44px] overflow-hidden" style={{ width: '390px', height: '844px' }}>
              {/* Dynamic Island */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-50 w-32 h-9 bg-gray-900 rounded-b-3xl flex items-center justify-center">
                <div className="w-16 h-5 bg-black rounded-full flex items-center justify-center gap-2">
                  <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                </div>
              </div>
              
              {/* Screen Content */}
              <div className="w-full h-full">
                {children}
              </div>
            </div>
          </div>
          
          {/* Side buttons */}
          <div className="absolute -left-1 top-28 w-1 h-12 bg-gray-700 rounded-l"></div>
          <div className="absolute -left-1 top-44 w-1 h-16 bg-gray-700 rounded-l"></div>
          <div className="absolute -left-1 top-64 w-1 h-16 bg-gray-700 rounded-l"></div>
          <div className="absolute -right-1 top-48 w-1 h-20 bg-gray-700 rounded-r"></div>
        </div>

        {/* Device Info Label */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center">
          <div className="text-gray-700 text-sm font-semibold">iPhone 15 Pro</div>
          <div className="text-gray-500 text-xs">AI Fitness Coach Prototype</div>
        </div>
      </div>
    </div>
  );
}