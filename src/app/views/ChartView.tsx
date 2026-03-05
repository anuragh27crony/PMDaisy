import React, { useState } from 'react';
import DaisyChart from '../components/DaisyChart';
import { useAppContext } from '../context';
import { Download, Image as ImageIcon, Type } from 'lucide-react';

interface ChartViewProps {
  idPrefix?: string;
  isDesktop?: boolean;
}

export const ChartView: React.FC<ChartViewProps> = ({ idPrefix = 'daisy-chart', isDesktop = false }) => {
  const { answers, activeColors } = useAppContext();
  const svgId = `${idPrefix}-svg`;
  const [chartTitle, setChartTitle] = useState('');

  const downloadChart = (format: 'png' | 'jpeg') => {
    const svgElement = document.getElementById(svgId);
    if (!svgElement) return;

    const canvas = document.createElement('canvas');
    const scale = 3;
    const chartSize = 600; // Increased to fit labels
    const titleHeight = chartTitle.trim() ? 80 : 0;
    const legendHeight = 60;
    const padding = 40;
    const totalWidth = chartSize + padding * 2;
    const totalHeight = chartSize + titleHeight + legendHeight + padding * 2;

    canvas.width = totalWidth * scale;
    canvas.height = totalHeight * scale;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(scale, scale);

    // Fill background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, totalWidth, totalHeight);

    // Draw title if provided
    let currentY = padding;
    if (chartTitle.trim()) {
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 24px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(chartTitle.trim(), totalWidth / 2, currentY + 20);
      currentY += titleHeight;
    }

    // Load and draw the SVG
    const svgClone = svgElement.cloneNode(true) as SVGElement;
    svgClone.setAttribute('width', String(chartSize));
    svgClone.setAttribute('height', String(chartSize));
    
    const data = new XMLSerializer().serializeToString(svgClone);
    const blob = new Blob([data], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const img = new Image();
    img.onload = () => {
      // Draw the chart centered
      const chartX = (totalWidth - chartSize) / 2;
      ctx.drawImage(img, chartX, currentY, chartSize, chartSize);
      URL.revokeObjectURL(url);

      // Draw legend at the bottom
      const legendY = currentY + chartSize + 20;
      const legendItems = [
        { label: 'You (Individual)', color: activeColors[3] },
        { label: 'Team (Dedicated)', color: activeColors[2] },
        { label: 'External', color: activeColors[1] },
      ];

      ctx.font = '600 14px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';

      const legendSpacing = 140;
      const legendStartX = (totalWidth - legendSpacing * legendItems.length + 40) / 2;

      legendItems.forEach((item, index) => {
        const x = legendStartX + index * legendSpacing;
        
        // Draw color circle
        ctx.beginPath();
        ctx.arc(x, legendY, 8, 0, Math.PI * 2);
        ctx.fillStyle = item.color;
        ctx.fill();

        // Draw label
        ctx.fillStyle = '#374151';
        ctx.fillText(item.label, x + 16, legendY);
      });

      const imgURI = canvas.toDataURL(`image/${format}`, format === 'jpeg' ? 0.95 : undefined);
      const link = document.createElement('a');
      const fileName = chartTitle.trim() 
        ? `${chartTitle.trim().toLowerCase().replace(/\s+/g, '-')}-daisy.${format}`
        : `daisy-chart.${format}`;
      link.download = fileName;
      link.href = imgURI;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };
    img.src = url;
  };

  return (
    <div className={`w-full flex flex-col ${isDesktop ? 'h-full' : ''}`}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-gray-900 text-lg">Your Daisy</h3>
        <div className="flex gap-2.5 text-xs font-medium bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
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
          <DaisyChart id={svgId} data={answers} colors={activeColors} />
        </div>
      </div>

      {/* Chart Title Input */}
      <div className="mt-6">
        <label htmlFor={`${idPrefix}-title`} className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
          <Type className="w-4 h-4" />
          Chart Title (optional)
        </label>
        <input
          id={`${idPrefix}-title`}
          type="text"
          value={chartTitle}
          onChange={(e) => setChartTitle(e.target.value)}
          placeholder="e.g., My PM Profile - Q1 2026"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-300 transition-all"
          maxLength={50}
        />
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <button
          onClick={() => downloadChart('png')}
          className="flex justify-center items-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-sm font-semibold shadow-sm w-full"
        >
          <Download className="w-4 h-4" /> Save as PNG
        </button>
        <button
          onClick={() => downloadChart('jpeg')}
          className="flex justify-center items-center gap-2 px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors text-sm font-semibold shadow-sm w-full"
        >
          <ImageIcon className="w-4 h-4" /> Save as JPEG
        </button>
      </div>
    </div>
  );
};
