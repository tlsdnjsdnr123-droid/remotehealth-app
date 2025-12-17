import { createContext, useContext, useState } from 'react';

type AppData = {
  medical: string;
  exercise: string;
  nutrition: string;
  setMedical: (v: string) => void;
  setExercise: (v: string) => void;
  setNutrition: (v: string) => void;
};

const AppContext = createContext<AppData | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [medical, setMedical] = useState('의료 양갱');
  const [exercise, setExercise] = useState('운동 양갱');
  const [nutrition, setNutrition] = useState('영양 양갱');

  return (
    <AppContext.Provider
      value={{
        medical,
        exercise,
        nutrition,
        setMedical,
        setExercise,
        setNutrition,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('AppProvider로 감싸야 합니다');
  return ctx;
}

