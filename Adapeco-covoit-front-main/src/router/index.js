import { createRouter, createWebHashHistory } from 'vue-router'
import Profile from '@/views/Profile.vue'
import Register from '@/views/Register.vue'
import Login from '@/views/Login.vue'
import Trajet from '@/views/Trajet.vue'
import Groupe from '@/views/Groupe.vue'
import Messages from '@/views/Messages.vue'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'homeview',
    component: HomeView
  },
  {
    path: '/profile',
    name: 'profile',
    component: Profile
  },
  {
    path: '/register',
    name: 'register',
    component: Register
  },
  {
    path: '/login',
    name: 'login',
    component: Login
  },
  {
    path:'/trajet',
    name: 'trajet',
    component: Trajet
  },
  {
    path:'/groupe',
    name: 'groupe',
    component: Groupe
  },
  {
    path: "/message",
    name: "message",
    component: Messages
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
