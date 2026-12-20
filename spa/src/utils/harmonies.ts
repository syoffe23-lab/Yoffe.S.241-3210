import { hexToHsl, hslToHex } from './colors';

function shiftHue(hex: string, degrees: number): string {
    const hsl = hexToHsl(hex);

    return hslToHex({
        ...hsl,
        h: (hsl.h + degrees + 360) % 360
    });
}

export function complementary(hex: string): string[] {
    return [hex, shiftHue(hex, 180)];
}

export function analogous(hex: string): string[] {
    return [shiftHue(hex, -30), hex, shiftHue(hex, 30)];
}

export function triadic(hex: string): string[] {
    return [hex, shiftHue(hex, 120), shiftHue(hex, 240)];
}