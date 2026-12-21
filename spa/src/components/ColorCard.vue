<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
    hex: string;
    editable?: boolean;
}>();

const emit = defineEmits<{
    edit: [];
    remove: [];
}>();

const formattedHex = computed(() => props.hex.toUpperCase());
</script>

<template>
    <article class="color-card">
        <div class="preview" :style="{ backgroundColor: hex }"></div>
        <p>{{ formattedHex }}</p>

        <slot />

        <div v-if="editable">
            <button @click="emit('edit')">Изменить</button>
            <button @click="emit('remove')">Удалить</button>
        </div>
    </article>
</template>

<style scoped>
.color-card {
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 12px;
    min-width: 150px;
}

.preview {
    height: 100px;
    border-radius: 5px;
    border: 1px solid #ddd;
}

button {
    margin-right: 5px;
}
</style>