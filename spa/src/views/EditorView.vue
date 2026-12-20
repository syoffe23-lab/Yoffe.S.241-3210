<script setup lang="ts">
import { shallowRef, shallowReactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { Color, ColorPalette } from '../types/color';
import { getPalettes, createPalette, updatePalette } from '../api/palettes';
import { rgbToHex, hslToHex, hexToRgb, hexToHsl } from '../utils/colors';
import { isValidHex, isValidRgb, isValidHsl } from '../utils/validation';

const route = useRoute();
const router = useRouter();

const name = ref('');
const colors = shallowRef<Color[]>([]);
const editingId = ref<string | null>(null);
const loading = ref(false);
const saving = ref(false);
const error = ref('');
const colorError = ref('');

const form = shallowReactive({
    format: 'HEX',
    hex: '#ff0000',
    r: '255',
    g: '0',
    b: '0',
    h: '0',
    s: '100',
    l: '50'
});

function getHex(): string | null {
    if (form.format === 'HEX') {
        return isValidHex(form.hex) ? form.hex : null;
    }

    if (form.format === 'RGB') {
        if ([form.r, form.g, form.b].some(v => !v.trim())) {
            return null;
        }

        const rgb = {
            r: Number(form.r),
            g: Number(form.g),
            b: Number(form.b)
        };

        return isValidRgb(rgb) ? rgbToHex(rgb) : null;
    }

    if ([form.h, form.s, form.l].some(v => !v.trim())) {
        return null;
    }

    const hsl = {
        h: Number(form.h),
        s: Number(form.s),
        l: Number(form.l)
    };

    return isValidHsl(hsl) ? hslToHex(hsl) : null;
}

function addColor() {
    colorError.value = '';

    const hex = getHex();

    if (hex === null) {
        colorError.value = 'Введите корректные координаты цвета';
        return;
    }

    if (editingId.value !== null) {
        colors.value = colors.value.map(color =>
            color.id === editingId.value
                ? { ...color, hex }
                : color
        );

        editingId.value = null;
    } else {
        colors.value = [
            ...colors.value,
            { id: crypto.randomUUID(), hex }
        ];
    }
}

function editColor(color: Color) {
    const rgb = hexToRgb(color.hex);
    const hsl = hexToHsl(color.hex);

    editingId.value = color.id;
    form.hex = color.hex;

    form.r = String(rgb.r);
    form.g = String(rgb.g);
    form.b = String(rgb.b);

    form.h = String(hsl.h);
    form.s = String(hsl.s);
    form.l = String(hsl.l);

    colorError.value = '';
}

function removeColor(id: string) {
    colors.value = colors.value.filter(color => color.id !== id);

    if (editingId.value === id) {
        editingId.value = null;
    }
}

async function loadPalette() {
    name.value = '';
    colors.value = [];
    editingId.value = null;
    error.value = '';
    colorError.value = '';

    const id = route.params.id;

    if (!id) {
        return;
    }

    loading.value = true;

    try {
        const palettes = await getPalettes();
        const palette = palettes.find(p => p.id === id);

        if (!palette) {
            throw new Error('Палитра не найдена');
        }

        name.value = palette.name;
        colors.value = palette.colors;
    } catch (e) {
        error.value = e instanceof Error
            ? e.message
            : 'Ошибка загрузки палитры';
    } finally {
        loading.value = false;
    }
}

async function savePalette() {
    error.value = '';

    if (!name.value.trim()) {
        error.value = 'Введите название палитры';
        return;
    }

    if (colors.value.length === 0) {
        error.value = 'Добавьте хотя бы один цвет';
        return;
    }

    saving.value = true;

    const palette: ColorPalette = {
        id: String(route.params.id || crypto.randomUUID()),
        name: name.value.trim(),
        colors: [...colors.value]
    };

    try {
        if (route.params.id) {
            await updatePalette(palette);
        } else {
            await createPalette(palette);
        }

        await router.push('/');
    } catch {
        error.value = 'Не удалось сохранить палитру';
    } finally {
        saving.value = false;
    }
}

watch(() => route.params.id, loadPalette, { immediate: true });
</script>

<template>
    <h1>Редактор палитры</h1>

    <p v-if="loading">Загрузка...</p>

    <div v-else>
        <label>
            Название палитры
            <input v-model="name" type="text">
        </label>

        <h2>Добавление цвета</h2>

        <label>
            Формат цвета
            <select v-model="form.format">
                <option>HEX</option>
                <option>RGB</option>
                <option>HSL</option>
            </select>
        </label>

        <div v-if="form.format === 'HEX'" class="fields">
            <label>
                HEX
                <input v-model="form.hex" type="text">
            </label>
        </div>

        <div v-else-if="form.format === 'RGB'" class="fields">
            <label>
                R
                <input v-model="form.r" type="text" inputmode="numeric">
            </label>

            <label>
                G
                <input v-model="form.g" type="text" inputmode="numeric">
            </label>

            <label>
                B
                <input v-model="form.b" type="text" inputmode="numeric">
            </label>
        </div>

        <div v-else class="fields">
            <label>
                H
                <input v-model="form.h" type="text" inputmode="decimal">
            </label>

            <label>
                S
                <input v-model="form.s" type="text" inputmode="decimal">
            </label>

            <label>
                L
                <input v-model="form.l" type="text" inputmode="decimal">
            </label>
        </div>

        <p v-if="colorError" class="error">{{ colorError }}</p>

        <button @click="addColor">
            {{ editingId ? 'Применить изменения' : 'Добавить цвет' }}
        </button>

        <h2>Цвета палитры</h2>

        <p v-if="colors.length === 0">Цветов пока нет</p>

        <div class="color-list">
            <article
                v-for="color in colors"
                :key="color.id"
                class="color-card"
            >
                <div
                    class="preview"
                    :style="{ backgroundColor: color.hex }"
                ></div>

                <p>{{ color.hex }}</p>

                <button @click="editColor(color)">
                    Изменить
                </button>

                <button @click="removeColor(color.id)">
                    Удалить
                </button>
            </article>
        </div>

        <p v-if="error" class="error">{{ error }}</p>

        <button :disabled="saving" @click="savePalette">
            {{ saving ? 'Сохранение...' : 'Сохранить палитру' }}
        </button>
    </div>
</template>

<style scoped>
.fields {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin: 15px 0;
}

.fields input {
    width: 120px;
}

.color-list {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin-bottom: 20px;
}

.color-card {
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 12px;
}

.preview {
    height: 90px;
    border-radius: 5px;
}

.color-card button {
    margin-right: 5px;
}
</style>