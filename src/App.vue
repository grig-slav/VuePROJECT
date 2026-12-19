<template>
  <v-app>
    <v-app-bar class="app-topbar" height="76" flat>
      <v-container class="page-container d-flex align-center justify-space-between py-0">
        <RouterLink to="/" class="brand-link">
          <span class="brand-mark">
            <v-icon icon="mdi-calendar-check-outline" size="25" />
          </span>
          <span class="brand-copy">
            <strong>Кабинеты</strong>
            <small>простое бронирование</small>
          </span>
        </RouterLink>

        <nav class="d-flex align-center ga-1 ga-sm-3" aria-label="Основная навигация">
          <v-btn
            :to="{ name: 'home' }"
            variant="text"
            rounded="lg"
            prepend-icon="mdi-home-variant-outline"
            class="nav-button"
          >
            Главная
          </v-btn>
          <v-btn
            :to="{ name: 'bookings' }"
            variant="text"
            rounded="lg"
            prepend-icon="mdi-calendar-month-outline"
            class="nav-button"
          >
            Бронирования
          </v-btn>
        </nav>
      </v-container>
    </v-app-bar>

    <v-main class="app-main">
      <router-view />
    </v-main>

    <v-footer class="app-footer" border>
      <v-container class="page-container d-flex flex-wrap align-center justify-space-between py-3">
        <span>Система бронирования кабинетов</span>
        <span class="footer-muted">Vue 3 · TypeScript · Vuetify · Pinia</span>
      </v-container>
    </v-footer>
  </v-app>
</template>
