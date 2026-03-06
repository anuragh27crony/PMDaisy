import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router';
import { ListTodo, PieChart, Settings, Flower } from 'lucide-react';
import { ChartView } from '../views/ChartView';
import { useAppContext } from '../context';

export const AppLayout: React.FC = () => {
  const { activeColors } = useAppContext();
  const location = useLocation();

  const navItems = [
    { to: '/assess', icon: ListTodo, label: 'Assess' },
    { to: '/chart', icon: PieChart, label: 'Chart' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#f8f9fa] overflow-hidden text-gray-900 font-sans selection:bg-pink-100">
      
      {/* Universal Header */}
      <header className="h-14 lg:h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 shrink-0 z-20 sticky top-0">
        <div className="flex items-center gap-2 lg:gap-3">
          <div 
            className="w-8 h-8 rounded-xl items-center justify-center text-white shadow-sm transition-colors duration-500 hidden lg:flex"
            style={{ backgroundColor: activeColors[3] }}
          >
            <Flower className="w-5 h-5" />
          </div>
          <Flower className="w-5 h-5 lg:hidden" style={{ color: activeColors[3] }} />
          <span className="font-bold text-lg lg:text-xl tracking-tight">PM Daisy</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative">
        
        {/* Scrollable Center Pane */}
        <div className="flex-1 overflow-y-auto scroll-smooth relative">
          <div className="p-4 md:p-8 pb-28 lg:pb-16 max-w-4xl mx-auto w-full h-full min-h-max">
            {/* Mobile/Tablet Title */}
            <div className="lg:hidden mb-6">
               <h1 className="text-2xl font-bold text-gray-900 capitalize">
                 {location.pathname.replace('/', '')}
               </h1>
            </div>
            {/* Desktop Title Header */}
            <div className="hidden lg:block mb-8 max-w-3xl mx-auto">
               <h1 className="text-3xl font-bold text-gray-900">
                 Assessment
               </h1>
               <p className="text-gray-500 mt-2">Map your current role across 10 dimensions of product management.</p>
            </div>
            
            <Outlet />
          </div>
        </div>

        {/* Desktop Fixed Right Pane (Always visible Chart) */}
        <aside className="hidden lg:flex w-[400px] xl:w-[480px] bg-[#fafafa] border-l border-gray-200 flex-col z-10 shadow-[-4px_0_24px_-12px_rgba(0,0,0,0.05)]">
          <div className="flex-1 overflow-y-auto p-6 xl:p-8">
            <ChartView isDesktop idPrefix="daisy-chart-desktop" />
          </div>
        </aside>

      </main>

      {/* Mobile/Tablet Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 w-full bg-white/90 backdrop-blur-md border-t border-gray-200 z-50 pb-safe">
        <div className="flex justify-around items-center px-2 h-16">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `
                flex flex-col items-center justify-center w-full h-full gap-1 transition-colors
                ${isActive ? 'text-gray-900' : 'text-gray-400'}
              `}
            >
              {({ isActive }) => (
                <>
                  <div className={`
                    p-1 rounded-full transition-all duration-300
                    ${isActive ? 'scale-110' : 'scale-100'}
                  `}>
                    <item.icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  <span className={`text-[10px] font-medium ${isActive ? 'opacity-100' : 'opacity-80'}`}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

    </div>
  );
};
