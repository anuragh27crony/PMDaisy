import React, { useState } from 'react';
import DaisyChart from '../components/DaisyChart';
import { useAppContext } from '../context';
import { Download, Pencil } from 'lucide-react';

interface ChartViewProps {
  idPrefix?: string;
  isDesktop?: boolean;
}

export const ChartView: React.FC<ChartViewProps> = ({ idPrefix = 'daisy-chart', isDesktop = false }) => {
  const { answers, activeColors, chartTitle, setChartTitle } = useAppContext();
  const svgId = `${idPrefix}-svg`;
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const downloadChart = () => {
    const svgElement = document.getElementById(svgId) as SVGSVGElement | null;
    if (!svgElement) return;

    // Dynamically get the natural viewBox size of the SVG
    const viewBox = svgElement.getAttribute('viewBox')?.split(' ');
    const baseWidth = viewBox ? parseInt(viewBox[2], 10) : 800;
    const baseHeight = viewBox ? parseInt(viewBox[3], 10) : 800;

    const canvas = document.createElement('canvas');
    const scale = 3; 
    canvas.width = baseWidth * scale; 
    canvas.height = baseHeight * scale; 
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Default to PNG, but add white background so it looks good when shared
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const data = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([data], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      
      const imgURI = canvas.toDataURL(`image/png`);
      const link = document.createElement('a');
       const sanitized = chartTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
       link.download = `${sanitized || 'daisy-chart'}.png`;
      link.href = imgURI;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      console.error('Failed to load SVG for export');
    };
    img.src = url;
  };

  return (
    <div className={`w-full flex flex-col ${isDesktop ? 'h-full' : ''}`}>
      <div className="flex justify-between items-center mb-6">
        <div className="group relative flex items-center gap-2">
          {isEditingTitle ? (
            <input
              type="text"
              value={chartTitle}
              onChange={(e) => setChartTitle(e.target.value)}
              onBlur={() => setIsEditingTitle(false)}
              onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
              autoFocus
              className="font-bold text-gray-900 text-lg border-b-2 border-gray-900 outline-none bg-transparent px-1 py-0.5 w-48 transition-all"
              placeholder="Chart Title"
            />
          ) : (
            <button 
              onClick={() => setIsEditingTitle(true)}
              className="flex items-center gap-2 text-lg transition-colors px-3 py-1.5 rounded-lg border-2 border-dashed border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 min-w-[220px]"
              title="Edit Title"
            >
              <span className={chartTitle ? "font-bold text-gray-900" : "font-normal text-gray-400"}>
                {chartTitle || "Enter PmDaisy title"}
              </span>
              <Pencil className="w-4 h-4 ml-auto text-gray-400" />
            </button>
          )}
        </div>
        <div className="flex gap-2.5 text-xs font-medium bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100 shrink-0">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: activeColors[3] }}></div>
            <span>You</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: activeColors[2] }}></div>
            <span>Team</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: activeColors[1] }}></div>
            <span>Ext.</span>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex items-center justify-center">
        <div className="aspect-square w-full max-w-[500px] relative flex items-center justify-center bg-white rounded-2xl shadow-sm border border-gray-100 p-2 md:p-6">
          <DaisyChart id={svgId} data={answers} colors={activeColors} title={chartTitle} />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <button
          onClick={downloadChart}
          className="flex justify-center items-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-sm font-semibold shadow-sm w-full"
        >
          <Download className="w-4 h-4" /> Save Chart
        </button>
      </div>
    </div>
  );
};
