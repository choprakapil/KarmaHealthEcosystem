import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { Toaster } from './components/ui/sonner';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { UserDetailsScreen } from './components/UserDetailsScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { DiseaseSelectionScreen } from './components/DiseaseSelectionScreen';
import { LifestylePersonalizationScreen } from './components/LifestylePersonalizationScreen';
import { RoutineGenerationScreen } from './components/RoutineGenerationScreen';
import { Dashboard } from './components/Dashboard';
import { RoutineScreen } from './components/RoutineScreen';
import { VideosScreen } from './components/VideosScreen';
import { KnowledgeScreen } from './components/KnowledgeScreen';
import { ConsultationScreen } from './components/ConsultationScreen';
import { ProfileScreen } from './components/ProfileScreen';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="app">
          <Routes>
            {/* Initial Flow */}
            <Route path="/" element={<SplashScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/user-details" element={<UserDetailsScreen />} />

            {/* Onboarding Flow */}
            <Route path="/welcome" element={<WelcomeScreen />} />
            <Route path="/disease-selection" element={<DiseaseSelectionScreen />} />
            <Route
              path="/lifestyle-personalization"
              element={<LifestylePersonalizationScreen />}
            />
            <Route path="/routine-generation" element={<RoutineGenerationScreen />} />

            {/* Main App */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/routine" element={<RoutineScreen />} />
            <Route path="/videos" element={<VideosScreen />} />
            <Route path="/knowledge" element={<KnowledgeScreen />} />
            <Route path="/consultation" element={<ConsultationScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Toaster position="top-center" />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
};

export default App;