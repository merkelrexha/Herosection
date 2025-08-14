import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Star, Users, Zap } from 'lucide-react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height
    });
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 overflow-hidden">
      <div className="absolute inset-0">
        <div 
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-400/30 to-purple-600/30 blur-3xl animate-pulse"
          style={{
            left: `${20 + mousePosition.x * 10}%`,
            top: `${30 + mousePosition.y * 5}%`,
            transform: `translate(-50%, -50%)`,
          }}
        />
        <div 
          className="absolute w-80 h-80 rounded-full bg-gradient-to-r from-pink-400/20 to-orange-600/20 blur-3xl animate-pulse delay-1000"
          style={{
            right: `${15 + mousePosition.x * 8}%`,
            bottom: `${25 + mousePosition.y * 6}%`,
            transform: `translate(50%, 50%)`,
          }}
        />
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
      <div 
        className="relative z-10 container mx-auto px-6 py-20 min-h-screen flex items-center"
        onMouseMove={handleMouseMove}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm mb-6 hover:bg-white/15 transition-all duration-300">
                <Star className="w-4 h-4 mr-2 text-yellow-300" />
                <span>Rated #1 by 10,000+ users</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Build the
                <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                  Future
                </span>
                Today
              </h1>
              <p className="text-xl text-white/80 mb-8 leading-relaxed max-w-lg">
                Transform your ideas into reality with our cutting-edge platform. 
                Join thousands of innovators who are already building tomorrow.
              </p>
              <div className="flex items-center space-x-8 mb-8">
                <div className="flex items-center text-white/90">
                  <Users className="w-5 h-5 mr-2 text-blue-300" />
                  <span className="text-lg font-semibold">50K+ Users</span>
                </div>
                <div className="flex items-center text-white/90">
                  <Zap className="w-5 h-5 mr-2 text-yellow-300" />
                  <span className="text-lg font-semibold">Lightning Fast</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="group bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center">
                  <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                  Watch Demo
                </button>
              </div>
            </div>
            <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 shadow-2xl transform hover:scale-105 transition-all duration-300">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      </div>
                      <div className="text-white/60 text-sm">Dashboard</div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between text-white/80 text-sm">
                        <span>Project Progress</span>
                        <span>89%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full w-[89%] animate-pulse"></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="text-2xl font-bold text-white">2.4K</div>
                        <div className="text-white/60 text-sm">Active Users</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="text-2xl font-bold text-white">98%</div>
                        <div className="text-white/60 text-sm">Uptime</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="text-white/80 text-sm font-medium">Recent Activity</div>
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex items-center space-x-3 opacity-80">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <div className="text-white/70 text-sm">New user joined the platform</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  <Star className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" className="w-full h-16 text-white/5">
          <path d="M0,60 C300,100 600,20 900,60 L1200,80 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}