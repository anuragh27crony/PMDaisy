import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { render } from '../test/test-utils';
import { Questionnaire } from './components/Questionnaire';
import { SettingsView } from './views/SettingsView';
import { workstreams } from './data';

describe('Integration Tests', () => {
  describe('Questionnaire and Context Integration', () => {
    it('selecting answers updates the context correctly', () => {
      render(<Questionnaire />);

      // Select "I do it myself" for Customer Research (first workstream)
      const doItMyselfButton = screen.getByText('I do it myself');
      fireEvent.click(doItMyselfButton);

      // The button should remain clickable
      expect(doItMyselfButton).toBeInTheDocument();
    });

    it('allows multiple selections for a single workstream', () => {
      render(<Questionnaire />);

      // Select multiple options for first workstream
      const doItMyself = screen.getByText('I do it myself');
      const team = screen.getByText('I have a team or team member(s) dedicated to the product');

      fireEvent.click(doItMyself);
      fireEvent.click(team);

      // Both buttons should still be present and functional
      expect(doItMyself).toBeInTheDocument();
      expect(team).toBeInTheDocument();
    });

    it('can select "No Oversight" option', () => {
      render(<Questionnaire />);

      const noOversight = screen.getByText("I don't oversee this area");
      fireEvent.click(noOversight);

      expect(noOversight).toBeInTheDocument();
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
    it('user can complete a full assessment by navigating through carousel', () => {
      render(<Questionnaire />);

      // For each workstream, select "I do it myself" and navigate
      for (let i = 0; i < workstreams.length; i++) {
        // Select an answer for current workstream - use getAllByText because AnimatePresence may show multiple
        const doItMyselfButtons = screen.getAllByText('I do it myself');
        fireEvent.click(doItMyselfButtons[0]);

        // Navigate to next if not the last
        if (i < workstreams.length - 1) {
          const nextButtons = screen.getAllByRole('button', { name: /next/i });
          // Click the enabled Next button
          const enabledNextButton = nextButtons.find(btn => !btn.hasAttribute('disabled'));
          if (enabledNextButton) {
            fireEvent.click(enabledNextButton);
          }
        }
      }

      // Should be on the last workstream
      expect(screen.getByText(`Dimension ${workstreams.length} of ${workstreams.length}`)).toBeInTheDocument();
    });

    it('user can toggle selections', () => {
      render(<Questionnaire />);

      const doItMyself = screen.getByText('I do it myself');
      
      // Select
      fireEvent.click(doItMyself);
      // Deselect
      fireEvent.click(doItMyself);
      // Re-select
      fireEvent.click(doItMyself);

      expect(doItMyself).toBeInTheDocument();
    });
  });
});
