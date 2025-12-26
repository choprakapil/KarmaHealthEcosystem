import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Leaf } from 'lucide-react';

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, hasCompletedOnboarding } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated && hasCompletedOnboarding) {
        navigate('/dashboard');
      } else if (isAuthenticated) {
        navigate('/welcome');
      } else {
        navigate('/login');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isAuthenticated, hasCompletedOnboarding, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-emerald-700 flex flex-col items-center justify-center p-6">
      <div className="flex flex-col items-center space-y-6 animate-fade-in">
        <div className="bg-white/20 backdrop-blur-sm p-8 rounded-full">
          <Leaf className="w-20 h-20 text-white" />
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-4xl text-white">Karma Health+</h1>
          <p className="text-white/90 text-lg">Your Personalized Ayurvedic Care Companion</p>
        </div>
      </div>
    </div>
  );
};
