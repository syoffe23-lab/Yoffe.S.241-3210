import { describe, it, expect } from 'vitest';
import {
    complementary,
    analogous,
    triadic
} from '../../src/utils/harmonies';

describe('Цветовые гармонии', () => {
    it('Создаёт комплементарную гармонию', () => {
        const hex = '#ff0000';

        const result = complementary(hex);

        expect(result).toEqual(['#ff0000', '#00ffff']);
    });

    it('Создаёт аналоговую гармонию', () => {
        const hex = '#ff0000';

        const result = analogous(hex);

        expect(result).toEqual([
            '#ff0080', '#ff0000', '#ff8000'
        ]);
    });

    it('Создаёт триадную гармонию', () => {
        const hex = '#ff0000';

        const result = triadic(hex);

        expect(result).toEqual([
            '#ff0000', '#00ff00', '#0000ff'
        ]);
    });

    it('Корректно обрабатывает переход через 360 градусов', () => {
        const hex = '#0000ff';

        const result = complementary(hex);

        expect(result).toEqual(['#0000ff', '#ffff00']);
    });

    it('Сохраняет чёрный цвет при построении триады', () => {
        const hex = '#000000';

        const result = triadic(hex);

        expect(result).toEqual([
            '#000000', '#000000', '#000000'
        ]);
    });
});