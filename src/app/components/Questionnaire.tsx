import React from 'react';
import { workstreams, answers } from '../data';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../context';

export const Questionnaire: React.FC = () => {
  const { answers: data, handleUpdate, activeColors } = useAppContext();

  const handleToggle = (questionId: number, level: number) => {
    const current = data[questionId] || [];
    let next: number[];

    if (level === 0) {
      next = [];
    } else {
      if (current.includes(level)) {
        next = current.filter(l => l !== level);
      } else {
        next = [...current, level];
      }
    }
    handleUpdate(questionId, next);
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto pb-4">
      {workstreams.map((ws, index) => {
        const selected = data[ws.id] || [];
        const isNone = selected.length === 0;

        return (
          <motion.div 
            key={ws.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden"
          >
            <div className="p-4 md:p-5 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 flex items-center gap-3">
                <span 
                  className="flex shrink-0 items-center justify-center w-6 h-6 rounded-full text-white text-xs font-bold"
                  style={{ backgroundColor: activeColors[2] }}
                >
                  {index + 1}
                </span>
                {ws.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1 ml-9">{ws.description}</p>
            </div>

            <div className="p-3 grid gap-2 bg-white">
              {answers.map((ans) => {
                const isSelected = ans.level === 0 ? isNone : selected.includes(ans.level);
                
                let bgClass = "bg-white border-gray-200 hover:bg-gray-50";
                let textClass = "text-gray-700";
                let customStyle: React.CSSProperties = {};
                
                if (isSelected) {
                  bgClass = "border-transparent shadow-sm ring-1"; 
                  if (ans.level === 3) {
                    textClass = "text-white font-semibold";
                    customStyle = { backgroundColor: activeColors[3], '--tw-ring-color': activeColors[3] } as React.CSSProperties;
                  } else if (ans.level === 2) {
                    textClass = "text-white font-semibold";
                    customStyle = { backgroundColor: activeColors[2], '--tw-ring-color': activeColors[2] } as React.CSSProperties;
                  } else if (ans.level === 1) {
                    textClass = "text-gray-900 font-semibold";
                    customStyle = { backgroundColor: activeColors[1], '--tw-ring-color': activeColors[2] } as React.CSSProperties;
                  } else {
                    bgClass = "bg-gray-800 ring-gray-800 text-white font-semibold";
                    textClass = "text-white";
                  }
                }

                return (
                  <button
                    key={ans.id}
                    onClick={() => handleToggle(ws.id, ans.level)}
                    className={`flex items-center p-3 rounded-xl border text-left transition-all duration-200 ${bgClass}`}
                    style={customStyle}
                  >
                    <div className={`
                      w-5 h-5 rounded-full border mr-3 flex items-center justify-center shrink-0 transition-colors
                      ${isSelected ? 'border-transparent bg-white/30' : 'border-gray-300 bg-white'}
                    `}>
                      {isSelected && <Check className={`w-3.5 h-3.5 ${ans.level === 1 ? 'text-gray-900' : (ans.level === 0 || isSelected ? 'text-white' : 'text-gray-900')}`} />}
                    </div>
                    <span className={`text-sm ${textClass}`}>{ans.text}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
