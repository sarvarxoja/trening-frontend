const GROUPS = [2, 3, 2, 2];
export const PHONE_LENGTH = 9;

// "+998 90 123-45-67" kabi har qanday yozuvdan 9 ta raqamni ajratadi
export function phoneDigits(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.length > PHONE_LENGTH && digits.startsWith('998')) digits = digits.slice(3);
  return digits.slice(0, PHONE_LENGTH);
}

// 901234567 -> "90 123 45 67"
export function formatPhone(digits) {
  const parts = [];
  let rest = digits;
  for (const size of GROUPS) {
    if (!rest) break;
    parts.push(rest.slice(0, size));
    rest = rest.slice(size);
  }
  return parts.join(' ');
}
