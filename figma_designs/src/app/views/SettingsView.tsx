import React from 'react';
import { useAppContext } from '../context';
import { presets, colorPalettes } from '../data';
import { RefreshCw, LayoutTemplate, Palette } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { 
    applyPreset, 
    applyBalancedPreset, 
    handleClear, 
    activeColorIndex, 
    setActiveColorIndex,
    activeColors
  } = useAppContext();

  return (
    <div className="max-w-2xl mx-auto w-full space-y-8">
      
      {/* Themes Section */}
      <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-gray-200/60">
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-5 h-5 text-gray-500" />
          <h2 className="text-lg font-bold text-gray-900">Color Theme</h2>
        </div>
        <p className="text-sm text-gray-500 mb-5">Select a color palette for your visualization.</p>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {colorPalettes.map((palette, index) => {
            const isActive = activeColorIndex === index;
            return (
              <button
                key={palette.name}
                onClick={() => setActiveColorIndex(index)}
                className={`
                  flex flex-col items-center gap-2 p-3 rounded-xl border transition-all
                  ${isActive ? 'border-gray-900 bg-gray-50 shadow-sm' : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50/50'}
                `}
              >
                <div className="flex -space-x-1.5">
                  <div className="w-6 h-6 rounded-full shadow-sm z-30" style={{ backgroundColor: palette.colors[3] }} />
                  <div className="w-6 h-6 rounded-full shadow-sm z-20" style={{ backgroundColor: palette.colors[2] }} />
                  <div className="w-6 h-6 rounded-full shadow-sm z-10" style={{ backgroundColor: palette.colors[1] }} />
                </div>
                <span className={`text-xs font-medium ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                  {palette.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Examples Section */}
      <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-gray-200/60">
         <div className="flex items-center gap-2 mb-4">
          <LayoutTemplate className="w-5 h-5 text-gray-500" />
          <h2 className="text-lg font-bold text-gray-900">Example Profiles</h2>
        </div>
        <p className="text-sm text-gray-500 mb-5">Load a pre-configured profile to see how different PM roles look.</p>
        
        <div className="space-y-3">
           <button
             onClick={() => applyPreset(presets[0].data as any)}
             className="w-full text-left px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl hover:bg-gray-100 transition-colors"
           >
             <div className="font-semibold text-gray-900 text-sm">Startup Founder</div>
             <div className="text-xs text-gray-500 mt-0.5">Deep involvement across all workstreams.</div>
           </button>
           <button
             onClick={applyBalancedPreset}
             className="w-full text-left px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl hover:bg-gray-100 transition-colors"
           >
             <div className="font-semibold text-gray-900 text-sm">Balanced PM</div>
             <div className="text-xs text-gray-500 mt-0.5">Mix of hands-on, team leadership, and external resources.</div>
           </button>
           <button
             onClick={() => applyPreset(presets[2].data as any)}
             className="w-full text-left px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl hover:bg-gray-100 transition-colors"
           >
             <div className="font-semibold text-gray-900 text-sm">Task Manager</div>
             <div className="text-xs text-gray-500 mt-0.5">Relies entirely on external resources.</div>
           </button>
        </div>
      </div>

      {/* Reset Section */}
      <div className="pt-2">
        <button 
          onClick={handleClear}
          className="flex items-center justify-center gap-2 w-full py-4 text-sm font-semibold text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Start Over
        </button>
      </div>

    </div>
  );
};
