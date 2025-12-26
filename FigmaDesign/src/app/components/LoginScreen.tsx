import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Leaf, Phone, Lock } from 'lucide-react';
import { toast } from 'sonner';

export const LoginScreen: React.FC = () => {
  const [countryCode, setCountryCode] = useState('+91');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();

  const countryCodes = [
    { code: '+91', country: 'India', flag: '🇮🇳' },
    { code: '+1', country: 'USA', flag: '🇺🇸' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
    { code: '+971', country: 'UAE', flag: '🇦🇪' },
    { code: '+65', country: 'Singapore', flag: '🇸🇬' },
    { code: '+61', country: 'Australia', flag: '🇦🇺' },
  ];

  const handleSendOTP = () => {
    if (mobileNumber.length === 10) {
      // Simulate OTP sending
      setOtpSent(true);
      toast.success('OTP sent to your mobile number');
    } else {
      toast.error('Please enter a valid 10-digit mobile number');
    }
  };

  const handleVerifyOTP = () => {
    // Simulate OTP verification (in real app, verify with backend)
    if (otp === '1234' || otp.length === 6) {
      login(mobileNumber, countryCode);
      toast.success('Login successful!');
      navigate('/user-details');
    } else {
      toast.error('Invalid OTP. Try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col p-6">
      <div className="flex-1 flex flex-col items-center justify-center max-w-md w-full mx-auto space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-green-500 p-6 rounded-full">
            <Leaf className="w-12 h-12 text-white" />
          </div>
          <div className="text-center">
            <h1 className="text-3xl text-gray-900">Karma Health+</h1>
            <p className="text-gray-600">Welcome back</p>
          </div>
        </div>

        {/* Login Form */}
        <div className="w-full bg-white rounded-2xl shadow-lg p-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-700">Mobile Number</label>
              <div className="flex gap-2">
                <Select value={countryCode} onValueChange={setCountryCode} disabled={otpSent}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {countryCodes.map((item) => (
                      <SelectItem key={item.code} value={item.code}>
                        {item.flag} {item.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="relative flex-1">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="tel"
                    placeholder="10-digit number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="pl-10"
                    disabled={otpSent}
                  />
                </div>
              </div>
            </div>

            {!otpSent ? (
              <Button onClick={handleSendOTP} className="w-full bg-green-500 hover:bg-green-600">
                Send OTP
              </Button>
            ) : (
              <>
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Enter OTP</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="pl-10"
                      maxLength={6}
                    />
                  </div>
                  <p className="text-xs text-gray-500">For demo, use: 1234</p>
                </div>

                <div className="space-y-2">
                  <Button onClick={handleVerifyOTP} className="w-full bg-green-500 hover:bg-green-600">
                    Verify & Login
                  </Button>
                  <Button
                    onClick={() => {
                      setOtpSent(false);
                      setOtp('');
                    }}
                    variant="ghost"
                    className="w-full"
                  >
                    Change Mobile Number
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>

        <p className="text-sm text-gray-600 text-center">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
};