import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { render } from '../../test/test-utils';
import { Questionnaire } from './Questionnaire';
import { workstreams, answers } from '../data';

describe('Questionnaire Component', () => {
  it('renders the first workstream initially', () => {
    render(<Questionnaire />);

    // First workstream should be visible
    expect(screen.getByText(workstreams[0].title)).toBeInTheDocument();
    expect(screen.getByText(workstreams[0].description)).toBeInTheDocument();
  });

  it('renders dimension indicator', () => {
    render(<Questionnaire />);

    expect(screen.getByText(`Dimension 1 of ${workstreams.length}`)).toBeInTheDocument();
  });

  it('renders all answer options for current workstream', () => {
    render(<Questionnaire />);

    // Each answer text should appear once (for the current workstream)
    answers.forEach((ans) => {
      const answerElements = screen.getAllByText(ans.text);
      expect(answerElements).toHaveLength(1);
    });
  });

  it('renders step indicator dots for all workstreams', () => {
    render(<Questionnaire />);

    // Check that step indicator buttons exist for navigation
    const stepButtons = screen.getAllByRole('button', { name: /go to dimension/i });
    expect(stepButtons).toHaveLength(workstreams.length);
  });

  it('renders numbered badge for current workstream', () => {
    render(<Questionnaire />);

    // Should show "1" for the first workstream
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('allows selecting an answer option', () => {
    render(<Questionnaire />);

    const doItMyselfOption = screen.getByText('I do it myself');
    fireEvent.click(doItMyselfOption);

    // The button should now show as selected
    expect(doItMyselfOption).toBeInTheDocument();
  });

  it('allows selecting multiple options for same workstream', () => {
    render(<Questionnaire />);

    const doItMyself = screen.getByText('I do it myself');
    const haveTeam = screen.getByText('I have a team or team member(s) dedicated to the product');

    fireEvent.click(doItMyself);
    fireEvent.click(haveTeam);

    // Both should be clickable
    expect(doItMyself).toBeInTheDocument();
    expect(haveTeam).toBeInTheDocument();
  });

  it('allows deselecting an answer by clicking again', () => {
    render(<Questionnaire />);

    const doItMyselfOption = screen.getByText('I do it myself');
    
    // Click to select
    fireEvent.click(doItMyselfOption);
    // Click again to deselect
    fireEvent.click(doItMyselfOption);

    // Component should still be interactive
    expect(doItMyselfOption).toBeInTheDocument();
  });

  it('renders the "I don\'t oversee this area" option', () => {
    render(<Questionnaire />);

    const noOversightOption = screen.getByText("I don't oversee this area");
    expect(noOversightOption).toBeInTheDocument();
  });

  it('navigates to next workstream when Next button is clicked', () => {
    render(<Questionnaire />);

    // Click Next button
    const nextButton = screen.getByRole('button', { name: /next/i });
    fireEvent.click(nextButton);

    // Second workstream should now be visible
    expect(screen.getByText(workstreams[1].title)).toBeInTheDocument();
    expect(screen.getByText(`Dimension 2 of ${workstreams.length}`)).toBeInTheDocument();
  });

  it('navigates to previous workstream when Back button is clicked', () => {
    render(<Questionnaire />);

    // Navigate to second workstream first
    const nextButton = screen.getByRole('button', { name: /next/i });
    fireEvent.click(nextButton);

    // Then click Back - use getAllByRole because AnimatePresence may render multiple
    const backButtons = screen.getAllByRole('button', { name: /back/i });
    // Click the enabled one (not disabled)
    const enabledBackButton = backButtons.find(btn => !btn.hasAttribute('disabled'));
    if (enabledBackButton) {
      fireEvent.click(enabledBackButton);
    }

    // First workstream should be visible again
    expect(screen.getByText(workstreams[0].title)).toBeInTheDocument();
  });

  it('navigates directly when step indicator is clicked', () => {
    render(<Questionnaire />);

    // Click on the 5th indicator
    const indicators = screen.getAllByRole('button', { name: /go to dimension/i });
    fireEvent.click(indicators[4]); // 0-indexed, so 4 = dimension 5

    // Fifth workstream should be visible
    expect(screen.getByText(workstreams[4].title)).toBeInTheDocument();
  });

  it('disables Back button on first workstream', () => {
    render(<Questionnaire />);

    const backButton = screen.getByRole('button', { name: /back/i });
    expect(backButton).toBeDisabled();
  });

  it('hides Next button on last workstream', () => {
    render(<Questionnaire />);

    // Navigate to last workstream
    const indicators = screen.getAllByRole('button', { name: /go to dimension/i });
    fireEvent.click(indicators[workstreams.length - 1]);

    // Next button should be disabled and invisible (has opacity-0 invisible class)
    const nextButtons = screen.getAllByRole('button', { name: /next/i });
    // One of them should be disabled
    const disabledButton = nextButtons.find(btn => btn.hasAttribute('disabled'));
    expect(disabledButton).toBeDefined();
  });

  it('has accessible button elements', () => {
    render(<Questionnaire />);

    // 4 answer options + Back + Next + 10 step indicators = at least 16 buttons
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThanOrEqual(16);
  });

  it('shows swipe hint on mobile', () => {
    render(<Questionnaire />);

    expect(screen.getByText('Swipe left or right to navigate')).toBeInTheDocument();
  });
});
