import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { render } from '../../test/test-utils';
import { AppLayout } from './Layout';

// Mock useLocation to return a default path
vi.mock('react-router', async () => {
  const actual = await vi.importActual('react-router');
  return {
    ...actual,
    useLocation: () => ({ pathname: '/assess' }),
    Outlet: () => <div data-testid="outlet">Outlet Content</div>,
  };
});

describe('AppLayout Component', () => {
  it('renders the header with PM Daisy title', () => {
    render(<AppLayout />);
    
    expect(screen.getByText('PM Daisy')).toBeInTheDocument();
  });

  it('renders the Flower icon', () => {
    const { container } = render(<AppLayout />);
    
    // Lucide icons render as SVGs
    const svgs = container.querySelectorAll('svg');
    expect(svgs.length).toBeGreaterThan(0);
  });

  it('renders mobile navigation with three tabs', () => {
    render(<AppLayout />);
    
    // Find navigation links by their text
    expect(screen.getByText('Assess')).toBeInTheDocument();
    expect(screen.getByText('Chart')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('renders the outlet for child routes', () => {
    render(<AppLayout />);
    
    expect(screen.getByTestId('outlet')).toBeInTheDocument();
  });

  it('has proper header structure', () => {
    const { container } = render(<AppLayout />);
    
    const header = container.querySelector('header');
    expect(header).toBeInTheDocument();
    expect(header).toHaveClass('sticky');
  });

  it('has proper main content area', () => {
    const { container } = render(<AppLayout />);
    
    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
  });

  it('has bottom navigation for mobile', () => {
    const { container } = render(<AppLayout />);
    
    const nav = container.querySelector('nav');
    expect(nav).toBeInTheDocument();
  });

  it('navigation links point to correct routes', () => {
    render(<AppLayout />);
    
    const assessLink = screen.getByRole('link', { name: /assess/i });
    const chartLink = screen.getByRole('link', { name: /chart/i });
    const settingsLink = screen.getByRole('link', { name: /settings/i });
    
    expect(assessLink).toHaveAttribute('href', '/assess');
    expect(chartLink).toHaveAttribute('href', '/chart');
    expect(settingsLink).toHaveAttribute('href', '/settings');
  });
});
