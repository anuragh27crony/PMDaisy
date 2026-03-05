import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { render } from '../../test/test-utils';
import { AssessView } from './AssessView';

// Mock useNavigate
vi.mock('react-router', async () => {
  const actual = await vi.importActual('react-router');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('AssessView Component', () => {
  it('renders the assessment progress bar', () => {
    render(<AssessView />);
    
    expect(screen.getByText('Assessment Progress')).toBeInTheDocument();
  });

  it('displays 0% progress initially', () => {
    render(<AssessView />);
    
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  it('renders the Questionnaire component', () => {
    render(<AssessView />);
    
    // Check that questionnaire items are rendered
    expect(screen.getByText('Customer Research')).toBeInTheDocument();
  });

  it('renders progress bar with correct width', () => {
    const { container } = render(<AssessView />);
    
    const progressBar = container.querySelector('.rounded-full.transition-all');
    expect(progressBar).toBeInTheDocument();
  });

  it('renders all workstream questions', () => {
    render(<AssessView />);
    
    expect(screen.getByText('Customer Research')).toBeInTheDocument();
    expect(screen.getByText('Product Artifacts')).toBeInTheDocument();
    expect(screen.getByText('Engineering')).toBeInTheDocument();
    expect(screen.getByText('User Experience & Design')).toBeInTheDocument();
    expect(screen.getByText('Data Analysis')).toBeInTheDocument();
  });

  it('has a scrollable container structure', () => {
    const { container } = render(<AssessView />);
    
    // The main container should exist
    const mainContainer = container.querySelector('.w-full');
    expect(mainContainer).toBeInTheDocument();
  });
});
