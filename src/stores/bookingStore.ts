import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Booking } from '@/types/booking'

export const useBookingStore = defineStore('booking', () => {
  const bookings = ref<Booking[]>([
    {
      id: 1,
      name: 'Иван',
      room: 101,
      time: '2026-12-20T10:00',
      purpose: 'Рабочая встреча'
    },
    {
      id: 2,
      name: 'Мария',
      room: 102,
      time: '2026-12-20T11:00',
      purpose: 'Обсуждение проекта'
    },
    {
      id: 3,
      name: 'Алексей',
      room: 103,
      time: '2026-12-20T12:00',
      purpose: 'Совещание'
    },
    {
      id: 4,
      name: 'Анна',
      room: 101,
      time: '2026-12-20T13:00',
      purpose: 'Учёба'
    },
    {
      id: 5,
      name: 'Дмитрий',
      room: 102,
      time: '2026-12-20T14:00',
      purpose: 'Встреча'
    }
  ])

  const totalBookings = computed(() => bookings.value.length)

  function addBooking(name: string, room: number, time: string, purpose: string) {
    bookings.value.push({
      id: Date.now(),
      name: name,
      room: room,
      time: time,
      purpose: purpose
    })
  }

  function deleteBooking(id: number) {
    bookings.value = bookings.value.filter(booking => booking.id !== id)
  }

  function editBooking(id: number, name: string, room: number, time: string, purpose: string) {
    const booking = bookings.value.find(booking => booking.id === id)

    if (booking) {
      booking.name = name
      booking.room = room
      booking.time = time
      booking.purpose = purpose
    }
  }

  return {
    bookings,
    totalBookings,
    addBooking,
    deleteBooking,
    editBooking
  }
})
