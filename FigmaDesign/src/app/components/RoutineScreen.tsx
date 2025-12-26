import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Button } from './ui/button';
import { ArrowLeft, Check, Award } from 'lucide-react';
import { toast } from 'sonner';

export const RoutineScreen: React.FC = () => {
  const navigate = useNavigate();
  const { userData, completeTask } = useApp();

  const handleCompleteTask = (taskId: string) => {
    const task = userData.dailyTasks.find((t) => t.id === taskId);
    if (task && !task.completed) {
      completeTask(taskId);
      toast.success(`🎉 +${task.points} points earned!`);
    }
  };

  const completedCount = userData.dailyTasks.filter((t) => t.completed).length;
  const totalCount = userData.dailyTasks.length;

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'yoga':
        return 'bg-blue-100 text-blue-700';
      case 'diet':
        return 'bg-green-100 text-green-700';
      case 'lifestyle':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm p-6">
        <div className="max-w-md mx-auto flex items-center space-x-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl text-gray-900">Today's Routine</h1>
            <p className="text-gray-600">
              {completedCount}/{totalCount} completed
            </p>
          </div>
          <div className="text-right">
            <Award className="w-8 h-8 text-yellow-500 mx-auto" />
            <p className="text-sm text-gray-600">{userData.points} pts</p>
          </div>
        </div>
      </div>

      {/* Tasks */}
      <div className="max-w-md mx-auto p-6 space-y-4">
        {userData.dailyTasks.map((task) => (
          <div
            key={task.id}
            className={`bg-white rounded-xl p-5 shadow-sm ${
              task.completed ? 'opacity-75' : ''
            }`}
          >
            <div className="flex items-start space-x-4">
              <button
                onClick={() => handleCompleteTask(task.id)}
                disabled={task.completed}
                className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
                  task.completed
                    ? 'bg-green-500 border-green-500'
                    : 'border-gray-300 hover:border-green-500'
                }`}
              >
                {task.completed && <Check className="w-4 h-4 text-white" />}
              </button>

              <div className="flex-1 space-y-2">
                <h3
                  className={`text-gray-900 ${
                    task.completed ? 'line-through text-gray-500' : ''
                  }`}
                >
                  {task.title}
                </h3>
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-xs px-2 py-1 rounded-full capitalize ${getTypeColor(
                      task.type
                    )}`}
                  >
                    {task.type}
                  </span>
                  {task.time && (
                    <span className="text-xs text-gray-500">🕐 {task.time}</span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="bg-green-50 px-3 py-1 rounded-full">
                  <span className="text-sm text-green-600">+{task.points}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {completedCount === totalCount && (
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-center space-y-3">
            <p className="text-3xl">🎉</p>
            <h3 className="text-white text-xl">Congratulations!</h3>
            <p className="text-white/90">You've completed all tasks for today</p>
            <Button
              onClick={() => navigate('/dashboard')}
              className="bg-white text-green-600 hover:bg-white/90"
            >
              Back to Dashboard
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
