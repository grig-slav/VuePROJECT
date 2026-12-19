<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBookingStore } from '@/stores/bookingStore'

const bookingStore = useBookingStore()
const route = useRoute()
const router = useRouter()

const name = ref('')
const room = ref(101)
const time = ref('')
const purpose = ref('')

const rooms = [101, 102, 103]
const filters = ['Все', '101', '102', '103']

const filteredBookings = computed(() => {
  const room = route.query.room

  if (!room) {
    return bookingStore.bookings
  }

  return bookingStore.bookings.filter(
    booking => String(booking.room) === String(room)
  )
})

function addBooking() {
  if (!name.value || !time.value || !purpose.value) {
    return
  }

  bookingStore.addBooking(
    name.value,
    room.value,
    time.value,
    purpose.value
  )

  name.value = ''
  room.value = 101
  time.value = ''
  purpose.value = ''
}

function selectRoom(room: string) {
  if (room === 'Все') {
    router.push({ name: 'bookings' })
  } else {
    router.push({
      name: 'bookings',
      query: { room: room }
    })
  }
}
</script>

<template>
  <v-container>
    <h1 class="text-h4 mb-4">Бронирования</h1>

    <v-card class="pa-4 mb-6" max-width="600">
      <v-card-title>Добавить бронирование</v-card-title>
      <v-card-text>
        <v-text-field
          v-model="name"
          label="Имя пользователя"
        />

        <v-select
          v-model="room"
          :items="rooms"
          label="Номер кабинета"
        />

        <v-text-field
          v-model="time"
          label="Дата и время"
          type="datetime-local"
        />

        <v-text-field
          v-model="purpose"
          label="Цель бронирования"
        />

        <v-btn color="primary" @click="addBooking">
          Добавить
        </v-btn>
      </v-card-text>
    </v-card>

    <h2 class="text-h5 mb-3">Фильтр по кабинету</h2>

    <div class="mb-4">
      <v-btn
        v-for="filter in filters"
        :key="filter"
        class="mr-2 mb-2"
        @click="selectRoom(filter)"
      >
        {{ filter }}
      </v-btn>
    </div>

    <v-row>
      <v-col
        v-for="booking in filteredBookings"
        :key="booking.id"
        cols="12"
        md="6"
      >
        <v-card class="pa-3">
          <v-card-title>{{ booking.name }}</v-card-title>

          <v-card-text>
            <p>Кабинет: {{ booking.room }}</p>
            <p>Время: {{ booking.time }}</p>
            <p>Цель: {{ booking.purpose }}</p>
          </v-card-text>

          <v-card-actions>
            <v-btn
              color="primary"
              :to="{ name: 'booking', params: { id: booking.id } }"
            >
              Подробнее
            </v-btn>

            <v-btn
              color="red"
              @click="bookingStore.deleteBooking(booking.id)"
            >
              Удалить
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <p v-if="filteredBookings.length === 0">
      Бронирований нет.
    </p>
  </v-container>
</template>
