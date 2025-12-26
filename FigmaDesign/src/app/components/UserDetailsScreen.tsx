import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { User, Mail } from 'lucide-react';
import { toast } from 'sonner';

export const UserDetailsScreen: React.FC = () => {
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const { updateUserDetails } = useApp();
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!userName.trim()) {
      toast.error('Please enter your name');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    updateUserDetails(userName, email);
    toast.success('Profile details saved!');
    navigate('/welcome');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col p-6">
      <div className="flex-1 flex flex-col items-center justify-center max-w-md w-full mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl text-gray-900">Complete Your Profile</h1>
          <p className="text-gray-600">Just a few more details to get started</p>
        </div>

        {/* Form */}
        <div className="w-full bg-white rounded-2xl shadow-lg p-8 space-y-6">
          <div className="space-y-4">
            {/* Name Input */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Enter your name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Button onClick={handleContinue} className="w-full bg-green-500 hover:bg-green-600">
              Continue
            </Button>
          </div>
        </div>

        <p className="text-sm text-gray-600 text-center">
          We'll use this information to personalize your experience
        </p>
      </div>
    </div>
  );
};
