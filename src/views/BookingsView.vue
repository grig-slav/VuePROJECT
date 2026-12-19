<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useBookingStore } from '@/stores/bookingStore'
import { formatDateTime, getDefaultDateTime } from '@/utils/date'
import type { BookingDraft, RoomNumber } from '@/types/booking'

const bookingStore = useBookingStore()
const route = useRoute()
const router = useRouter()

const roomOptions: RoomNumber[] = [101, 102, 103]
const roomFilters = [
  { title: 'Все кабинеты', value: 'all' },
  { title: '101', value: '101' },
  { title: '102', value: '102' },
  { title: '103', value: '103' },
]

const draft = ref<BookingDraft>({
  name: '',
  room: 101,
  dateTime: getDefaultDateTime(),
  purpose: '',
})

const activeRoom = computed(() => {
  return typeof route.query.room === 'string' ? route.query.room : 'all'
})

const filteredBookings = computed(() => {
  if (activeRoom.value === 'all') return bookingStore.bookings

  return bookingStore.bookings.filter(
    (booking) => String(booking.room) === activeRoom.value,
  )
})

function selectRoom(room: string): void {
  const query = { ...route.query }

  if (room === 'all') {
    delete query.room
  } else {
    query.room = room
  }

  void router.replace({ name: 'bookings', query })
}

function addBooking(): void {
  if (
    !draft.value.name.trim()
    || !draft.value.dateTime
    || !draft.value.purpose.trim()
  ) {
    return
  }

  bookingStore.addBooking({
    name: draft.value.name.trim(),
    room: draft.value.room,
    dateTime: draft.value.dateTime,
    purpose: draft.value.purpose.trim(),
  })

  draft.value = {
    name: '',
    room: 101,
    dateTime: getDefaultDateTime(),
    purpose: '',
  }
}

function deleteBooking(id: number): void {
  bookingStore.deleteBooking(id)
}
</script>

<template>
  <v-container class="page-container page-content">
    <div class="page-heading mb-7">
      <div>
        <div class="eyebrow">Управление расписанием</div>
        <h1 class="page-title">Бронирования кабинетов</h1>
        <p class="page-subtitle">Создавайте, просматривайте и редактируйте записи.</p>
      </div>
      <v-chip color="primary" variant="tonal" size="large">
        {{ bookingStore.totalBookings }} записей
      </v-chip>
    </div>

    <v-row align="start">
      <v-col cols="12" lg="4">
        <v-card class="form-card pa-5 pa-md-6" rounded="xl" elevation="0">
          <div class="d-flex align-center ga-3 mb-5">
            <v-avatar color="primary" variant="tonal" rounded="lg">
              <v-icon icon="mdi-calendar-plus" />
            </v-avatar>
            <div>
              <v-card-title class="pa-0 text-wrap card-heading">Новое бронирование</v-card-title>
              <div class="card-subheading">Заполните данные встречи</div>
            </div>
          </div>

          <v-card-text class="pa-0">
          <v-form @submit.prevent="addBooking">
            <v-text-field
              v-model="draft.name"
              label="Имя пользователя"
              placeholder="Например, Иван Петров"
              prepend-inner-icon="mdi-account-outline"
              variant="outlined"
              density="comfortable"
              rounded="lg"
              required
              class="mb-1"
            />

            <v-select
              v-model="draft.room"
              :items="roomOptions"
              label="Номер кабинета"
              prepend-inner-icon="mdi-door"
              variant="outlined"
              density="comfortable"
              rounded="lg"
              class="mb-1"
            />

            <v-text-field
              v-model="draft.dateTime"
              label="Дата и время"
              type="datetime-local"
              prepend-inner-icon="mdi-clock-outline"
              variant="outlined"
              density="comfortable"
              rounded="lg"
              required
              class="mb-1"
            />

            <v-text-field
              v-model="draft.purpose"
              label="Цель бронирования"
              placeholder="Например, рабочая встреча"
              prepend-inner-icon="mdi-text-box-outline"
              variant="outlined"
              density="comfortable"
              rounded="lg"
              required
              class="mb-2"
            />

            <v-btn type="submit" color="primary" block size="large" rounded="lg">
              <v-icon icon="mdi-plus" start />
              Добавить бронирование
            </v-btn>
          </v-form>
          </v-card-text>
        </v-card>

        <v-card class="hint-card pa-4 mt-4" rounded="xl" elevation="0">
          <div class="d-flex align-start ga-3">
            <v-icon icon="mdi-information-outline" color="primary" size="22" />
            <div>
              <div class="hint-title mb-1">Подсказка</div>
              <div class="hint-text">
                После добавления запись сразу появится в списке. Данные сохраняются
                в браузере и останутся после перезагрузки страницы.
              </div>
            </div>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" lg="8">
        <div class="d-flex flex-wrap justify-space-between align-center ga-3 mb-4">
          <div>
            <div class="card-heading">Список бронирований</div>
            <div class="card-subheading">Фильтр по номеру кабинета</div>
          </div>
          <div class="d-flex flex-wrap ga-2">
            <v-btn
              v-for="filter in roomFilters"
              :key="filter.value"
              size="small"
              rounded="lg"
              :color="activeRoom === filter.value ? 'primary' : undefined"
              :variant="activeRoom === filter.value ? 'flat' : 'outlined'"
              @click="selectRoom(filter.value)"
            >
              {{ filter.title }}
            </v-btn>
          </div>
        </div>

        <v-row v-if="filteredBookings.length">
          <v-col v-for="booking in filteredBookings" :key="booking.id" cols="12">
            <v-card class="booking-card pa-4 pa-md-5" rounded="xl" elevation="0">
              <div class="d-flex flex-wrap align-start justify-space-between ga-3 mb-3">
                <div class="d-flex align-center ga-3">
                  <v-avatar color="primary" variant="tonal" rounded="lg">
                    <v-icon icon="mdi-account-outline" />
                  </v-avatar>
                  <div>
                    <div class="booking-name">{{ booking.name }}</div>
                    <div class="booking-meta">{{ formatDateTime(booking.dateTime) }}</div>
                  </div>
                </div>
                <v-chip color="primary" variant="tonal" size="small">
                  Кабинет {{ booking.room }}
                </v-chip>
              </div>

              <div class="booking-purpose mb-4">
                <span class="purpose-label">Цель:</span>
                {{ booking.purpose }}
              </div>

              <v-divider class="mb-3" />
              <v-card-actions class="pa-0">
                <v-btn
                  :to="{ name: 'booking-details', params: { id: booking.id } }"
                  color="primary"
                  variant="text"
                  size="small"
                  prepend-icon="mdi-open-in-new"
                >
                  Подробнее
                </v-btn>
                <v-spacer />
                <v-btn
                  color="error"
                  variant="text"
                  size="small"
                  prepend-icon="mdi-delete-outline"
                  @click="deleteBooking(booking.id)"
                >
                  Удалить
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>

        <v-card v-else class="empty-state pa-8 text-center" rounded="xl" elevation="0">
          <v-icon icon="mdi-calendar-search" size="44" color="grey" class="mb-3" />
          <div class="preview-name mb-2">Бронирования не найдены</div>
          <div class="card-subheading">
            Для выбранного кабинета пока нет записей. Выберите другой фильтр
            или добавьте новое бронирование.
          </div>
          <v-btn class="mt-4" variant="tonal" color="primary" @click="selectRoom('all')">
            Показать все
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
