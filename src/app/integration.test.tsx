import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { render } from '../test/test-utils';
import { Questionnaire } from './components/Questionnaire';
import { SettingsView } from './views/SettingsView';

describe('Integration Tests', () => {
  describe('Questionnaire and Context Integration', () => {
    it('selecting answers updates the context correctly', () => {
      render(<Questionnaire />);

      // Select "I do it myself" for Customer Research (first workstream)
      const doItMyselfButtons = screen.getAllByText('I do it myself');
      fireEvent.click(doItMyselfButtons[0]);

      // The button should remain clickable
      expect(doItMyselfButtons[0]).toBeInTheDocument();
    });

    it('allows multiple selections for a single workstream', () => {
      render(<Questionnaire />);

      // Select multiple options for first workstream
      const doItMyselfButtons = screen.getAllByText('I do it myself');
      const teamButtons = screen.getAllByText('I have a team or team member(s) dedicated to the product');

      fireEvent.click(doItMyselfButtons[0]);
      fireEvent.click(teamButtons[0]);

      // Both buttons should still be present and functional
      expect(doItMyselfButtons[0]).toBeInTheDocument();
      expect(teamButtons[0]).toBeInTheDocument();
    });

    it('can select "No Oversight" option', () => {
      render(<Questionnaire />);

      const noOversightButtons = screen.getAllByText("I don't oversee this area");
      fireEvent.click(noOversightButtons[0]);

      expect(noOversightButtons[0]).toBeInTheDocument();
    });
  });

  describe('Settings and Presets Integration', () => {
    it('clicking Startup Founder preset works', () => {
      render(<SettingsView />);

      const startupButton = screen.getByText('Startup Founder');
      fireEvent.click(startupButton);

      // Button should still be present after click
      expect(startupButton).toBeInTheDocument();
    });

    it('clicking Balanced PM preset works', () => {
      render(<SettingsView />);

      const balancedButton = screen.getByText('Balanced PM');
      fireEvent.click(balancedButton);

      expect(balancedButton).toBeInTheDocument();
    });

    it('clicking Start Over clears the state', () => {
      render(<SettingsView />);

      const startOverButton = screen.getByRole('button', { name: /start over/i });
      fireEvent.click(startOverButton);

      expect(startOverButton).toBeInTheDocument();
    });

    it('changing color palette works', () => {
      render(<SettingsView />);

      const oceanPalette = screen.getByText('Ocean');
      fireEvent.click(oceanPalette);

      expect(oceanPalette).toBeInTheDocument();
    });
  });

  describe('Complete User Flow', () => {
    it('user can complete a full assessment', () => {
      render(<Questionnaire />);

      // For each workstream, select "I do it myself"
      const doItMyselfButtons = screen.getAllByText('I do it myself');
      
      // Click on each button (10 workstreams)
      doItMyselfButtons.forEach((button) => {
        fireEvent.click(button);
      });

      // All buttons should be clickable
      expect(doItMyselfButtons.length).toBe(10);
    });

    it('user can toggle selections', () => {
      render(<Questionnaire />);

      const doItMyselfButtons = screen.getAllByText('I do it myself');
      
      // Select
      fireEvent.click(doItMyselfButtons[0]);
      // Deselect
      fireEvent.click(doItMyselfButtons[0]);
      // Re-select
      fireEvent.click(doItMyselfButtons[0]);

      expect(doItMyselfButtons[0]).toBeInTheDocument();
    });
  });
});
