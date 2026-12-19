<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useBookingStore } from '@/stores/bookingStore'
import { formatDateTime } from '@/utils/date'
import type { BookingDraft, RoomNumber } from '@/types/booking'

const route = useRoute()
const router = useRouter()
const bookingStore = useBookingStore()

const booking = computed(() => {
  const id = Number(route.params.id)
  return bookingStore.bookings.find((item) => item.id === id)
})

const isEditing = ref(false)
const roomOptions: RoomNumber[] = [101, 102, 103]
const draft = ref<BookingDraft>({
  name: '',
  room: 101,
  dateTime: '',
  purpose: '',
})

function goBack(): void {
  router.back()
}

function startEditing(): void {
  if (!booking.value) return

  draft.value = {
    name: booking.value.name,
    room: booking.value.room,
    dateTime: booking.value.dateTime,
    purpose: booking.value.purpose,
  }
  isEditing.value = true
}

function saveChanges(): void {
  if (
    !booking.value
    || !draft.value.name.trim()
    || !draft.value.dateTime
    || !draft.value.purpose.trim()
  ) {
    return
  }

  bookingStore.updateBooking(booking.value.id, {
    name: draft.value.name.trim(),
    room: draft.value.room,
    dateTime: draft.value.dateTime,
    purpose: draft.value.purpose.trim(),
  })

  isEditing.value = false
}

function removeBooking(): void {
  if (!booking.value) return

  bookingStore.deleteBooking(booking.value.id)
  void router.push({ name: 'bookings' })
}
</script>

<template>
  <v-container class="page-container page-content">
    <v-btn
      class="mb-5 back-button"
      variant="text"
      color="primary"
      prepend-icon="mdi-arrow-left"
      @click="goBack"
    >
      Назад
    </v-btn>

    <template v-if="booking">
      <div class="page-heading mb-6">
        <div>
          <div class="eyebrow">Подробная информация</div>
          <h1 class="page-title">Бронирование #{{ booking.id }}</h1>
          <p class="page-subtitle">Просмотр и изменение данных записи.</p>
        </div>
        <v-chip color="primary" variant="tonal" size="large">
          Кабинет {{ booking.room }}
        </v-chip>
      </div>

      <v-card v-if="!isEditing" class="details-card pa-5 pa-md-8" rounded="xl" elevation="0">
        <div class="d-flex align-center ga-4 mb-7">
          <v-avatar color="primary" variant="tonal" size="58" rounded="xl">
            <v-icon icon="mdi-calendar-account" size="30" />
          </v-avatar>
          <div>
            <div class="details-name">{{ booking.name }}</div>
            <div class="card-subheading">Данные бронирования</div>
          </div>
        </div>

        <v-row>
          <v-col cols="12" sm="6">
            <div class="detail-label">Номер кабинета</div>
            <div class="detail-value">
              <v-icon icon="mdi-door" color="primary" class="mr-2" />
              {{ booking.room }}
            </div>
          </v-col>
          <v-col cols="12" sm="6">
            <div class="detail-label">Дата и время</div>
            <div class="detail-value">
              <v-icon icon="mdi-clock-outline" color="primary" class="mr-2" />
              {{ formatDateTime(booking.dateTime) }}
            </div>
          </v-col>
          <v-col cols="12">
            <v-divider class="my-2" />
            <div class="detail-label mt-4">Цель бронирования</div>
            <div class="detail-purpose">{{ booking.purpose }}</div>
          </v-col>
        </v-row>

        <v-divider class="my-6" />
        <div class="d-flex flex-wrap ga-3">
          <v-btn color="primary" rounded="lg" prepend-icon="mdi-pencil" @click="startEditing">
            Редактировать
          </v-btn>
          <v-btn color="error" variant="outlined" rounded="lg" prepend-icon="mdi-delete-outline" @click="removeBooking">
            Удалить
          </v-btn>
        </div>
      </v-card>

      <v-card v-else class="form-card pa-5 pa-md-7" rounded="xl" elevation="0">
        <div class="card-heading mb-5">Редактирование бронирования</div>
        <v-form @submit.prevent="saveChanges">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="draft.name"
                label="Имя пользователя"
                variant="outlined"
                rounded="lg"
                required
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-select
                v-model="draft.room"
                :items="roomOptions"
                label="Номер кабинета"
                variant="outlined"
                rounded="lg"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="draft.dateTime"
                label="Дата и время"
                type="datetime-local"
                variant="outlined"
                rounded="lg"
                required
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="draft.purpose"
                label="Цель бронирования"
                variant="outlined"
                rounded="lg"
                required
              />
            </v-col>
          </v-row>
          <div class="d-flex flex-wrap ga-3">
            <v-btn type="submit" color="primary" rounded="lg">Сохранить изменения</v-btn>
            <v-btn variant="outlined" rounded="lg" @click="isEditing = false">Отмена</v-btn>
          </div>
        </v-form>
      </v-card>
    </template>

    <v-card v-else class="empty-state pa-8 text-center" rounded="xl" elevation="0">
      <v-icon icon="mdi-file-question-outline" size="48" color="grey" class="mb-3" />
      <div class="preview-name mb-2">Бронирование не найдено</div>
      <div class="card-subheading mb-4">
        Возможно, запись была удалена или ссылка содержит неверный номер.
      </div>
      <v-btn color="primary" :to="{ name: 'bookings' }">К списку бронирований</v-btn>
    </v-card>
  </v-container>
</template>
