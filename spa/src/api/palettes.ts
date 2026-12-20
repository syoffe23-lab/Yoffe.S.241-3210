import type { ColorPalette } from '../types/color';

const apiUrl = 'http://localhost:3000/palettes';

export async function getPalettes(): Promise<ColorPalette[]> {
    const response = await fetch(apiUrl);

    if (!response.ok) {
        throw new Error('Не удалось загрузить палитры');
    }

    return response.json();
}

export async function createPalette(
    palette: ColorPalette
): Promise<ColorPalette> {
    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(palette)
    });

    if (!response.ok) {
        throw new Error('Не удалось создать палитру');
    }

    return response.json();
}

export async function updatePalette(
    palette: ColorPalette
): Promise<ColorPalette> {
    const response = await fetch(`${apiUrl}/${palette.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(palette)
    });

    if (!response.ok) {
        throw new Error('Не удалось обновить палитру');
    }

    return response.json();
}

export async function deletePalette(id: string): Promise<void> {
    const response = await fetch(`${apiUrl}/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error('Не удалось удалить палитру');
    }
}