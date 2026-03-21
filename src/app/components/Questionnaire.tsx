import React, { useState } from 'react';
import { workstreams, answers } from '../data';
import { Check, ChevronRight, ChevronLeft, Hand } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../context';

export const Questionnaire: React.FC = () => {
  const { answers: data, handleUpdate, activeColors } = useAppContext();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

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

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => Math.max(0, Math.min(workstreams.length - 1, prev + newDirection)));
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const ws = workstreams[currentIndex];
  const selected = data[ws.id] || [];
  const isNone = selected.length === 0;

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col pt-4 pb-8 overflow-hidden">
      
      {/* Step Indicators */}
      <div className="flex justify-between items-center mb-6 px-2">
        <span className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest">
          Dimension {currentIndex + 1} of {workstreams.length}
        </span>
        <div className="flex gap-1.5 md:gap-2">
          {workstreams.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-2 md:h-2.5 rounded-full transition-all duration-500 ease-out shadow-sm
                ${idx === currentIndex ? 'w-8 md:w-10' : 'w-2 md:w-2.5 bg-gray-200 hover:bg-gray-300'}`}
              style={{ backgroundColor: idx === currentIndex ? activeColors[3] : undefined }}
              aria-label={`Go to dimension ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Swipeable Hint (Mobile Only) */}
      <div className="lg:hidden flex items-center justify-center gap-2 text-gray-400 text-xs mb-3 font-medium opacity-70">
        <Hand className="w-3.5 h-3.5" /> Swipe left or right to navigate
      </div>

      {/* Grid wrapper for smooth height animation during layout transitions */}
      <div className="relative w-full grid items-start" style={{ gridTemplateColumns: '1fr', gridTemplateRows: '1fr' }}>
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={{
              enter: (dir: number) => ({ x: dir > 0 ? '50%' : '-50%', opacity: 0, scale: 0.95 }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (dir: number) => ({ x: dir < 0 ? '50%' : '-50%', opacity: 0, scale: 0.95 })
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 400, damping: 35, opacity: { duration: 0.2 } }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.8}
            onDragEnd={(_e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold && currentIndex < workstreams.length - 1) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold && currentIndex > 0) {
                paginate(-1);
              }
            }}
            style={{ gridColumn: 1, gridRow: 1 }}
            className="w-full bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col overflow-hidden will-change-transform"
          >
            {/* Card Header */}
            <div className="p-6 md:p-10 bg-gradient-to-br from-gray-50/80 to-white border-b border-gray-100">
              <div className="flex items-center gap-4 mb-3">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-md transform -rotate-3"
                  style={{ backgroundColor: activeColors[2] }}
                >
                  {currentIndex + 1}
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">{ws.title}</h3>
              </div>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed pl-1">{ws.description}</p>
            </div>

            {/* Answers List */}
            <div className="p-5 md:p-8 flex flex-col gap-3 md:gap-4 bg-white">
              {answers.map((ans) => {
                const isSelected = ans.level === 0 ? isNone : selected.includes(ans.level);
                
                let bgClass = "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50";
                let textClass = "text-gray-700";
                let customStyle: React.CSSProperties = {};
                
                if (isSelected) {
                  bgClass = "border-transparent shadow-md ring-2 ring-offset-2"; 
                  if (ans.level === 3) {
                    textClass = "text-white font-bold";
                    customStyle = { backgroundColor: activeColors[3], '--tw-ring-color': activeColors[3] } as React.CSSProperties;
                  } else if (ans.level === 2) {
                    textClass = "text-white font-bold";
                    customStyle = { backgroundColor: activeColors[2], '--tw-ring-color': activeColors[2] } as React.CSSProperties;
                  } else if (ans.level === 1) {
                    textClass = "text-gray-900 font-bold";
                    customStyle = { backgroundColor: activeColors[1], '--tw-ring-color': activeColors[2] } as React.CSSProperties;
                  } else {
                    bgClass = "bg-gray-800 ring-gray-800 text-white font-bold";
                    textClass = "text-white";
                  }
                }

                return (
                  <button
                    key={ans.id}
                    onClick={() => handleToggle(ws.id, ans.level)}
                    className={`flex items-center p-4 md:p-5 rounded-2xl border text-left transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-offset-2 ${bgClass}`}
                    style={customStyle}
                  >
                    <div className={`
                      w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm
                      ${isSelected ? 'border-transparent bg-white/30 scale-110' : 'border-gray-300 bg-white group-hover:border-gray-400'}
                    `}>
                      {isSelected && <Check className={`w-4 h-4 ${ans.level === 1 ? 'text-gray-900' : (ans.level === 0 || isSelected ? 'text-white' : 'text-gray-900')}`} strokeWidth={3} />}
                    </div>
                    <span className={`text-sm md:text-base ${textClass}`}>{ans.text}</span>
                  </button>
                );
              })}
            </div>
            
            {/* Card Navigation Footer */}
            <div className="p-5 md:p-6 bg-gray-50/80 border-t border-gray-100 flex justify-between items-center mt-auto">
              <button 
                onClick={() => paginate(-1)}
                disabled={currentIndex === 0}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all duration-200
                  ${currentIndex === 0 ? 'text-gray-300 cursor-not-allowed opacity-50' : 'text-gray-600 hover:bg-white hover:shadow-sm hover:text-gray-900'}`}
              >
                <ChevronLeft className="w-5 h-5" /> Back
              </button>

              <button 
                onClick={() => paginate(1)}
                disabled={currentIndex === workstreams.length - 1}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-white transition-all duration-300 shadow-md
                  ${currentIndex === workstreams.length - 1 ? 'opacity-0 invisible' : 'hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-95'}`}
                style={{ backgroundColor: activeColors[3] }}
              >
                Next <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
