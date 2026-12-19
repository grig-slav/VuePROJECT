<template>
  <v-app>
    <v-app-bar color="blue-darken-2">
      <v-app-bar-title>Бронирование кабинетов</v-app-bar-title>

      <v-btn to="/">Главная</v-btn>
      <v-btn to="/bookings">Бронирования</v-btn>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>
