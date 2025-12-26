import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Plus, X } from 'lucide-react';
import { toast } from 'sonner';

interface FreeTimeSlot {
  id: string;
  start: string;
  end: string;
}

export const LifestylePersonalizationScreen: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const diseases = location.state?.diseases || ['General Health'];

  const [wakeUpTime, setWakeUpTime] = useState('06:00');
  const [sleepTime, setSleepTime] = useState('22:00');
  const [freeTimeSlots, setFreeTimeSlots] = useState<FreeTimeSlot[]>([
    { id: '1', start: '14:00', end: '15:00' }
  ]);

  const addFreeTimeSlot = () => {
    const newSlot: FreeTimeSlot = {
      id: Date.now().toString(),
      start: '09:00',
      end: '10:00'
    };
    setFreeTimeSlots([...freeTimeSlots, newSlot]);
  };

  const removeFreeTimeSlot = (id: string) => {
    if (freeTimeSlots.length === 1) {
      toast.error('You must have at least one free time slot');
      return;
    }
    setFreeTimeSlots(freeTimeSlots.filter(slot => slot.id !== id));
  };

  const updateFreeTimeSlot = (id: string, field: 'start' | 'end', value: string) => {
    setFreeTimeSlots(freeTimeSlots.map(slot =>
      slot.id === id ? { ...slot, [field]: value } : slot
    ));
  };

  const handleContinue = () => {
    // Validate all time slots
    for (const slot of freeTimeSlots) {
      if (!slot.start || !slot.end) {
        toast.error('Please fill in all time slots');
        return;
      }
      if (slot.start >= slot.end) {
        toast.error('End time must be after start time for all slots');
        return;
      }
    }

    navigate('/routine-generation', {
      state: {
        diseases,
        lifestyle: {
          wakeUpTime,
          sleepTime,
          freeTimeSlots,
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm p-6">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl text-gray-900">Lifestyle Personalization</h1>
          <p className="text-gray-600 mt-1">Help us create your perfect routine</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-md mx-auto space-y-6">
          {/* Disease Badge */}
          <div className="bg-green-100 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-800">Selected Conditions:</p>
            <p className="text-green-900">{diseases.join(', ')}</p>
          </div>

          {/* Wake Up Time */}
          <div className="bg-white rounded-xl p-6 space-y-3">
            <label className="text-gray-900">What time do you usually wake up?</label>
            <Input
              type="time"
              value={wakeUpTime}
              onChange={(e) => setWakeUpTime(e.target.value)}
              className="text-lg"
            />
          </div>

          {/* Sleep Time */}
          <div className="bg-white rounded-xl p-6 space-y-3">
            <label className="text-gray-900">What time do you go to sleep?</label>
            <Input
              type="time"
              value={sleepTime}
              onChange={(e) => setSleepTime(e.target.value)}
              className="text-lg"
            />
          </div>

          {/* Free Time Slots */}
          <div className="bg-white rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-gray-900">When do you have free time?</label>
                <p className="text-sm text-gray-600 mt-1">Add multiple time slots for reminders</p>
              </div>
              <Button
                onClick={addFreeTimeSlot}
                size="sm"
                className="bg-green-500 hover:bg-green-600"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>

            <div className="space-y-3">
              {freeTimeSlots.map((slot, index) => (
                <div key={slot.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1 space-y-2">
                    <label className="text-xs text-gray-600">Free Time Slot {index + 1}</label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1">
                        <Input
                          type="time"
                          value={slot.start}
                          onChange={(e) => updateFreeTimeSlot(slot.id, 'start', e.target.value)}
                          className="text-sm"
                        />
                        <p className="text-xs text-gray-500 mt-1">Start</p>
                      </div>
                      <span className="text-gray-400">—</span>
                      <div className="flex-1">
                        <Input
                          type="time"
                          value={slot.end}
                          onChange={(e) => updateFreeTimeSlot(slot.id, 'end', e.target.value)}
                          className="text-sm"
                        />
                        <p className="text-xs text-gray-500 mt-1">End</p>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => removeFreeTimeSlot(slot.id)}
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs text-blue-800">
                ⏰ You'll receive reminders before each free time slot to complete your activities
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t p-6">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handleContinue}
            className="w-full bg-green-500 hover:bg-green-600"
          >
            Generate My Routine
          </Button>
        </div>
      </div>
    </div>
  );
};
