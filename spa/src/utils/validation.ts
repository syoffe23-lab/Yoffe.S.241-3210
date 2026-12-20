import type { RGB, HSL } from '../types/color';

export function isValidHex(hex: string): boolean {
    return /^#[0-9a-fA-F]{6}$/.test(hex);
}

export function isValidRgb(rgb: RGB): boolean {
    return [rgb.r, rgb.g, rgb.b].every(
        value => Number.isInteger(value) && value >= 0 && value <= 255
    );
}

export function isValidHsl(hsl: HSL): boolean {
    return hsl.h >= 0 && hsl.h <= 360 &&
           hsl.s >= 0 && hsl.s <= 100 &&
           hsl.l >= 0 && hsl.l <= 100;
}