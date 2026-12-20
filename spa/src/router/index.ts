import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import EditorView from '../views/EditorView.vue';
import HarmoniesView from '../views/HarmoniesView.vue';
import ContrastView from '../views/ContrastView.vue';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', component: HomeView },
        { path: '/editor', component: EditorView },
        { path: '/editor/:id', component: EditorView },
        { path: '/harmonies', component: HarmoniesView },
        { path: '/contrast', component: ContrastView }
    ]
});

export default router;