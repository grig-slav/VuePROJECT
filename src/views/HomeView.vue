<script setup lang="ts">
import { useBookingStore } from '@/stores/bookingStore'

const bookingStore = useBookingStore()
</script>

<template>
  <v-container>
    <h1 class="text-h4 mb-4">Главная страница</h1>

    <p class="mb-4">
      Приложение для просмотра и создания бронирований кабинетов.
    </p>

    <v-card max-width="400" class="pa-4">
      <v-card-title>Всего бронирований</v-card-title>
      <v-card-text class="text-h3">
        {{ bookingStore.totalBookings }}
      </v-card-text>
    </v-card>
  </v-container>
</template>
