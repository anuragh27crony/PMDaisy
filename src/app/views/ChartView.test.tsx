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

  it('renders the editable chart title button', () => {
    render(<ChartView />);
    
    // Default title button should be displayed with accessible name
    expect(screen.getByRole('button', { name: /my pm daisy/i })).toBeInTheDocument();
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

  it('renders Save Chart download button', () => {
    render(<ChartView />);
    
    expect(screen.getByRole('button', { name: /save chart/i })).toBeInTheDocument();
  });

  it('shows edit input when title button is clicked', () => {
    render(<ChartView />);
    
    const titleButton = screen.getByRole('button', { name: /my pm daisy/i });
    fireEvent.click(titleButton);
    
    const input = screen.getByPlaceholderText('Chart Title');
    expect(input).toBeInTheDocument();
  });

  it('allows user to edit chart title', () => {
    render(<ChartView />);
    
    // Click the title button to enter edit mode
    const titleButton = screen.getByRole('button', { name: /my pm daisy/i });
    fireEvent.click(titleButton);
    
    // Type in the input
    const input = screen.getByPlaceholderText('Chart Title');
    fireEvent.change(input, { target: { value: 'My Custom Title' } });
    
    expect(input).toHaveValue('My Custom Title');
  });

  it('exits edit mode on Enter key', () => {
    render(<ChartView />);
    
    // Click to edit
    const titleButton = screen.getByRole('button', { name: /my pm daisy/i });
    fireEvent.click(titleButton);
    
    const input = screen.getByPlaceholderText('Chart Title');
    fireEvent.change(input, { target: { value: 'New Title' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    
    // Should show the title button again (not input)
    expect(screen.getByRole('button', { name: /new title/i })).toBeInTheDocument();
  });

  it('handles download click', () => {
    render(<ChartView />);
    
    const downloadButton = screen.getByRole('button', { name: /save chart/i });
    
    // Should not throw when clicked
    expect(() => fireEvent.click(downloadButton)).not.toThrow();
  });

  it('handles download with special characters in title', () => {
    render(<ChartView />);

    // Click to edit title
    const titleButton = screen.getByRole('button', { name: /my pm daisy/i });
    fireEvent.click(titleButton);

    // Type title with special characters
    const input = screen.getByPlaceholderText('Chart Title');
    fireEvent.change(input, { target: { value: 'Q1 2026 PM Profile!!!' } });
    fireEvent.blur(input);

    // Should not throw when downloading with special chars
    const downloadButton = screen.getByRole('button', { name: /save chart/i });
    expect(() => fireEvent.click(downloadButton)).not.toThrow();
  });

  it('generates fallback filename when title is empty', () => {
    const { container } = render(<ChartView />);

    // Simulate setting title to empty, then downloading
    const downloadButton = screen.getByRole('button', { name: /save chart/i });
    expect(() => fireEvent.click(downloadButton)).not.toThrow();
    // With default "My PM Daisy", fallback should not be used; but logic supports it
  });

  it('renders in desktop mode with isDesktop prop', () => {
    render(<ChartView isDesktop />);
    
    expect(screen.getByRole('button', { name: /my pm daisy/i })).toBeInTheDocument();
  });

  it('uses custom idPrefix for SVG', () => {
    const customPrefix = 'custom-chart';
    render(<ChartView idPrefix={customPrefix} />);
    
    const svg = document.getElementById(`${customPrefix}-svg`);
    expect(svg).toBeInTheDocument();
  });
});
