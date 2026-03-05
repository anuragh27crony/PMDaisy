import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { render } from '../../test/test-utils';
import { SettingsView } from './SettingsView';
import { colorPalettes } from '../data';

describe('SettingsView Component', () => {
  it('renders the Color Theme section', () => {
    render(<SettingsView />);
    
    expect(screen.getByText('Color Theme')).toBeInTheDocument();
    expect(screen.getByText('Select a color palette for your visualization.')).toBeInTheDocument();
  });

  it('renders all color palette options', () => {
    render(<SettingsView />);
    
    colorPalettes.forEach((palette) => {
      expect(screen.getByText(palette.name)).toBeInTheDocument();
    });
  });

  it('renders the Example Profiles section', () => {
    render(<SettingsView />);
    
    expect(screen.getByText('Example Profiles')).toBeInTheDocument();
    expect(screen.getByText('Load a pre-configured profile to see how different PM roles look.')).toBeInTheDocument();
  });

  it('renders preset buttons', () => {
    render(<SettingsView />);
    
    expect(screen.getByText('Startup Founder')).toBeInTheDocument();
    expect(screen.getByText('Balanced PM')).toBeInTheDocument();
    expect(screen.getByText('Task Manager')).toBeInTheDocument();
  });

  it('renders Start Over button', () => {
    render(<SettingsView />);
    
    expect(screen.getByRole('button', { name: /start over/i })).toBeInTheDocument();
  });

  it('allows clicking on color palette buttons', () => {
    render(<SettingsView />);
    
    const berryButton = screen.getByText('Berry');
    const oceanButton = screen.getByText('Ocean');
    
    expect(() => fireEvent.click(berryButton)).not.toThrow();
    expect(() => fireEvent.click(oceanButton)).not.toThrow();
  });

  it('allows clicking preset buttons', () => {
    render(<SettingsView />);
    
    const startupButton = screen.getByText('Startup Founder');
    const balancedButton = screen.getByText('Balanced PM');
    const taskManagerButton = screen.getByText('Task Manager');
    
    expect(() => fireEvent.click(startupButton)).not.toThrow();
    expect(() => fireEvent.click(balancedButton)).not.toThrow();
    expect(() => fireEvent.click(taskManagerButton)).not.toThrow();
  });

  it('allows clicking Start Over button', () => {
    render(<SettingsView />);
    
    const startOverButton = screen.getByRole('button', { name: /start over/i });
    
    expect(() => fireEvent.click(startOverButton)).not.toThrow();
  });

  it('displays descriptions for preset profiles', () => {
    render(<SettingsView />);
    
    expect(screen.getByText('Deep involvement across all workstreams.')).toBeInTheDocument();
    expect(screen.getByText('Mix of hands-on, team leadership, and external resources.')).toBeInTheDocument();
    expect(screen.getByText('Relies entirely on external resources.')).toBeInTheDocument();
  });

  it('renders color swatches for each palette', () => {
    const { container } = render(<SettingsView />);
    
    // Each palette should have 3 color circles showing the gradient
    const colorCircles = container.querySelectorAll('.rounded-full');
    // At least 3 circles per palette × number of palettes
    expect(colorCircles.length).toBeGreaterThanOrEqual(colorPalettes.length * 3);
  });
});
