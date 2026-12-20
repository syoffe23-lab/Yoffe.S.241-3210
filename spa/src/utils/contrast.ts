import { hexToRgb } from './colors';
import type { ContrastResult } from '../types/color';

function linearize(value: number): number {
    const channel = value / 255;

    return channel <= 0.04045
        ? channel / 12.92
        : Math.pow((channel + 0.055) / 1.055, 2.4);
}

function luminance(hex: string): number {
    const rgb = hexToRgb(hex);

    return 0.2126 * linearize(rgb.r) +
           0.7152 * linearize(rgb.g) +
           0.0722 * linearize(rgb.b);
}

export function calculateContrast(
    first: string,
    second: string
): ContrastResult {
    const l1 = luminance(first);
    const l2 = luminance(second);

    const ratio = (Math.max(l1, l2) + 0.05) /
                  (Math.min(l1, l2) + 0.05);

    return {
        ratio,
        wcagAA: ratio >= 4.5,
        wcagAAA: ratio >= 7
    };
}