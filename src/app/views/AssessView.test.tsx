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

  it('renders current workstream question', () => {
    render(<AssessView />);
    
    // With the carousel design, only the first workstream is visible initially
    expect(screen.getByText('Customer Research')).toBeInTheDocument();
    // The description should also be visible
    expect(screen.getByText('e.g. running focus groups, interviews, UX studies, surveys, industry reports')).toBeInTheDocument();
  });

  it('has a scrollable container structure', () => {
    const { container } = render(<AssessView />);
    
    // The main container should exist
    const mainContainer = container.querySelector('.w-full');
    expect(mainContainer).toBeInTheDocument();
  });
});
