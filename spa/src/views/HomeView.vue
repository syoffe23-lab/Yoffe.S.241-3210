<script setup lang="ts">
import { shallowRef, ref, onMounted, computed } from 'vue';
import { RouterLink } from 'vue-router';
import type { ColorPalette } from '../types/color';
import { getPalettes, deletePalette } from '../api/palettes';

const palettes = shallowRef<ColorPalette[]>([]);
const loading = ref(false);
const error = ref('');

const totalColors = computed(() =>
    palettes.value.reduce(
        (total, palette) => total + palette.colors.length,
        0
    )
);

async function loadPalettes() {
    loading.value = true;
    error.value = '';

    try {
        palettes.value = await getPalettes();
    } catch {
        error.value = 'Не удалось загрузить палитры';
    } finally {
        loading.value = false;
    }
}

async function removePalette(id: string) {
    error.value = '';

    try {
        await deletePalette(id);

        palettes.value = palettes.value.filter(
            palette => palette.id !== id
        );
    } catch {
        error.value = 'Не удалось удалить палитру';
    }
}

onMounted(loadPalettes);
</script>

<template>
    <h1>Мои палитры</h1>

    <p>Количество палитр: {{ palettes.length }}</p>
    <p>Всего цветов: {{ totalColors }}</p>

    <RouterLink to="/editor">Создать палитру</RouterLink>

    <p v-if="error" class="error">{{ error }}</p>

    <p v-if="loading">Загрузка...</p>

    <p v-else-if="!error && palettes.length === 0">
        Сохранённых палитр пока нет
    </p>

    <div v-else class="palettes">
        <article
            v-for="palette in palettes"
            :key="palette.id"
            class="palette"
        >
            <h2>{{ palette.name }}</h2>

            <div class="colors">
                <div
                    v-for="color in palette.colors"
                    :key="color.id"
                    :style="{ backgroundColor: color.hex }"
                    class="color"
                ></div>
            </div>

            <RouterLink :to="`/editor/${palette.id}`">
                Редактировать
            </RouterLink>

            <button @click="removePalette(palette.id)">
                Удалить
            </button>
        </article>
    </div>
</template>

<style scoped>
.palettes {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.palette {
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 15px;
}

.colors {
    display: flex;
    margin-bottom: 15px;
}

.color {
    flex: 1;
    height: 70px;
}

button {
    margin-left: 15px;
}
</style>