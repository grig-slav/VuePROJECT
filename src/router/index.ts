import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import BookingsView from '@/views/BookingsView.vue'
import BookingDetailsView from '@/views/BookingDetailsView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/bookings',
    name: 'bookings',
    component: BookingsView,
  },
  {
    path: '/bookings/:id',
    name: 'booking-details',
    component: BookingDetailsView,
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'home' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
