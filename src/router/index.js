
import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router'

import App from '@/App.vue';
import LoginView from '../components/LoginView.vue';
import Display from '../components/Display.vue';
import Create from '../components/Create.vue';
import Edit from '../components/Edit.vue';


const routes = [
  {
    path: '/display',
    name: 'Display',
    component: Display
  },
  {
    path: '/',
    name: 'LoginView',
    component: LoginView
  },
  {
    path: '/create',
    name: 'Create',
    component: Create
  },
  {
    path: '/edit/:id',
    name: 'Edit',
    component: Edit
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

createApp(App)
    .use(router)
    .mount('#app');

export default router
