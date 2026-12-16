export const ARRIVE_EVENT = 'registration:arrive';

const DURATION = 1200;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

// Sahifani formagacha silliq olib boradi va yetib kelganda formaga xabar beradi.
// Foydalanuvchi o'zi scroll qila boshlasa, animatsiya to'xtaydi.
export function goToRegistration(event) {
  const section = document.getElementById('register');
  if (!section) return;
  event.preventDefault();

  const arrive = () => window.dispatchEvent(new Event(ARRIVE_EVENT));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    section.scrollIntoView({ behavior: 'instant' });
    arrive();
    return;
  }

  const from = window.scrollY;
  const controller = new AbortController();
  const { signal } = controller;
  const cancel = () => controller.abort();
  for (const type of ['wheel', 'touchstart', 'keydown']) {
    window.addEventListener(type, cancel, { passive: true, signal });
  }

  let start;
  const step = (now) => {
    if (signal.aborted) return;
    start ??= now;
    const progress = Math.min((now - start) / DURATION, 1);
    const target = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: from + (target - from) * ease(progress), behavior: 'instant' });

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      controller.abort();
      arrive();
    }
  };
  requestAnimationFrame(step);
}
