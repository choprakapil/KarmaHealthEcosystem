import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Home, Calendar, Play, BookOpen, Stethoscope, User, Award, Check, ChefHat } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { userData } = useApp();

  const completedTasks = userData.dailyTasks.filter((t) => t.completed).length;
  const totalTasks = userData.dailyTasks.length;
  const progressPercentage = (completedTasks / totalTasks) * 100;

  const quickActions = [
    { icon: Calendar, label: 'Today\'s Routine', path: '/routine', color: 'bg-blue-500' },
    { icon: Play, label: 'Videos & Reels', path: '/videos', color: 'bg-red-500' },
    { icon: BookOpen, label: 'Knowledge', path: '/knowledge', color: 'bg-purple-500' },
    { icon: Stethoscope, label: 'Doctor Consult', path: '/consultation', color: 'bg-green-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 pb-16">
        <div className="max-w-md mx-auto space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80">Welcome back,</p>
              <h1 className="text-2xl">{userData.userName || 'Health Warrior'} 🌟</h1>
            </div>
            <button
              onClick={() => navigate('/profile')}
              className="bg-white/20 p-3 rounded-full hover:bg-white/30 transition"
            >
              <User className="w-6 h-6" />
            </button>
          </div>

          {/* Points */}
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Award className="w-8 h-8 text-yellow-300" />
              <div>
                <p className="text-sm text-white/80">Total Points</p>
                <p className="text-2xl">{userData.points}</p>
              </div>
            </div>
            <Button
              onClick={() => navigate('/consultation')}
              size="sm"
              className="bg-white text-green-600 hover:bg-white/90"
            >
              Redeem
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto -mt-12 px-6 space-y-6">
        {/* Today's Progress */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900">Today's Progress</h2>
            <span className="text-sm text-gray-600">
              {completedTasks}/{totalTasks} tasks
            </span>
          </div>
          <Progress value={progressPercentage} className="h-3" />
          <p className="text-sm text-gray-600">
            {completedTasks === totalTasks
              ? '🎉 Amazing! You completed all tasks today!'
              : `${totalTasks - completedTasks} tasks remaining`}
          </p>
        </Card>

        {/* Quick Actions */}
        <div>
          <h2 className="text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => navigate(action.path)}
                className="bg-white rounded-xl p-6 flex flex-col items-center space-y-3 hover:shadow-lg transition"
              >
                <div className={`${action.color} p-4 rounded-full`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm text-gray-900 text-center">{action.label}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Tasks Preview */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900">Upcoming Tasks</h2>
            <Button
              onClick={() => navigate('/routine')}
              variant="ghost"
              size="sm"
              className="text-green-600"
            >
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {userData.dailyTasks.slice(0, 3).map((task) => (
              <div
                key={task.id}
                className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'
                  }`}
                >
                  {task.completed && <Check className="w-3 h-3 text-white" />}
                </div>
                <div className="flex-1">
                  <p className={`text-sm ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                    {task.title}
                  </p>
                  {task.time && (
                    <p className="text-xs text-gray-500">{task.time}</p>
                  )}
                </div>
                <span className="text-xs text-green-600">+{task.points}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Ayurvedic Recipes Section */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-orange-600" />
              <h2 className="text-gray-900">Ayurvedic Homely Recipes</h2>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-4 hover:shadow-md transition cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="text-3xl">🍲</div>
                <div className="flex-1">
                  <h3 className="text-gray-900">Ayurvedic Golden Milk (Haldi Doodh)</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Traditional turmeric milk for immunity and better sleep
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="bg-white px-2 py-1 rounded-full">
                      <p className="text-xs text-gray-700">👨‍⚕️ Dr. Rajesh Kumar</p>
                    </div>
                    <div className="bg-white px-2 py-1 rounded-full">
                      <p className="text-xs text-green-700">⏱️ 10 mins</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 hover:shadow-md transition cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="text-3xl">🥘</div>
                <div className="flex-1">
                  <h3 className="text-gray-900">Kitchari - Complete Detox Meal</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Balancing rice and lentil dish for digestive health
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="bg-white px-2 py-1 rounded-full">
                      <p className="text-xs text-gray-700">👩‍⚕️ Dr. Priya Sharma</p>
                    </div>
                    <div className="bg-white px-2 py-1 rounded-full">
                      <p className="text-xs text-green-700">⏱️ 30 mins</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-xl p-4 hover:shadow-md transition cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="text-3xl">🍵</div>
                <div className="flex-1">
                  <h3 className="text-gray-900">Triphala Tea - Digestive Tonic</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Three-fruit herbal tea for gut cleansing
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="bg-white px-2 py-1 rounded-full">
                      <p className="text-xs text-gray-700">👨‍⚕️ Dr. Amit Verma</p>
                    </div>
                    <div className="bg-white px-2 py-1 rounded-full">
                      <p className="text-xs text-green-700">⏱️ 5 mins</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Health Tip */}
        <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">💡</span>
            <div>
              <h3 className="text-gray-900 mb-1">Daily Tip</h3>
              <p className="text-sm text-gray-700">
                Consistency is key in Ayurvedic healing. Small daily actions create lasting health transformations.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-around p-4">
          <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center space-y-1">
            <Home className="w-6 h-6 text-green-500" />
            <span className="text-xs text-green-500">Home</span>
          </button>
          <button onClick={() => navigate('/routine')} className="flex flex-col items-center space-y-1">
            <Calendar className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Routine</span>
          </button>
          <button onClick={() => navigate('/videos')} className="flex flex-col items-center space-y-1">
            <Play className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Videos</span>
          </button>
          <button onClick={() => navigate('/knowledge')} className="flex flex-col items-center space-y-1">
            <BookOpen className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Knowledge</span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex flex-col items-center space-y-1">
            <User className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};