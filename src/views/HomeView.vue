<script setup lang="ts">
import { computed } from 'vue'

import { useBookingStore } from '@/stores/bookingStore'
import { formatDateTime } from '@/utils/date'

const bookingStore = useBookingStore()

const roomsInUse = computed(() => new Set(bookingStore.bookings.map((item) => item.room)).size)
const recentBookings = computed(() => bookingStore.bookings.slice(0, 3))
</script>

<template>
  <v-container class="page-container page-content">
    <v-sheet class="hero-panel pa-6 pa-md-10 mb-8" rounded="xl">
      <v-row align="center">
        <v-col cols="12" md="7">
          <div class="hero-kicker mb-3">
            <v-icon icon="mdi-calendar-check" size="16" class="mr-1" />
            Удобное пространство для работы
          </div>
          <h1 class="hero-title mb-4">Бронируйте кабинеты без лишних забот</h1>
          <p class="hero-description mb-6">
            Выбирайте свободный кабинет, указывайте время и цель встречи.
            Все ваши бронирования собраны в одном месте.
          </p>
          <v-btn
            color="white"
            variant="flat"
            size="large"
            rounded="lg"
            append-icon="mdi-arrow-right"
            :to="{ name: 'bookings' }"
          >
            Перейти к бронированиям
          </v-btn>
        </v-col>

        <v-col cols="12" md="5" class="d-none d-md-flex justify-center">
          <div class="hero-illustration">
            <v-icon icon="mdi-door-open" size="88" />
            <div class="illustration-caption">Ваше рабочее пространство</div>
            <div class="illustration-dots">
              <span></span><span></span><span></span>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-sheet>

    <div class="section-heading mb-4">
      <div>
        <div class="eyebrow">Краткая сводка</div>
        <h2 class="section-title">Система бронирований</h2>
      </div>
    </div>

    <v-row class="mb-8">
      <v-col cols="12" sm="6" md="4">
        <v-card class="stat-card pa-5 h-100" rounded="xl" elevation="0">
          <div class="stat-topline">
            <v-avatar color="primary" variant="tonal" rounded="lg">
              <v-icon icon="mdi-calendar-multiple" />
            </v-avatar>
            <span class="stat-label">Всего записей</span>
          </div>
          <div class="stat-value">{{ bookingStore.totalBookings }}</div>
          <div class="stat-footnote">Актуальные бронирования в системе</div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="4">
        <v-card class="stat-card pa-5 h-100" rounded="xl" elevation="0">
          <div class="stat-topline">
            <v-avatar color="secondary" variant="tonal" rounded="lg">
              <v-icon icon="mdi-door-open" />
            </v-avatar>
            <span class="stat-label">Кабинетов занято</span>
          </div>
          <div class="stat-value">{{ roomsInUse }} <span class="stat-unit">из 3</span></div>
          <div class="stat-footnote">Кабинеты 101, 102 и 103</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="stat-card stat-card-accent pa-5 h-100" rounded="xl" elevation="0">
          <div class="stat-topline">
            <v-avatar color="white" variant="tonal" rounded="lg">
              <v-icon icon="mdi-plus" />
            </v-avatar>
            <span class="stat-label">Новое бронирование</span>
          </div>
          <div class="stat-action-title">Нужен кабинет?</div>
          <div class="stat-footnote mb-3">Добавьте запись за пару минут</div>
          <v-btn color="white" variant="outlined" rounded="lg" :to="{ name: 'bookings' }">
            Создать запись
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <div class="section-heading mb-4">
      <div>
        <div class="eyebrow">Последние записи</div>
        <h2 class="section-title">Недавние бронирования</h2>
      </div>
      <v-btn variant="text" color="primary" append-icon="mdi-arrow-right" :to="{ name: 'bookings' }">
        Все бронирования
      </v-btn>
    </div>

    <v-row v-if="recentBookings.length">
      <v-col v-for="booking in recentBookings" :key="booking.id" cols="12" md="4">
        <v-card class="booking-preview-card pa-4 h-100" rounded="xl" elevation="0">
          <div class="d-flex align-center justify-space-between mb-4">
            <v-avatar color="primary" variant="tonal" rounded="lg">
              <v-icon icon="mdi-calendar-clock" />
            </v-avatar>
            <v-chip color="primary" variant="tonal" size="small">
              Кабинет {{ booking.room }}
            </v-chip>
          </div>
          <div class="preview-name mb-1">{{ booking.name }}</div>
          <div class="preview-date mb-3">{{ formatDateTime(booking.dateTime) }}</div>
          <div class="preview-purpose">{{ booking.purpose }}</div>
          <v-card-actions class="px-0 pb-0">
            <v-btn
              variant="text"
              color="primary"
              size="small"
              :to="{ name: 'booking-details', params: { id: booking.id } }"
            >
              Подробнее
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-card v-else class="empty-state pa-8 text-center" rounded="xl" elevation="0">
      <v-icon icon="mdi-calendar-blank-outline" size="42" color="grey" class="mb-3" />
      <div class="preview-name mb-2">Пока нет бронирований</div>
      <v-btn color="primary" :to="{ name: 'bookings' }">Создать первое</v-btn>
    </v-card>
  </v-container>
</template>
