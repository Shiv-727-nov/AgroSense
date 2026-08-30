import React, { createContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, FarmData, CropRecommendation, YieldForecast } from '../types';

interface AppState {
  isOnline: boolean;
  user: User | null;
  farmData: FarmData[];
  recommendations: CropRecommendation[];
  forecasts: YieldForecast[];
  language: string;
  isDarkMode: boolean;
}

type AppAction = 
  | { type: 'SET_ONLINE_STATUS'; payload: boolean }
  | { type: 'SET_USER'; payload: User }
  | { type: 'ADD_FARM_DATA'; payload: FarmData }
  | { type: 'SET_RECOMMENDATIONS'; payload: CropRecommendation[] }
  | { type: 'SET_FORECASTS'; payload: YieldForecast[] }
  | { type: 'SET_LANGUAGE'; payload: string }
  | { type: 'SET_DARK_MODE'; payload: boolean }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SYNC_OFFLINE_DATA' };

const initialState: AppState = {
  isOnline: navigator.onLine,
  user: null,
  farmData: [],
  recommendations: [],
  forecasts: [],
  language: 'en',
  isDarkMode: false,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_ONLINE_STATUS':
      return { ...state, isOnline: action.payload };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'ADD_FARM_DATA': {
      const newFarmData = [...state.farmData, action.payload];
      // Store in localStorage for offline access
      localStorage.setItem('farmData', JSON.stringify(newFarmData));
      return { ...state, farmData: newFarmData };
    }
    case 'SET_RECOMMENDATIONS':
      localStorage.setItem('recommendations', JSON.stringify(action.payload));
      return { ...state, recommendations: action.payload };
    case 'SET_FORECASTS':
      localStorage.setItem('forecasts', JSON.stringify(action.payload));
      return { ...state, forecasts: action.payload };
    case 'SET_LANGUAGE':
      localStorage.setItem('language', action.payload);
      return { ...state, language: action.payload };
    case 'SET_DARK_MODE': {
      localStorage.setItem('isDarkMode', JSON.stringify(action.payload));
      // Apply dark class on document root
      if (action.payload) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return { ...state, isDarkMode: action.payload };
    }
    case 'TOGGLE_DARK_MODE': {
      console.log('TOGGLE_DARK_MODE action received, current state:', state.isDarkMode);
      const newDarkMode = !state.isDarkMode;
      localStorage.setItem('isDarkMode', JSON.stringify(newDarkMode));
      // Toggle dark class on document root
      if (newDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      console.log('Dark mode toggled to:', newDarkMode);
      return { ...state, isDarkMode: newDarkMode };
    }
    case 'SYNC_OFFLINE_DATA':
      // In a real app, this would sync with the backend
      console.log('Syncing offline data...');
      return state;
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export { AppContext };

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    // Load data from localStorage on app start
    const savedFarmData = localStorage.getItem('farmData');
    const savedRecommendations = localStorage.getItem('recommendations');
    const savedForecasts = localStorage.getItem('forecasts');
    const savedLanguage = localStorage.getItem('language');
    const savedDarkMode = localStorage.getItem('isDarkMode');

    if (savedFarmData) {
      dispatch({ type: 'ADD_FARM_DATA', payload: JSON.parse(savedFarmData) });
    }
    if (savedRecommendations) {
      dispatch({ type: 'SET_RECOMMENDATIONS', payload: JSON.parse(savedRecommendations) });
    }
    if (savedForecasts) {
      dispatch({ type: 'SET_FORECASTS', payload: JSON.parse(savedForecasts) });
    }
    if (savedLanguage) {
      dispatch({ type: 'SET_LANGUAGE', payload: savedLanguage });
    }
    
    // Load dark mode preference and apply it
    if (savedDarkMode) {
      const isDarkMode = JSON.parse(savedDarkMode);
      dispatch({ type: 'SET_DARK_MODE', payload: isDarkMode });
    }

    // Listen for online/offline events
    const handleOnline = () => {
      dispatch({ type: 'SET_ONLINE_STATUS', payload: true });
      dispatch({ type: 'SYNC_OFFLINE_DATA' });
    };
    const handleOffline = () => dispatch({ type: 'SET_ONLINE_STATUS', payload: false });

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
