import React from 'react';
import { motion } from 'motion/react';
import { workstreams } from '../data';

interface DaisyChartProps {
  data: Record<number, number[]>; // map of question ID to array of selected levels (1, 2, 3)
  colors: {
    3: string; // Inner
    2: string; // Middle
    1: string; // Outer
  };
  id?: string; // Add id prop for easier selecting
  title?: string;
}

const DaisyChart: React.FC<DaisyChartProps> = ({ data, colors, id, title }) => {
  const size = 800;
  const center = size / 2;
  const radius = 240; // Leave plenty of room for labels
  const innerRadius = 30; // The hub
  
  // 3 Bands
  const bandWidth = (radius - innerRadius) / 3;
  
  // 10 Segments
  const numSegments = 10;
  const anglePerSegment = 360 / numSegments;
  const gapAngle = 4; // Gap between paddles in degrees

  const getPath = (segmentIndex: number, level: number) => {
    // Level 3 is inner, Level 1 is outer
    let bandIndex = 0;
    if (level === 3) bandIndex = 0;
    if (level === 2) bandIndex = 1;
    if (level === 1) bandIndex = 2;

    const r1 = innerRadius + bandIndex * bandWidth;
    const r2 = innerRadius + (bandIndex + 1) * bandWidth;

    const startAngle = segmentIndex * anglePerSegment + gapAngle / 2 - 90; // -90 to start at top
    const endAngle = (segmentIndex + 1) * anglePerSegment - gapAngle / 2 - 90;

    // Convert polar to cartesian
    const toRad = (deg: number) => (deg * Math.PI) / 180;

    const x1_in = center + r1 * Math.cos(toRad(startAngle));
    const y1_in = center + r1 * Math.sin(toRad(startAngle));
    const x2_in = center + r1 * Math.cos(toRad(endAngle));
    const y2_in = center + r1 * Math.sin(toRad(endAngle));

    const x1_out = center + r2 * Math.cos(toRad(startAngle));
    const y1_out = center + r2 * Math.sin(toRad(startAngle));
    const x2_out = center + r2 * Math.cos(toRad(endAngle));
    const y2_out = center + r2 * Math.sin(toRad(endAngle));

    // SVG Path command
    return `
      M ${x1_in} ${y1_in}
      A ${r1} ${r1} 0 0 1 ${x2_in} ${y2_in}
      L ${x2_out} ${y2_out}
      A ${r2} ${r2} 0 0 0 ${x1_out} ${y1_out}
      Z
    `;
  };

  const getLabelPos = (index: number) => {
    const angle = index * anglePerSegment - 90 + anglePerSegment / 2;
    const r = radius + 25;
    const x = center + r * Math.cos((angle * Math.PI) / 180);
    const y = center + r * Math.sin((angle * Math.PI) / 180);
    
    // Adjust text anchor based on x position
    let textAnchor: 'start' | 'middle' | 'end' = 'middle';
    if (x > center + 20) textAnchor = 'start';
    if (x < center - 20) textAnchor = 'end';
    
    // Adjust baseline based on y
    let dominantBaseline: 'middle' | 'hanging' | 'auto' = 'middle';
    if (y > center + 20) dominantBaseline = 'hanging';
    if (y < center - 20) dominantBaseline = 'auto'; // default/bottom

    return { x, y, textAnchor, dominantBaseline, angle };
  };

  return (
    <div className="relative flex justify-center items-center">
      <svg 
        id={id}
        width="100%" 
        height="100%" 
        viewBox={`0 0 ${size} ${size}`} 
        className="max-w-[600px] max-h-[600px] overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <style>
            {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@600&display=swap');`}
          </style>
        </defs>
        <rect width="100%" height="100%" fill="transparent" /> 
        
        {/* Render Segments */}
        {workstreams.map((ws, i) => {
          const selectedLevels = data[ws.id] || [];
          
          return (
            <g key={ws.id}>
              {/* Background/Empty placeholders */}
              {[3, 2, 1].map((level) => (
                <path
                  key={`bg-${ws.id}-${level}`}
                  d={getPath(i, level)}
                  fill="#f3f4f6"
                  stroke="white"
                  strokeWidth="2"
                  className="opacity-50"
                />
              ))}

              {/* Filled Bands */}
              {selectedLevels.map((level) => (
                <motion.path
                  key={`fill-${ws.id}-${level}`}
                  d={getPath(i, level)}
                  fill={colors[level as 3|2|1]}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  stroke="white"
                  strokeWidth="2"
                  className="cursor-pointer hover:brightness-110"
                />
              ))}
            </g>
          );
        })}

        {/* Labels */}
        {workstreams.map((ws, i) => {
          const pos = getLabelPos(i);
          return (
            <text
              key={`label-${ws.id}`}
              x={pos.x}
              y={pos.y}
              textAnchor={pos.textAnchor}
              dominantBaseline={pos.dominantBaseline}
              className="text-[12px] md:text-[14px] font-semibold fill-gray-700 uppercase tracking-wide"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {ws.shortTitle}
            </text>
          );
        })}
        
        {/* Center Hub */}
        <circle cx={center} cy={center} r={innerRadius - 5} fill={colors[3]} opacity={0.2} />

        {/* Chart Title */}
        {title && (
          <text
            x={center}
            y={40}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-[28px] font-bold fill-gray-900 tracking-tight"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {title}
          </text>
        )}
      </svg>
    </div>
  );
};

export default DaisyChart;
