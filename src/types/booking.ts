export type RoomNumber = 101 | 102 | 103

export interface Booking {
  id: number
  name: string
  room: RoomNumber
  dateTime: string
  purpose: string
}

export type BookingDraft = Omit<Booking, 'id'>
