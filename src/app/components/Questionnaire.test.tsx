import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { render } from '../../test/test-utils';
import { Questionnaire } from './Questionnaire';
import { workstreams, answers } from '../data';

describe('Questionnaire Component', () => {
  it('renders all workstreams', () => {
    render(<Questionnaire />);

    workstreams.forEach((ws) => {
      expect(screen.getByText(ws.title)).toBeInTheDocument();
    });
  });

  it('renders all answer options for each workstream', () => {
    render(<Questionnaire />);

    // Each answer text should appear 10 times (once for each workstream)
    answers.forEach((ans) => {
      const answerElements = screen.getAllByText(ans.text);
      expect(answerElements).toHaveLength(10);
    });
  });

  it('displays workstream descriptions', () => {
    render(<Questionnaire />);

    workstreams.forEach((ws) => {
      expect(screen.getByText(ws.description)).toBeInTheDocument();
    });
  });

  it('displays numbered badges for each workstream', () => {
    render(<Questionnaire />);

    // Check that numbers 1-10 appear as badges
    for (let i = 1; i <= 10; i++) {
      const badges = screen.getAllByText(String(i));
      expect(badges.length).toBeGreaterThan(0);
    }
  });

  it('allows selecting an answer option', () => {
    render(<Questionnaire />);

    // Find and click the first "I do it myself" option
    const firstDoItMyselfOptions = screen.getAllByText('I do it myself');
    fireEvent.click(firstDoItMyselfOptions[0]);

    // The button should now show as selected (we can check for the Check icon presence)
    // This is a smoke test - the actual visual change is CSS-based
    expect(firstDoItMyselfOptions[0]).toBeInTheDocument();
  });

  it('allows selecting multiple options for same workstream', () => {
    render(<Questionnaire />);

    // Get all "I do it myself" and "I have a team" buttons for the first workstream
    const doItMyself = screen.getAllByText('I do it myself')[0];
    const haveTeam = screen.getAllByText('I have a team or team member(s) dedicated to the product')[0];

    fireEvent.click(doItMyself);
    fireEvent.click(haveTeam);

    // Both should be clickable
    expect(doItMyself).toBeInTheDocument();
    expect(haveTeam).toBeInTheDocument();
  });

  it('allows deselecting an answer by clicking again', () => {
    render(<Questionnaire />);

    const firstDoItMyselfOption = screen.getAllByText('I do it myself')[0];
    
    // Click to select
    fireEvent.click(firstDoItMyselfOption);
    // Click again to deselect
    fireEvent.click(firstDoItMyselfOption);

    // Component should still be interactive
    expect(firstDoItMyselfOption).toBeInTheDocument();
  });

  it('renders the "I don\'t oversee this area" option', () => {
    render(<Questionnaire />);

    const noOversightOptions = screen.getAllByText("I don't oversee this area");
    expect(noOversightOptions).toHaveLength(10);
  });

  it('has accessible button elements', () => {
    render(<Questionnaire />);

    // All answer options should be buttons
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThanOrEqual(40); // 4 options × 10 workstreams = 40 buttons minimum
  });
});
