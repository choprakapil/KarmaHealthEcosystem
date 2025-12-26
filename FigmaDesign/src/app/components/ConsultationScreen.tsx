import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Button } from './ui/button';
import { ArrowLeft, Award, Video, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { toast } from 'sonner';

const CONSULTATION_COST = 100;

const TIME_SLOTS = [
  { id: '1', time: '09:00 AM', date: 'Tomorrow', available: true },
  { id: '2', time: '11:00 AM', date: 'Tomorrow', available: true },
  { id: '3', time: '02:00 PM', date: 'Tomorrow', available: true },
  { id: '4', time: '04:00 PM', date: 'Tomorrow', available: false },
  { id: '5', time: '10:00 AM', date: 'Day After', available: true },
  { id: '6', time: '03:00 PM', date: 'Day After', available: true },
];

export const ConsultationScreen: React.FC = () => {
  const navigate = useNavigate();
  const { userData, bookConsultation } = useApp();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const hasEnoughPoints = userData.points >= CONSULTATION_COST;

  const handleBook = () => {
    if (!selectedSlot) {
      toast.error('Please select a time slot');
      return;
    }

    const success = bookConsultation();
    if (success) {
      setIsBooked(true);
      toast.success('Consultation booked successfully!');
    } else {
      toast.error('Not enough points. Complete more activities!');
    }
  };

  const handleStartConsultation = () => {
    setShowConfirmation(true);
    setTimeout(() => {
      setShowConfirmation(false);
      setIsBooked(false);
      setSelectedSlot(null);
      toast.success('Consultation completed!');
    }, 3000);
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
            <h1 className="text-2xl text-gray-900">Doctor Consultation</h1>
            <p className="text-gray-600">15-minute video call</p>
          </div>
          <div className="text-right">
            <Award className="w-8 h-8 text-yellow-500 mx-auto" />
            <p className="text-sm text-gray-600">{userData.points} pts</p>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Points Status */}
        <div
          className={`rounded-xl p-6 ${
            hasEnoughPoints
              ? 'bg-green-100 border border-green-200'
              : 'bg-orange-100 border border-orange-200'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-700">Required Points</p>
              <p className="text-2xl text-gray-900">{CONSULTATION_COST}</p>
            </div>
            <div>
              <p className="text-sm text-gray-700">Your Points</p>
              <p className="text-2xl text-gray-900">{userData.points}</p>
            </div>
          </div>

          {!hasEnoughPoints && (
            <p className="text-sm text-orange-900">
              Complete {CONSULTATION_COST - userData.points} more points worth of activities to unlock consultation
            </p>
          )}
          {hasEnoughPoints && (
            <p className="text-sm text-green-900">
              ✓ You have enough points to book a free consultation!
            </p>
          )}
        </div>

        {/* Consultation Info */}
        <div className="bg-white rounded-xl p-6 space-y-4">
          <h2 className="text-gray-900">What's Included</h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Video className="w-5 h-5 text-green-600" />
              <span className="text-gray-700">15-minute video consultation</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="text-gray-700">Personalized health advice</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="text-gray-700">Treatment recommendations</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="text-gray-700">Follow-up guidance</span>
            </div>
          </div>
        </div>

        {/* Time Slots */}
        {hasEnoughPoints && !isBooked && (
          <div className="bg-white rounded-xl p-6 space-y-4">
            <h2 className="text-gray-900 flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Select Time Slot</span>
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => slot.available && setSelectedSlot(slot.id)}
                  disabled={!slot.available}
                  className={`p-4 rounded-lg border-2 transition ${
                    selectedSlot === slot.id
                      ? 'border-green-500 bg-green-50'
                      : slot.available
                      ? 'border-gray-200 hover:border-green-300'
                      : 'border-gray-100 bg-gray-50 opacity-50'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <Clock className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-900">{slot.time}</span>
                  </div>
                  <p className="text-xs text-gray-600">{slot.date}</p>
                  {!slot.available && (
                    <p className="text-xs text-red-600 mt-1">Booked</p>
                  )}
                </button>
              ))}
            </div>
            <Button
              onClick={handleBook}
              disabled={!selectedSlot}
              className="w-full bg-green-500 hover:bg-green-600"
            >
              Book Consultation ({CONSULTATION_COST} points)
            </Button>
          </div>
        )}

        {/* Booked State */}
        {isBooked && (
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-white mx-auto" />
            <div>
              <h3 className="text-white text-xl">Consultation Booked!</h3>
              <p className="text-white/90 mt-2">
                Your session is scheduled for{' '}
                {TIME_SLOTS.find((s) => s.id === selectedSlot)?.time}
              </p>
            </div>
            <Button
              onClick={handleStartConsultation}
              className="w-full bg-white text-green-600 hover:bg-white/90"
            >
              Start Consultation Now (Demo)
            </Button>
          </div>
        )}

        {/* Past Consultations */}
        {userData.completedConsultations > 0 && (
          <div className="bg-white rounded-xl p-6 space-y-3">
            <h2 className="text-gray-900">Past Consultations</h2>
            <p className="text-gray-600">
              You've completed {userData.completedConsultations} consultation
              {userData.completedConsultations > 1 ? 's' : ''}
            </p>
          </div>
        )}
      </div>

      {/* Consultation Modal */}
      <Dialog open={showConfirmation} onOpenChange={() => {}}>
        <DialogContent className="max-w-md">
          <div className="text-center space-y-4 py-6">
            <Video className="w-16 h-16 text-green-500 mx-auto animate-pulse" />
            <DialogTitle className="text-xl text-gray-900">Connecting to Doctor...</DialogTitle>
            <DialogDescription className="text-gray-600">
              Please wait while we establish the video connection
            </DialogDescription>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};