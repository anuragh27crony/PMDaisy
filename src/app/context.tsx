import React, { createContext, useContext, useState } from 'react';
import { colorPalettes, workstreams } from './data';

type AppContextType = {
  answers: Record<number, number[]>;
  activeColorIndex: number;
  activeColors: typeof colorPalettes[0]['colors'];
  handleUpdate: (questionId: number, selectedLevels: number[]) => void;
  setActiveColorIndex: (index: number) => void;
  applyPreset: (presetData: Record<number, number>) => void;
  applyBalancedPreset: () => void;
  handleClear: () => void;
  progress: number;
  chartTitle: string;
  setChartTitle: (title: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [answers, setAnswers] = useState<Record<number, number[]>>({});
  const [activeColorIndex, setActiveColorIndex] = useState(0);
  const [chartTitle, setChartTitle] = useState("My PM Daisy");

  const activeColors = colorPalettes[activeColorIndex].colors;

  const handleUpdate = (questionId: number, selectedLevels: number[]) => {
    setAnswers(prev => ({ ...prev, [questionId]: selectedLevels }));
  };

  const applyPreset = (presetData: Record<number, number>) => {
    const newAnswers: Record<number, number[]> = {};
    Object.entries(presetData).forEach(([k, v]) => {
      newAnswers[Number(k)] = v === 0 ? [] : [v];
    });
    setAnswers(newAnswers);
  };

  const applyBalancedPreset = () => {
    const balanced: Record<number, number[]> = {};
    workstreams.forEach((ws, i) => {
      if (i % 3 === 0) balanced[ws.id] = [3, 2];
      else if (i % 3 === 1) balanced[ws.id] = [2, 1];
      else balanced[ws.id] = [1];
    });
    setAnswers(balanced);
  };

  const handleClear = () => setAnswers({});

  const progress = Math.round((Object.keys(answers).length / workstreams.length) * 100);

  return (
    <AppContext.Provider value={{
      answers,
      activeColorIndex,
      activeColors,
      handleUpdate,
      setActiveColorIndex,
      applyPreset,
      applyBalancedPreset,
      handleClear,
      progress,
      chartTitle,
      setChartTitle
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};
