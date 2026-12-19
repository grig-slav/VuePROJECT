<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBookingStore } from '@/stores/bookingStore'

const route = useRoute()
const router = useRouter()
const bookingStore = useBookingStore()

const booking = computed(() => {
  const id = Number(route.params.id)

  return bookingStore.bookings.find(
    booking => booking.id === id
  )
})

const isEditing = ref(false)

const name = ref('')
const room = ref(101)
const time = ref('')
const purpose = ref('')

const rooms = [101, 102, 103]

function startEdit() {
  if (booking.value) {
    name.value = booking.value.name
    room.value = booking.value.room
    time.value = booking.value.time
    purpose.value = booking.value.purpose
    isEditing.value = true
  }
}

function saveEdit() {
  if (!booking.value) {
    return
  }

  bookingStore.editBooking(
    booking.value.id,
    name.value,
    room.value,
    time.value,
    purpose.value
  )

  isEditing.value = false
}

function goBack() {
  router.back()
}
</script>

<template>
  <v-container>
    <v-btn class="mb-4" @click="goBack">
      Назад
    </v-btn>

    <v-card v-if="booking && !isEditing" max-width="600" class="pa-3">
      <v-card-title>{{ booking.name }}</v-card-title>

      <v-card-text>
        <p>ID: {{ booking.id }}</p>
        <p>Кабинет: {{ booking.room }}</p>
        <p>Время: {{ booking.time }}</p>
        <p>Цель: {{ booking.purpose }}</p>
      </v-card-text>

      <v-card-actions>
        <v-btn color="primary" @click="startEdit">
          Редактировать
        </v-btn>
      </v-card-actions>
    </v-card>

    <v-card v-if="isEditing" max-width="600" class="pa-4">
      <v-card-title>Редактирование</v-card-title>
      <v-card-text>
        <v-text-field v-model="name" label="Имя" />
        <v-select v-model="room" :items="rooms" label="Кабинет" />
        <v-text-field v-model="time" type="datetime-local" label="Время" />
        <v-text-field v-model="purpose" label="Цель" />

        <v-btn color="primary" @click="saveEdit">
          Сохранить
        </v-btn>
        <v-btn @click="isEditing = false">
          Отмена
        </v-btn>
      </v-card-text>
    </v-card>

    <h2 v-if="!booking" class="text-h5">
      Бронирование не найдено
    </h2>
  </v-container>
</template>
