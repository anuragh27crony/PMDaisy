import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DaisyChart from './DaisyChart';
import { colorPalettes } from '../data';

const defaultColors = colorPalettes[0].colors;

describe('DaisyChart Component', () => {
  it('renders without crashing', () => {
    render(<DaisyChart data={{}} colors={defaultColors} />);
    
    // Should render an SVG element
    const svg = document.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders all workstream labels', () => {
    render(<DaisyChart data={{}} colors={defaultColors} />);
    
    // Check for short titles
    expect(screen.getByText('RESEARCH')).toBeInTheDocument();
    expect(screen.getByText('PM ARTIFACTS')).toBeInTheDocument();
    expect(screen.getByText('ENG')).toBeInTheDocument();
    expect(screen.getByText('UX')).toBeInTheDocument();
    expect(screen.getByText('DATA ANALYTICS')).toBeInTheDocument();
    expect(screen.getByText('PROGRAM MGMT')).toBeInTheDocument();
    expect(screen.getByText('MARKETING')).toBeInTheDocument();
    expect(screen.getByText('PARTNERSHIPS')).toBeInTheDocument();
    expect(screen.getByText('BUSINESS')).toBeInTheDocument();
    expect(screen.getByText('PEOPLE OPS')).toBeInTheDocument();
  });

  it('renders with empty data', () => {
    render(<DaisyChart data={{}} colors={defaultColors} />);
    
    // Should still have the center circle (hub)
    const circles = document.querySelectorAll('circle');
    expect(circles.length).toBeGreaterThan(0);
  });

  it('renders with full data (all workstreams have level 3)', () => {
    const fullData: Record<number, number[]> = {};
    for (let i = 1; i <= 10; i++) {
      fullData[i] = [3];
    }

    render(<DaisyChart data={fullData} colors={defaultColors} />);
    
    // Should have filled segments
    const paths = document.querySelectorAll('path');
    expect(paths.length).toBeGreaterThan(0);
  });

  it('renders with mixed data levels', () => {
    const mixedData: Record<number, number[]> = {
      1: [3, 2],
      2: [2],
      3: [1],
      4: [3, 2, 1],
      5: [],
    };

    render(<DaisyChart data={mixedData} colors={defaultColors} />);
    
    const svg = document.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('uses provided id prop', () => {
    const testId = 'test-daisy-chart';
    render(<DaisyChart data={{}} colors={defaultColors} id={testId} />);
    
    const svg = document.getElementById(testId);
    expect(svg).toBeInTheDocument();
  });

  it('uses correct colors from props', () => {
    const fullData: Record<number, number[]> = { 1: [3] };
    const customColors = colorPalettes[1].colors; // Use second palette

    const { container } = render(<DaisyChart data={fullData} colors={customColors} />);
    
    // The SVG should contain the custom color
    const svgHTML = container.innerHTML;
    expect(svgHTML).toContain(customColors[3]);
  });

  it('renders the center hub circle', () => {
    render(<DaisyChart data={{}} colors={defaultColors} />);
    
    // Should have at least one circle (the hub)
    const circles = document.querySelectorAll('circle');
    expect(circles.length).toBeGreaterThanOrEqual(1);
  });

  it('has proper viewBox for responsiveness', () => {
    render(<DaisyChart data={{}} colors={defaultColors} />);
    
    const svg = document.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 600 600');
  });

  it('renders background segments for all workstreams', () => {
    render(<DaisyChart data={{}} colors={defaultColors} />);
    
    // Each workstream has 3 background segments (levels 1, 2, 3)
    // Total: 10 workstreams × 3 levels = 30 background paths
    const paths = document.querySelectorAll('path');
    expect(paths.length).toBeGreaterThanOrEqual(30);
  });
});
