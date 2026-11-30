import Room from './Room.js';
import Booking from './Booking.js';

export const initialRooms = [
  new Room(101, 'egyágyas', 1, 15000),
  new Room(102, 'egyágyas', 1, 15000),
  new Room(103, 'kétágyas', 2, 24000),
  new Room(104, 'kétágyas', 2, 24000),
  new Room(201, 'kétágyas', 3, 29000),
  new Room(202, 'lakosztály', 4, 45000),
  new Room(203, 'lakosztály', 4, 48000),
  new Room(204, 'lakosztály', 6, 60000)
];

export const initialBookings = [
  new Booking(1, 'Kovács János', 101, '2026-12-01', '2026-12-04', 1),
  new Booking(2, 'Nagy Anna', 103, '2026-12-02', '2026-12-05', 2),
  new Booking(3, 'Szabó Péter', 202, '2026-12-01', '2026-12-06', 3),
  new Booking(4, 'Tóth Eszter', 104, '2026-12-08', '2026-12-10', 2),
  new Booking(5, 'Horváth Gábor', 204, '2026-12-04', '2026-12-09', 5)
];