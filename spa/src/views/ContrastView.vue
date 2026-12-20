<script setup lang="ts">
import { ref, computed } from 'vue';
import { calculateContrast } from '../utils/contrast';
import { isValidHex } from '../utils/validation';

const foreground = ref('#000000');
const background = ref('#ffffff');

const result = computed(() => {
    if (!isValidHex(foreground.value) ||
        !isValidHex(background.value)) {
        return null;
    }

    return calculateContrast(
        foreground.value,
        background.value
    );
});
</script>

<template>
    <h1>Проверка доступности</h1>

    <div class="fields">
        <div>
            <label>
                Цвет текста
                <input v-model="foreground" type="color">
            </label>

            <input v-model="foreground" type="text">
        </div>

        <div>
            <label>
                Цвет фона
                <input v-model="background" type="color">
            </label>

            <input v-model="background" type="text">
        </div>
    </div>

    <div v-if="result">
        <div
            class="preview"
            :style="{
                color: foreground,
                backgroundColor: background
            }"
        >
            Пример текста на выбранном фоне
        </div>

        <h2>
            Коэффициент контрастности:
            {{ result.ratio.toFixed(2) }}:1
        </h2>

        <p :class="result.wcagAA ? 'success' : 'error'">
            WCAG AA:
            {{ result.wcagAA ? 'Соответствует' : 'Не соответствует' }}
        </p>

        <p :class="result.wcagAAA ? 'success' : 'error'">
            WCAG AAA:
            {{ result.wcagAAA ? 'Соответствует' : 'Не соответствует' }}
        </p>
    </div>

    <p v-else class="error">
        Введите корректные HEX-коды
    </p>
</template>

<style scoped>
.fields {
    display: flex;
    flex-wrap: wrap;
    gap: 25px;
    margin-bottom: 20px;
}

.preview {
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 40px;
    text-align: center;
    font-size: 20px;
}

.success {
    color: #15803d;
    font-weight: bold;
}
</style>