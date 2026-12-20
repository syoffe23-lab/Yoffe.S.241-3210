<script setup lang="ts">
defineProps<{
    hex: string;
}>();
</script>

<template>
    <article class="color-card">
        <div
            class="preview"
            :style="{ backgroundColor: hex }"
        ></div>

        <p>{{ hex.toUpperCase() }}</p>

        <slot />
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
</style>