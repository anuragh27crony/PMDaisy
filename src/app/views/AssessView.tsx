import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Questionnaire } from '../components/Questionnaire';
import { useAppContext } from '../context';
import { SettingsView } from './SettingsView';

export const AssessView: React.FC = () => {
  const { progress, activeColors } = useAppContext();
  const navigate = useNavigate();
  const prevProgress = useRef(progress);

  useEffect(() => {
    // Only auto-navigate if we just reached 100% (prevents looping if user goes back to Assess tab)
    if (prevProgress.current < 100 && progress === 100) {
      // Only navigate on mobile/tablet screens (lg breakpoint is 1024px)
      if (window.innerWidth < 1024) {
        // Add a tiny delay so the user sees the final checkbox get checked before routing
        setTimeout(() => {
          navigate('/chart');
        }, 300);
      }
    }
    prevProgress.current = progress;
  }, [progress, navigate]);

  return (
    <div className="w-full">
      <div className="max-w-3xl mx-auto w-full">
        <div className="mb-6 flex flex-col gap-2">
          <div className="flex justify-between items-center text-sm font-medium text-gray-500">
            <span>Assessment Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className="h-2 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progress}%`, backgroundColor: activeColors[3] }}
            ></div>
          </div>
        </div>
        <Questionnaire />
      </div>

      {/* Desktop Only: Settings rendered inline as a single page view */}
      <div className="hidden lg:block mt-16 pt-16 border-t border-gray-200">
         <div className="max-w-3xl mx-auto w-full mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Settings & Templates</h2>
            <p className="text-gray-500 mt-2">Adjust your color scheme or load a preset profile.</p>
         </div>
         <SettingsView />
      </div>
    </div>
  );
};
