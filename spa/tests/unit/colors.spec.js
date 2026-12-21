import { describe, it, expect } from 'vitest';
import {
    hexToRgb,
    rgbToHex,
    rgbToHsl,
    hslToRgb,
    hexToHsl,
    hslToHex
} from '../../src/utils/colors';

describe('Преобразование цветов', () => {
    it('Преобразует HEX в RGB', () => {
        const hex = '#ff8000';

        const result = hexToRgb(hex);

        expect(result).toEqual({ r: 255, g: 128, b: 0 });
    });

    it('Преобразует RGB в HEX', () => {
        const rgb = { r: 255, g: 128, b: 0 };

        const result = rgbToHex(rgb);

        expect(result).toBe('#ff8000');
    });

    it('Преобразует RGB в HSL', () => {
        const rgb = { r: 255, g: 0, b: 0 };

        const result = rgbToHsl(rgb);

        expect(result).toEqual({ h: 0, s: 100, l: 50 });
    });

    it('Преобразует HSL в RGB', () => {
        const hsl = { h: 120, s: 100, l: 50 };

        const result = hslToRgb(hsl);

        expect(result).toEqual({ r: 0, g: 255, b: 0 });
    });

    it('Преобразует HEX в HSL', () => {
        const hex = '#0000ff';

        const result = hexToHsl(hex);

        expect(result).toEqual({ h: 240, s: 100, l: 50 });
    });

    it('Преобразует HSL в HEX', () => {
        const hsl = { h: 240, s: 100, l: 50 };

        const result = hslToHex(hsl);

        expect(result).toBe('#0000ff');
    });

    it('Корректно преобразует чёрный цвет', () => {
        const hex = '#000000';

        const result = hexToRgb(hex);

        expect(result).toEqual({ r: 0, g: 0, b: 0 });
    });

    it('Корректно преобразует белый цвет', () => {
        const hex = '#ffffff';

        const result = hexToRgb(hex);

        expect(result).toEqual({ r: 255, g: 255, b: 255 });
    });

    it('Корректно обрабатывает угол 360 градусов', () => {
        const hsl = { h: 360, s: 100, l: 50 };

        const result = hslToHex(hsl);

        expect(result).toBe('#ff0000');
    });
});