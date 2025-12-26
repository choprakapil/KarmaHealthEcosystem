import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Heart, Sparkles } from 'lucide-react';

export const WelcomeScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col p-6">
      <div className="flex-1 flex flex-col items-center justify-center max-w-md w-full mx-auto space-y-8">
        {/* Illustration */}
        <div className="relative">
          <div className="bg-green-100 w-64 h-64 rounded-full flex items-center justify-center">
            <Heart className="w-32 h-32 text-green-500" />
          </div>
          <div className="absolute -top-4 -right-4 bg-white p-3 rounded-full shadow-lg">
            <Sparkles className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        {/* Content */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl text-gray-900">Welcome to Karma Health+</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Your personalized Ayurvedic care journey begins here. We'll customize your health routine based on your condition and lifestyle.
          </p>
        </div>

        {/* Features */}
        <div className="w-full bg-white rounded-2xl shadow-lg p-6 space-y-4">
          <div className="flex items-start space-x-3">
            <div className="bg-green-100 p-2 rounded-lg mt-1">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
            </div>
            <div>
              <h3 className="text-gray-900">Personalized Care</h3>
              <p className="text-sm text-gray-600">Tailored routines for your health condition</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="bg-green-100 p-2 rounded-lg mt-1">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
            </div>
            <div>
              <h3 className="text-gray-900">Daily Guidance</h3>
              <p className="text-sm text-gray-600">Step-by-step yoga, diet & lifestyle tips</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="bg-green-100 p-2 rounded-lg mt-1">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
            </div>
            <div>
              <h3 className="text-gray-900">Earn Rewards</h3>
              <p className="text-sm text-gray-600">Get points for activities and unlock consultations</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Button onClick={() => navigate('/disease-selection')} className="w-full bg-green-500 hover:bg-green-600">
          Get Started
        </Button>
      </div>
    </div>
  );
};
