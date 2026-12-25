// DIQQAT: narx o'zgarsa, backend/src/prices.js da ham o'zgartiring.

// Tejamkorlik = regular - early (5-yanvardan keyingi narx minus chegirmali narx)
export const plans = [
  { days: 1, title: '1 день', note: 'на выбор', early: 800_000, regular: 850_000 },
  { days: 2, title: '2 дня', note: 'на выбор', early: 1_550_000, regular: 1_650_000 },
  { days: 3, title: '3 дня', note: 'на выбор', early: 2_250_000, regular: 2_400_000 },
  { days: 4, title: '4 дня', note: 'на выбор', early: 2_900_000, regular: 3_150_000 },
  { days: 5, title: 'Все 5 дней', note: 'полный курс', early: 3_500_000, regular: 3_800_000, featured: true },
];

export const formatSum = (value) =>
  `${String(value).replace(/\B(?=(\d{3})+$)/g, ' ')} сум`;

// Ranniy bron 5-yanvar kuni oxirigacha (Toshkent vaqti) amal qiladi
const EARLY_DEADLINE = new Date('2027-01-06T00:00:00+05:00');

export const isEarlyBooking = (now = new Date()) => now < EARLY_DEADLINE;

export const currentPrice = (plan) => (isEarlyBooking() ? plan.early : plan.regular);
