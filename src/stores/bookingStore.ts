import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import type { Booking, BookingDraft } from '@/types/booking'

const STORAGE_KEY = 'room-bookings'

function tomorrowAt(hour: number, minute = 0): string {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  date.setHours(hour, minute, 0, 0)

  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
  return localDate.toISOString().slice(0, 16)
}

const initialBookings: Booking[] = [
  {
    id: 1,
    name: 'Александр Соколов',
    room: 101,
    dateTime: tomorrowAt(9, 0),
    purpose: 'Планёрка команды разработки',
  },
  {
    id: 2,
    name: 'Мария Иванова',
    room: 102,
    dateTime: tomorrowAt(10, 30),
    purpose: 'Встреча с заказчиком',
  },
  {
    id: 3,
    name: 'Дмитрий Кузнецов',
    room: 103,
    dateTime: tomorrowAt(12, 0),
    purpose: 'Обсуждение проекта',
  },
  {
    id: 4,
    name: 'Анна Смирнова',
    room: 101,
    dateTime: tomorrowAt(14, 0),
    purpose: 'Обучающий семинар',
  },
  {
    id: 5,
    name: 'Елена Волкова',
    room: 102,
    dateTime: tomorrowAt(16, 0),
    purpose: 'Индивидуальная консультация',
  },
]

function readBookings(): Booking[] {
  if (typeof window === 'undefined') {
    return initialBookings
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return initialBookings

    const parsed: unknown = JSON.parse(saved)
    if (Array.isArray(parsed)) return parsed as Booking[]
  } catch {
    // Если данные в хранилище повреждены, запускаемся с примерами.
  }

  return initialBookings
}

export const useBookingStore = defineStore('bookings', () => {
  const bookings = ref<Booking[]>(readBookings())
  const totalBookings = computed(() => bookings.value.length)

  function addBooking(draft: BookingDraft): Booking {
    const nextId = bookings.value.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1
    const booking: Booking = { id: nextId, ...draft }
    bookings.value.unshift(booking)
    return booking
  }

  function deleteBooking(id: number): void {
    bookings.value = bookings.value.filter((booking) => booking.id !== id)
  }

  function updateBooking(id: number, draft: BookingDraft): boolean {
    const booking = bookings.value.find((item) => item.id === id)
    if (!booking) return false

    Object.assign(booking, draft)
    return true
  }

  if (typeof window !== 'undefined') {
    watch(
      bookings,
      (value) => {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
        } catch {
          // Работа приложения продолжается, даже если браузерное хранилище недоступно.
        }
      },
      { deep: true },
    )
  }

  return {
    bookings,
    totalBookings,
    addBooking,
    deleteBooking,
    updateBooking,
  }
})
