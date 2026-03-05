import { describe, it, expect } from 'vitest';
import { workstreams, answers, presets, colorPalettes } from '../app/data';

describe('Data Module', () => {
  describe('workstreams', () => {
    it('should have exactly 10 workstreams', () => {
      expect(workstreams).toHaveLength(10);
    });

    it('should have sequential IDs from 1 to 10', () => {
      const ids = workstreams.map((w) => w.id);
      expect(ids).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    it('each workstream should have required properties', () => {
      workstreams.forEach((ws) => {
        expect(ws).toHaveProperty('id');
        expect(ws).toHaveProperty('title');
        expect(ws).toHaveProperty('shortTitle');
        expect(ws).toHaveProperty('description');
        expect(typeof ws.id).toBe('number');
        expect(typeof ws.title).toBe('string');
        expect(ws.title.length).toBeGreaterThan(0);
      });
    });

    it('should include expected workstream titles', () => {
      const titles = workstreams.map((w) => w.title);
      expect(titles).toContain('Customer Research');
      expect(titles).toContain('Product Artifacts');
      expect(titles).toContain('Engineering');
      expect(titles).toContain('User Experience & Design');
      expect(titles).toContain('Data Analysis');
    });
  });

  describe('answers', () => {
    it('should have exactly 4 answer options', () => {
      expect(answers).toHaveLength(4);
    });

    it('should have levels 3, 2, 1, and 0', () => {
      const levels = answers.map((a) => a.level);
      expect(levels).toContain(3);
      expect(levels).toContain(2);
      expect(levels).toContain(1);
      expect(levels).toContain(0);
    });

    it('each answer should have required properties', () => {
      answers.forEach((ans) => {
        expect(ans).toHaveProperty('id');
        expect(ans).toHaveProperty('text');
        expect(ans).toHaveProperty('level');
        expect(ans).toHaveProperty('label');
      });
    });

    it('level 3 should be "I do it myself" (Individual Contributor)', () => {
      const level3 = answers.find((a) => a.level === 3);
      expect(level3?.text).toBe('I do it myself');
      expect(level3?.label).toBe('Individual Contributor');
    });

    it('level 0 should be "I don\'t oversee this area" (No Oversight)', () => {
      const level0 = answers.find((a) => a.level === 0);
      expect(level0?.text).toBe("I don't oversee this area");
      expect(level0?.label).toBe('No Oversight');
    });
  });

  describe('presets', () => {
    it('should have at least 3 presets', () => {
      expect(presets.length).toBeGreaterThanOrEqual(3);
    });

    it('each preset should have name, description, and data', () => {
      presets.forEach((preset) => {
        expect(preset).toHaveProperty('name');
        expect(preset).toHaveProperty('description');
        expect(preset).toHaveProperty('data');
      });
    });

    it('preset data should cover all 10 workstreams', () => {
      presets.forEach((preset) => {
        const dataKeys = Object.keys(preset.data).map(Number);
        expect(dataKeys).toHaveLength(10);
        for (let i = 1; i <= 10; i++) {
          expect(dataKeys).toContain(i);
        }
      });
    });

    it('preset data values should be valid levels (0-3)', () => {
      presets.forEach((preset) => {
        Object.values(preset.data).forEach((value) => {
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(3);
        });
      });
    });

    it('One-Person Startup preset should have all values as 3', () => {
      const startupPreset = presets.find((p) => p.name.includes('Startup'));
      expect(startupPreset).toBeDefined();
      if (startupPreset) {
        Object.values(startupPreset.data).forEach((value) => {
          expect(value).toBe(3);
        });
      }
    });
  });

  describe('colorPalettes', () => {
    it('should have multiple color palettes', () => {
      expect(colorPalettes.length).toBeGreaterThan(0);
    });

    it('each palette should have name and 3 color levels', () => {
      colorPalettes.forEach((palette) => {
        expect(palette).toHaveProperty('name');
        expect(palette).toHaveProperty('colors');
        expect(palette.colors).toHaveProperty('1');
        expect(palette.colors).toHaveProperty('2');
        expect(palette.colors).toHaveProperty('3');
      });
    });

    it('colors should be valid hex color codes', () => {
      const hexColorRegex = /^#[0-9A-Fa-f]{6}$/;
      colorPalettes.forEach((palette) => {
        expect(palette.colors[1]).toMatch(hexColorRegex);
        expect(palette.colors[2]).toMatch(hexColorRegex);
        expect(palette.colors[3]).toMatch(hexColorRegex);
      });
    });

    it('should include expected palette names', () => {
      const names = colorPalettes.map((p) => p.name);
      expect(names).toContain('Berry');
      expect(names).toContain('Ocean');
    });
  });
});
