import { describe, it, expect } from 'vitest';
import {
    isValidHex,
    isValidRgb,
    isValidHsl
} from '../../src/utils/validation';

describe('Валидация цветов', () => {
    it.each([
        ['#ff0000', true],
        ['#ABCDEF', true],
        ['#000000', true],
        ['#ffffff', true],
        ['ff0000', false],
        ['#123', false],
        ['#gg0000', false],
        ['', false]
    ])('Проверяет HEX %s', (hex, expected) => {
        const result = isValidHex(hex);

        expect(result).toBe(expected);
    });

    it.each([
        [{ r: 255, g: 128, b: 0 }, true],
        [{ r: 0, g: 0, b: 0 }, true],
        [{ r: 255, g: 255, b: 255 }, true],
        [{ r: 256, g: 0, b: 0 }, false],
        [{ r: -1, g: 0, b: 0 }, false],
        [{ r: 10.5, g: 0, b: 0 }, false]
    ])('Проверяет RGB %j', (rgb, expected) => {
        const result = isValidRgb(rgb);

        expect(result).toBe(expected);
    });

    it.each([
        [{ h: 180, s: 50, l: 50 }, true],
        [{ h: 0, s: 0, l: 0 }, true],
        [{ h: 360, s: 100, l: 100 }, true],
        [{ h: 361, s: 50, l: 50 }, false],
        [{ h: -1, s: 50, l: 50 }, false],
        [{ h: 180, s: 101, l: 50 }, false],
        [{ h: 180, s: 50, l: -1 }, false]
    ])('Проверяет HSL %j', (hsl, expected) => {
        const result = isValidHsl(hsl);

        expect(result).toBe(expected);
    });
});