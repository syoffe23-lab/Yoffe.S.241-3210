import { describe, it, expect } from 'vitest';
import { calculateContrast } from '../../src/utils/contrast';

describe('Расчёт контрастности', () => {
    it('Определяет максимальную контрастность', () => {
        const first = '#000000';
        const second = '#ffffff';

        const result = calculateContrast(first, second);

        expect(result.ratio).toBeCloseTo(21);
        expect(result.wcagAA).toBe(true);
        expect(result.wcagAAA).toBe(true);
    });

    it('Определяет минимальную контрастность', () => {
        const first = '#ffffff';
        const second = '#ffffff';

        const result = calculateContrast(first, second);

        expect(result.ratio).toBe(1);
        expect(result.wcagAA).toBe(false);
        expect(result.wcagAAA).toBe(false);
    });

    it('Определяет соответствие AA, но не AAA', () => {
        const first = '#767676';
        const second = '#ffffff';

        const result = calculateContrast(first, second);

        expect(result.wcagAA).toBe(true);
        expect(result.wcagAAA).toBe(false);
    });

    it('Определяет контрастность ниже порога AA', () => {
        const first = '#777777';
        const second = '#ffffff';

        const result = calculateContrast(first, second);

        expect(result.ratio).toBeLessThan(4.5);
        expect(result.wcagAA).toBe(false);
        expect(result.wcagAAA).toBe(false);
    });
});