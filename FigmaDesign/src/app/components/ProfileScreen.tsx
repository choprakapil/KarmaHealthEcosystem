import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Button } from './ui/button';
import {
  ArrowLeft,
  User,
  Award,
  Heart,
  LogOut,
  RefreshCw,
  Phone,
  TrendingUp,
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { toast } from 'sonner';

const DISEASES = [
  { id: 'knee-pain', name: 'Knee Pain' },
  { id: 'kidney', name: 'Kidney Issues' },
  { id: 'liver', name: 'Liver Problems' },
  { id: 'skin', name: 'Skin Disorders' },
  { id: 'diabetes', name: 'Diabetes' },
  { id: 'hypertension', name: 'Hypertension' },
  { id: 'digestive', name: 'Digestive Issues' },
  { id: 'stress', name: 'Stress & Anxiety' },
];

export const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { userData, logout, changeDisease } = useApp();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [showChangeDiseaseDialog, setShowChangeDiseaseDialog] = useState(false);
  const [selectedNewDisease, setSelectedNewDisease] = useState('');

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleChangeDisease = () => {
    if (selectedNewDisease) {
      const disease = DISEASES.find((d) => d.id === selectedNewDisease);
      if (disease) {
        changeDisease(disease.name);
        setShowChangeDiseaseDialog(false);
        toast.success(`Health condition changed to ${disease.name}`);
      }
    }
  };

  const completedTasks = userData.dailyTasks.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm p-6">
        <div className="max-w-md mx-auto flex items-center space-x-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl text-gray-900">Profile & Settings</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Profile Card */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-white/20 p-4 rounded-full">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl">Health Warrior</h2>
              <p className="text-white/80 flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>{userData.mobileNumber}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <p className="text-2xl">{userData.points}</p>
              <p className="text-sm text-white/80">Points</p>
            </div>
            <div className="text-center">
              <p className="text-2xl">{completedTasks}</p>
              <p className="text-sm text-white/80">Tasks Done</p>
            </div>
            <div className="text-center">
              <p className="text-2xl">{userData.completedConsultations}</p>
              <p className="text-sm text-white/80">Consults</p>
            </div>
          </div>
        </div>

        {/* Health Condition */}
        <div className="bg-white rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Heart className="w-5 h-5 text-red-500" />
              <div>
                <p className="text-sm text-gray-600">Health Condition</p>
                <p className="text-gray-900">
                  {userData.diseases && userData.diseases.length > 0 
                    ? userData.diseases.join(', ') 
                    : 'Not set'}
                </p>
              </div>
            </div>
            <Button
              onClick={() => setShowChangeDiseaseDialog(true)}
              variant="outline"
              size="sm"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Change
            </Button>
          </div>
        </div>

        {/* Lifestyle Info */}
        <div className="bg-white rounded-xl p-6 space-y-4">
          <h3 className="text-gray-900 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span>Lifestyle Settings</span>
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Wake Up Time</span>
              <span className="text-gray-900">{userData.wakeUpTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Sleep Time</span>
              <span className="text-gray-900">{userData.sleepTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Free Time Slots</span>
              <span className="text-gray-900">
                {userData.freeTimeSlots.length > 0 
                  ? userData.freeTimeSlots.map((slot) => `${slot.start}-${slot.end}`).join(', ')
                  : 'Not set'}
              </span>
            </div>
          </div>
        </div>

        {/* Points History */}
        <div className="bg-white rounded-xl p-6 space-y-4">
          <div className="flex items-center space-x-3">
            <Award className="w-5 h-5 text-yellow-500" />
            <h3 className="text-gray-900">Points Summary</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Earned</span>
              <span className="text-green-600">+{userData.points + (userData.completedConsultations * 100)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Spent on Consultations</span>
              <span className="text-red-600">-{userData.completedConsultations * 100}</span>
            </div>
            <div className="h-px bg-gray-200 my-2" />
            <div className="flex justify-between">
              <span className="text-gray-900">Current Balance</span>
              <span className="text-gray-900">{userData.points}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button
            onClick={() => setShowLogoutDialog(true)}
            variant="outline"
            className="w-full border-red-200 text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Logout Confirmation Dialog */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to logout?</AlertDialogTitle>
            <AlertDialogDescription>
              Your progress is saved and will be available when you log back in.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogout} className="bg-red-600 hover:bg-red-700">
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Change Disease Dialog */}
      <Dialog open={showChangeDiseaseDialog} onOpenChange={setShowChangeDiseaseDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Change Health Condition</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Your routine will be regenerated based on the new condition.
          </DialogDescription>
          <div className="space-y-4">
            <div className="space-y-2">
              {DISEASES.map((disease) => (
                <button
                  key={disease.id}
                  onClick={() => setSelectedNewDisease(disease.id)}
                  className={`w-full p-4 rounded-lg border-2 text-left transition ${
                    selectedNewDisease === disease.id
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <p className="text-gray-900">{disease.name}</p>
                </button>
              ))}
            </div>
            <div className="flex space-x-3">
              <Button
                onClick={() => setShowChangeDiseaseDialog(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleChangeDisease}
                disabled={!selectedNewDisease}
                className="flex-1 bg-green-500 hover:bg-green-600"
              >
                Confirm Change
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};