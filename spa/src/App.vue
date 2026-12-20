<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
    <header>
        <h2>Управление цветовыми палитрами</h2>

        <nav>
            <RouterLink to="/">Главная</RouterLink>
            <RouterLink to="/editor">Создать палитру</RouterLink>
            <RouterLink to="/harmonies">Цветовые гармонии</RouterLink>
            <RouterLink to="/contrast">Проверка доступности</RouterLink>
        </nav>
    </header>

    <main>
        <RouterView />
    </main>
</template>

<style>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #f3f4f6;
    color: #222;
}

header {
    background: #263445;
    color: white;
    padding: 20px 30px;
}

header h2 {
    margin-top: 0;
}

nav {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

nav a {
    color: white;
    text-decoration: none;
    padding: 10px 15px;
    border-radius: 5px;
}

nav a:hover {
    background: #405269;
}

nav .router-link-exact-active {
    background: #526984;
}

main {
    max-width: 1100px;
    margin: 25px auto;
    padding: 25px;
    background: white;
    border-radius: 10px;
}

main a {
    color: #245caa;
}

label {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
}

input,
select,
button {
    font: inherit;
}

input,
select {
    padding: 9px;
    border: 1px solid #aaa;
    border-radius: 5px;
    max-width: 100%;
}

input[type="color"] {
    width: 100px;
    height: 45px;
    padding: 3px;
    cursor: pointer;
}

button {
    background: #245caa;
    color: white;
    border: none;
    border-radius: 5px;
    padding: 9px 14px;
    cursor: pointer;
}

button:hover {
    background: #194784;
}

button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.error {
    color: #b91c1c;
    font-weight: bold;
}

@media (max-width: 600px) {
    main {
        margin: 10px;
        padding: 15px;
    }

    header {
        padding: 15px;
    }

    nav {
        flex-direction: column;
    }
}
</style>