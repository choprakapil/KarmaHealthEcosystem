import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Types
export interface Task {
  id: string;
  title: string;
  type: 'yoga' | 'diet' | 'lifestyle';
  completed: boolean;
  points: number;
  time?: string;
}

export interface UserData {
  mobileNumber: string;
  countryCode: string;
  userName: string;
  email: string;
  diseases: string[];
  wakeUpTime: string;
  sleepTime: string;
  freeTimeSlots: { start: string; end: string; id: string }[];
  points: number;
  dailyTasks: Task[];
  completedConsultations: number;
}

interface AppContextType {
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  userData: UserData;
  login: (mobile: string, countryCode: string) => void;
  updateUserDetails: (userName: string, email: string) => void;
  logout: () => void;
  completeOnboarding: (diseases: string[], lifestyle: any) => void;
  completeTask: (taskId: string) => void;
  earnPoints: (points: number) => void;
  bookConsultation: () => boolean;
  changeDisease: (disease: string) => void;
}

const defaultUserData: UserData = {
  mobileNumber: '',
  countryCode: '+91',
  userName: '',
  email: '',
  diseases: [],
  wakeUpTime: '06:00',
  sleepTime: '22:00',
  freeTimeSlots: [],
  points: 0,
  dailyTasks: [],
  completedConsultations: 0,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [userData, setUserData] = useState<UserData>(defaultUserData);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('isAuthenticated');
    const savedOnboarding = localStorage.getItem('hasCompletedOnboarding');
    const savedUserData = localStorage.getItem('userData');

    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
    if (savedOnboarding === 'true') {
      setHasCompletedOnboarding(true);
    }
    if (savedUserData) {
      setUserData(JSON.parse(savedUserData));
    }
  }, []);

  // Save data to localStorage
  const saveToStorage = (auth: boolean, onboarding: boolean, data: UserData) => {
    localStorage.setItem('isAuthenticated', String(auth));
    localStorage.setItem('hasCompletedOnboarding', String(onboarding));
    localStorage.setItem('userData', JSON.stringify(data));
  };

  const login = (mobile: string, countryCode: string) => {
    const newUserData = { ...userData, mobileNumber: mobile, countryCode };
    setUserData(newUserData);
    setIsAuthenticated(true);
    saveToStorage(true, hasCompletedOnboarding, newUserData);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setHasCompletedOnboarding(false);
    setUserData(defaultUserData);
    localStorage.clear();
  };

  const generateDailyTasks = (disease: string): Task[] => {
    const tasks: Task[] = [
      { id: '1', title: 'Morning Yoga - Sun Salutation', type: 'yoga', completed: false, points: 10, time: '06:30' },
      { id: '2', title: 'Drink warm water with lemon', type: 'diet', completed: false, points: 5, time: '07:00' },
      { id: '3', title: 'Meditation - 10 minutes', type: 'lifestyle', completed: false, points: 10, time: '07:30' },
      { id: '4', title: 'Healthy breakfast', type: 'diet', completed: false, points: 5, time: '08:00' },
      { id: '5', title: 'Evening walk - 20 minutes', type: 'lifestyle', completed: false, points: 10, time: '18:00' },
      { id: '6', title: 'Light dinner before 8 PM', type: 'diet', completed: false, points: 5, time: '19:30' },
      { id: '7', title: 'Night stretching routine', type: 'yoga', completed: false, points: 10, time: '21:00' },
    ];

    return tasks;
  };

  const completeOnboarding = (diseases: string[], lifestyle: any) => {
    const tasks = generateDailyTasks(diseases[0]);
    const newUserData = {
      ...userData,
      diseases,
      wakeUpTime: lifestyle.wakeUpTime,
      sleepTime: lifestyle.sleepTime,
      freeTimeSlots: lifestyle.freeTimeSlots,
      dailyTasks: tasks,
    };
    setUserData(newUserData);
    setHasCompletedOnboarding(true);
    saveToStorage(isAuthenticated, true, newUserData);
  };

  const completeTask = (taskId: string) => {
    const newTasks = userData.dailyTasks.map((task) =>
      task.id === taskId ? { ...task, completed: true } : task
    );
    const completedTask = userData.dailyTasks.find((t) => t.id === taskId);
    const pointsEarned = completedTask && !completedTask.completed ? completedTask.points : 0;

    const newUserData = {
      ...userData,
      dailyTasks: newTasks,
      points: userData.points + pointsEarned,
    };
    setUserData(newUserData);
    saveToStorage(isAuthenticated, hasCompletedOnboarding, newUserData);
  };

  const earnPoints = (points: number) => {
    const newUserData = {
      ...userData,
      points: userData.points + points,
    };
    setUserData(newUserData);
    saveToStorage(isAuthenticated, hasCompletedOnboarding, newUserData);
  };

  const bookConsultation = (): boolean => {
    const CONSULTATION_COST = 100;
    if (userData.points >= CONSULTATION_COST) {
      const newUserData = {
        ...userData,
        points: userData.points - CONSULTATION_COST,
        completedConsultations: userData.completedConsultations + 1,
      };
      setUserData(newUserData);
      saveToStorage(isAuthenticated, hasCompletedOnboarding, newUserData);
      return true;
    }
    return false;
  };

  const changeDisease = (disease: string) => {
    const tasks = generateDailyTasks(disease);
    const newUserData = {
      ...userData,
      diseases: [disease],
      dailyTasks: tasks,
    };
    setUserData(newUserData);
    saveToStorage(isAuthenticated, hasCompletedOnboarding, newUserData);
  };

  const updateUserDetails = (userName: string, email: string) => {
    const newUserData = {
      ...userData,
      userName,
      email,
    };
    setUserData(newUserData);
    saveToStorage(isAuthenticated, hasCompletedOnboarding, newUserData);
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        hasCompletedOnboarding,
        userData,
        login,
        updateUserDetails,
        logout,
        completeOnboarding,
        completeTask,
        earnPoints,
        bookConsultation,
        changeDisease,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};