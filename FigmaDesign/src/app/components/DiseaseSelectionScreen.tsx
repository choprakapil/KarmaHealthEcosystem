import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Check } from 'lucide-react';
import { toast } from 'sonner';

const DISEASES = [
  { id: 'knee-pain', name: 'Knee Pain', icon: '🦵', description: 'Joint pain and mobility issues' },
  { id: 'kidney', name: 'Kidney Issues', icon: '💚', description: 'Kidney health & function' },
  { id: 'liver', name: 'Liver Problems', icon: '🟤', description: 'Liver function and detox' },
  { id: 'skin', name: 'Skin Disorders', icon: '✨', description: 'Skin health & complexion' },
  { id: 'diabetes', name: 'Diabetes', icon: '🩺', description: 'Blood sugar management' },
  { id: 'hypertension', name: 'Hypertension', icon: '❤️', description: 'Blood pressure control' },
  { id: 'digestive', name: 'Digestive Issues', icon: '🍃', description: 'Gut health & digestion' },
  { id: 'stress', name: 'Stress & Anxiety', icon: '🧘', description: 'Mental wellness' },
];

export const DiseaseSelectionScreen: React.FC = () => {
  const [selectedDiseases, setSelectedDiseases] = useState<string[]>([]);
  const navigate = useNavigate();

  const toggleDisease = (diseaseId: string) => {
    setSelectedDiseases((prev) =>
      prev.includes(diseaseId)
        ? prev.filter((id) => id !== diseaseId)
        : [...prev, diseaseId]
    );
  };

  const handleContinue = () => {
    if (selectedDiseases.length === 0) {
      toast.error('Please select at least one health condition');
      return;
    }

    const diseaseNames = DISEASES
      .filter((d) => selectedDiseases.includes(d.id))
      .map((d) => d.name);
    
    navigate('/lifestyle-personalization', { state: { diseases: diseaseNames } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm p-6">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl text-gray-900">Select Your Health Conditions</h1>
          <p className="text-gray-600 mt-1">You can select multiple conditions</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-md mx-auto space-y-3">
          {DISEASES.map((disease) => (
            <button
              key={disease.id}
              onClick={() => toggleDisease(disease.id)}
              className={`w-full bg-white rounded-xl p-4 flex items-center space-x-4 transition-all ${
                selectedDiseases.includes(disease.id)
                  ? 'ring-2 ring-green-500 shadow-lg'
                  : 'hover:shadow-md'
              }`}
            >
              <div className="text-4xl">{disease.icon}</div>
              <div className="flex-1 text-left">
                <h3 className="text-gray-900">{disease.name}</h3>
                <p className="text-sm text-gray-600">{disease.description}</p>
              </div>
              {selectedDiseases.includes(disease.id) && (
                <div className="bg-green-500 rounded-full p-1">
                  <Check className="w-5 h-5 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t p-6">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handleContinue}
            disabled={selectedDiseases.length === 0}
            className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};