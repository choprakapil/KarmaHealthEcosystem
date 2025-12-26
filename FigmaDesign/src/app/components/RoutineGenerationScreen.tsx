import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Button } from './ui/button';
import { Loader2, Check, Clock } from 'lucide-react';

export const RoutineGenerationScreen: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { completeOnboarding, userData } = useApp();
  const { diseases, lifestyle } = location.state || {};

  const [isGenerating, setIsGenerating] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate routine generation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  const handleConfirm = () => {
    completeOnboarding(diseases, lifestyle);
    navigate('/dashboard');
  };

  const routinePreview = [
    { time: '06:30', activity: 'Morning Yoga - Sun Salutation', type: 'yoga' },
    { time: '07:00', activity: 'Drink warm water with lemon', type: 'diet' },
    { time: '07:30', activity: 'Meditation - 10 minutes', type: 'lifestyle' },
    { time: '08:00', activity: 'Healthy breakfast', type: 'diet' },
    { time: '18:00', activity: 'Evening walk - 20 minutes', type: 'lifestyle' },
    { time: '19:30', activity: 'Light dinner before 8 PM', type: 'diet' },
    { time: '21:00', activity: 'Night stretching routine', type: 'yoga' },
  ];

  const userName = userData.userName || 'Friend';
  const wakeUpTime = lifestyle?.wakeUpTime || '06:00';
  const sleepTime = lifestyle?.sleepTime || '22:00';

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full space-y-8">
          {isGenerating ? (
            /* Generating State */
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <Loader2 className="w-16 h-16 text-green-500 animate-spin" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl text-gray-900">Creating Your Personalized Routine</h2>
                <p className="text-gray-600">Based on {diseases} and your lifestyle...</p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-gray-600">{progress}% Complete</p>
            </div>
          ) : (
            /* Preview State */
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="flex justify-center">
                  <div className="bg-green-100 p-4 rounded-full">
                    <Check className="w-12 h-12 text-green-500" />
                  </div>
                </div>
                <h2 className="text-2xl text-gray-900">Your Routine is Ready!</h2>
                <p className="text-gray-600">Here's your personalized Dinacharya, {userName}</p>
              </div>

              {/* Personalized Summary */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5 space-y-2">
                <p className="text-gray-900">
                  🌅 <strong>{userName}</strong> will wake up at <strong>{wakeUpTime}</strong>
                </p>
                <p className="text-gray-900">
                  🌙 <strong>{userName}</strong> will sleep at <strong>{sleepTime}</strong>
                </p>
                {lifestyle?.freeTimeSlots && lifestyle.freeTimeSlots.length > 0 && (
                  <p className="text-gray-900">
                    ⏰ You have <strong>{lifestyle.freeTimeSlots.length}</strong> free time slot{lifestyle.freeTimeSlots.length > 1 ? 's' : ''} scheduled for activities
                  </p>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 max-h-96 overflow-auto space-y-3">
                {routinePreview.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 pb-3 border-b last:border-b-0">
                    <div className="flex items-center space-x-2 text-gray-600 min-w-[60px]">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{item.time}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900">{item.activity}</p>
                      <p className="text-xs text-gray-500 capitalize mt-1">{item.type}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
                <p className="text-sm text-gray-900">✨ Complete tasks daily to earn points</p>
                <p className="text-sm text-gray-900">🎁 Redeem points for free doctor consultations</p>
              </div>

              <Button onClick={handleConfirm} className="w-full bg-green-500 hover:bg-green-600">
                Start My Journey
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};