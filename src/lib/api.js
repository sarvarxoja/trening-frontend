// Backend manzili: ishlab chiqishda localhost, saytda esa shu domenning o'zi (/api/...).
// Boshqa manzil kerak bo'lsa, VITE_API_URL o'zgaruvchisini bering.
const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:3000' : '');

// true: "npm run dev" da forma backendga yubormaydi, faqat natijani ko'rsatadi.
// "npm run build" ga ta'sir qilmaydi.
const DEMO_IN_DEV = false;
export const IS_DEMO = import.meta.env.DEV && DEMO_IN_DEV;

/**
 * Arizani backendga yuboradi.
 * payload: { full_name, phone, format, days, participants }
 * Backend narxni o'zi hisoblaydi va saqlangan arizani qaytaradi.
 */
export async function sendRegistration(payload) {
  if (IS_DEMO) {
    console.info('[demo] Backendga yuboriladigan ma\'lumot:', payload);
    await new Promise((resolve) => setTimeout(resolve, 900));
    return {};
  }

  const response = await fetch(`${API_URL}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`Register failed: ${response.status}`);
  return (await response.json()).data;
}
