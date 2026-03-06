import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { AppProvider, useAppContext } from '../app/context';
import { colorPalettes, workstreams, presets } from '../app/data';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <AppProvider>{children}</AppProvider>
);

describe('AppContext', () => {
  describe('useAppContext', () => {
    it('throws error when used outside AppProvider', () => {
      // Suppress console.error for this test
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => {
        renderHook(() => useAppContext());
      }).toThrow('useAppContext must be used within an AppProvider');

      consoleSpy.mockRestore();
    });

    it('provides default values', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      expect(result.current.answers).toEqual({});
      expect(result.current.activeColorIndex).toBe(0);
      expect(result.current.activeColors).toEqual(colorPalettes[0].colors);
      expect(result.current.progress).toBe(0);
    });
  });

  describe('handleUpdate', () => {
    it('updates answers for a specific question', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.handleUpdate(1, [3]);
      });

      expect(result.current.answers[1]).toEqual([3]);
    });

    it('allows multiple levels per question', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.handleUpdate(1, [3, 2]);
      });

      expect(result.current.answers[1]).toEqual([3, 2]);
    });

    it('replaces previous answer for same question', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.handleUpdate(1, [3]);
      });
      act(() => {
        result.current.handleUpdate(1, [2, 1]);
      });

      expect(result.current.answers[1]).toEqual([2, 1]);
    });
  });

  describe('progress', () => {
    it('starts at 0%', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });
      expect(result.current.progress).toBe(0);
    });

    it('calculates progress correctly for partial answers', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      // Answer 5 out of 10 questions
      act(() => {
        for (let i = 1; i <= 5; i++) {
          result.current.handleUpdate(i, [3]);
        }
      });

      expect(result.current.progress).toBe(50);
    });

    it('reaches 100% when all questions are answered', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        workstreams.forEach((ws) => {
          result.current.handleUpdate(ws.id, [3]);
        });
      });

      expect(result.current.progress).toBe(100);
    });
  });

  describe('setActiveColorIndex', () => {
    it('changes the active color palette', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.setActiveColorIndex(2);
      });

      expect(result.current.activeColorIndex).toBe(2);
      expect(result.current.activeColors).toEqual(colorPalettes[2].colors);
    });
  });

  describe('applyPreset', () => {
    it('applies preset data to answers', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });
      const testPreset = presets[0].data;

      act(() => {
        result.current.applyPreset(testPreset);
      });

      // Check that all workstreams have answers
      Object.keys(testPreset).forEach((key) => {
        const wsId = Number(key);
        const expectedLevel = testPreset[wsId as keyof typeof testPreset];
        if (expectedLevel === 0) {
          expect(result.current.answers[wsId]).toEqual([]);
        } else {
          expect(result.current.answers[wsId]).toEqual([expectedLevel]);
        }
      });
    });

    it('sets empty array for level 0 (no oversight)', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });
      const presetWithZero = { 1: 0, 2: 3, 3: 2, 4: 1, 5: 0, 6: 3, 7: 2, 8: 1, 9: 0, 10: 3 };

      act(() => {
        result.current.applyPreset(presetWithZero);
      });

      expect(result.current.answers[1]).toEqual([]);
      expect(result.current.answers[5]).toEqual([]);
      expect(result.current.answers[9]).toEqual([]);
      expect(result.current.answers[2]).toEqual([3]);
    });
  });

  describe('applyBalancedPreset', () => {
    it('applies a balanced mix of answers', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.applyBalancedPreset();
      });

      // Should have answers for all workstreams
      expect(Object.keys(result.current.answers).length).toBe(workstreams.length);

      // Check that each workstream has at least one level selected
      workstreams.forEach((ws) => {
        expect(result.current.answers[ws.id]).toBeDefined();
        expect(result.current.answers[ws.id].length).toBeGreaterThan(0);
      });
    });
  });

  describe('handleClear', () => {
    it('clears all answers', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      // First add some answers
      act(() => {
        result.current.handleUpdate(1, [3]);
        result.current.handleUpdate(2, [2, 1]);
      });

      expect(Object.keys(result.current.answers).length).toBeGreaterThan(0);

      // Then clear
      act(() => {
        result.current.handleClear();
      });

      expect(result.current.answers).toEqual({});
      expect(result.current.progress).toBe(0);
    });
  });

  describe('chartTitle', () => {
    it('provides default chart title', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      expect(result.current.chartTitle).toBe("My PM Daisy");
    });

    it('allows setting chart title', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.setChartTitle("Custom Title");
      });

      expect(result.current.chartTitle).toBe("Custom Title");
    });

    it('allows empty chart title', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.setChartTitle("");
      });

      expect(result.current.chartTitle).toBe("");
    });
  });
});
