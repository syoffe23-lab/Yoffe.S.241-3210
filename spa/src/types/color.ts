export type Color = {
    id: string;
    hex: string;
};

export type ColorPalette = {
    id: string;
    name: string;
    colors: Color[];
};

export type RGB = {
    r: number;
    g: number;
    b: number;
};

export type HSL = {
    h: number;
    s: number;
    l: number;
};

export type ContrastResult = {
    ratio: number;
    wcagAA: boolean;
    wcagAAA: boolean;
};