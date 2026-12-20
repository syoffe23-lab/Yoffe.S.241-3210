<script setup lang="ts">
import { ref, computed } from 'vue';
import { complementary, analogous, triadic } from '../utils/harmonies';
import { hexToRgb, hexToHsl } from '../utils/colors';
import { isValidHex } from '../utils/validation';
import ColorCard from '../components/ColorCard.vue';

const hex = ref('#ff0000');

const valid = computed(() => isValidHex(hex.value));

const harmonies = computed(() => {
    if (!valid.value) {
        return [];
    }

    return [
        {
            name: 'Дополнительная палитра',
            colors: complementary(hex.value)
        },
        {
            name: 'Аналогичная палитра',
            colors: analogous(hex.value)
        },
        {
            name: 'Триадная палитра',
            colors: triadic(hex.value)
        }
    ];
});

function rgbText(hex: string): string {
    const rgb = hexToRgb(hex);

    return `RGB(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

function hslText(hex: string): string {
    const hsl = hexToHsl(hex);

    return `HSL(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
}
</script>

<template>
    <h1>Цветовые гармонии</h1>

    <label>
        Выберите исходный цвет
        <input v-model="hex" type="color">
    </label>

    <label>
        HEX
        <input v-model="hex" type="text">
    </label>

    <p v-if="!valid" class="error">
        Введите корректный HEX-код
    </p>

    <section
        v-for="harmony in harmonies"
        :key="harmony.name"
    >
        <h2>{{ harmony.name }}</h2>

        <div class="colors">
            <ColorCard
                v-for="(color, index) in harmony.colors"
                :key="index"
                :hex="color"
            >
                <p>{{ rgbText(color) }}</p>
                <p>{{ hslText(color) }}</p>
            </ColorCard>
        </div>
    </section>
</template>

<style scoped>
.colors {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
}

section {
    margin-top: 25px;
}

label {
    margin-bottom: 15px;
}
</style>