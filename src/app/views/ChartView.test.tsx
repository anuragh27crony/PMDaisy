import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { render } from '../../test/test-utils';
import { ChartView } from './ChartView';

describe('ChartView Component', () => {
  beforeEach(() => {
    // Mock canvas and image functionality for download tests
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
      fillStyle: '',
      fillRect: vi.fn(),
      drawImage: vi.fn(),
      scale: vi.fn(),
      fillText: vi.fn(),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      textAlign: 'left',
      textBaseline: 'alphabetic',
      font: '',
    })) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    
    HTMLCanvasElement.prototype.toDataURL = vi.fn(() => 'data:image/png;base64,test');
  });

  it('renders the chart title', () => {
    render(<ChartView />);
    
    expect(screen.getByText('Your Daisy')).toBeInTheDocument();
  });

  it('renders the DaisyChart component', () => {
    render(<ChartView />);
    
    // Check that the SVG (DaisyChart) is rendered
    const svg = document.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders legend with color indicators', () => {
    render(<ChartView />);
    
    expect(screen.getByText('You')).toBeInTheDocument();
    expect(screen.getByText('Team')).toBeInTheDocument();
    expect(screen.getByText('Ext.')).toBeInTheDocument();
  });

  it('renders PNG download button', () => {
    render(<ChartView />);
    
    expect(screen.getByRole('button', { name: /save as png/i })).toBeInTheDocument();
  });

  it('renders JPEG download button', () => {
    render(<ChartView />);
    
    expect(screen.getByRole('button', { name: /save as jpeg/i })).toBeInTheDocument();
  });

  it('renders chart title input field', () => {
    render(<ChartView />);
    
    const titleInput = screen.getByPlaceholderText(/e\.g\., My PM Profile/i);
    expect(titleInput).toBeInTheDocument();
  });

  it('allows user to enter a chart title', () => {
    render(<ChartView />);
    
    const titleInput = screen.getByPlaceholderText(/e\.g\., My PM Profile/i);
    fireEvent.change(titleInput, { target: { value: 'My Custom Title' } });
    
    expect(titleInput).toHaveValue('My Custom Title');
  });

  it('handles PNG download click', () => {
    render(<ChartView />);
    
    const pngButton = screen.getByRole('button', { name: /save as png/i });
    
    // Should not throw when clicked
    expect(() => fireEvent.click(pngButton)).not.toThrow();
  });

  it('handles JPEG download click', () => {
    render(<ChartView />);
    
    const jpegButton = screen.getByRole('button', { name: /save as jpeg/i });
    
    // Should not throw when clicked
    expect(() => fireEvent.click(jpegButton)).not.toThrow();
  });

  it('renders in desktop mode with isDesktop prop', () => {
    render(<ChartView isDesktop />);
    
    expect(screen.getByText('Your Daisy')).toBeInTheDocument();
  });

  it('uses custom idPrefix for SVG', () => {
    const customPrefix = 'custom-chart';
    render(<ChartView idPrefix={customPrefix} />);
    
    const svg = document.getElementById(`${customPrefix}-svg`);
    expect(svg).toBeInTheDocument();
  });
});
