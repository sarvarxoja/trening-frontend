import { useEffect, useRef } from 'react';
import { trainingFormats } from '../data/event.js';
import { formatSum, plans } from '../data/prices.js';
import { formatPhone } from '../lib/phone.js';
import { IS_DEMO } from '../lib/api.js';

export default function RegistrationSuccess({ data, onReset }) {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current.focus({ preventScroll: true });
    headingRef.current.scrollIntoView({ block: 'center' });
  }, []);

  const rows = [
    ['ФИО', data.full_name],
    ['Телефон', `+998 ${formatPhone(data.phone.slice(4))}`],
    ['Формат обучения', trainingFormats.find((item) => item.value === data.format).title],
    ['Дни', plans.find((plan) => plan.days === data.days).title],
    ['Участников', data.participants],
    ['Итого', formatSum(data.total_price)],
  ];

  return (
    <div className="flex animate-rise flex-col items-center px-6 py-14 text-center">
      <svg viewBox="0 0 72 72" className="size-[72px]" aria-hidden="true">
        <circle cx="36" cy="36" r="36" className="fill-gold" />
        <path
          d="M22 37.5 32 47l19-21"
          pathLength="1"
          strokeDasharray="1"
          className="animate-draw fill-none stroke-navy stroke-[5]"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <h3 ref={headingRef} tabIndex={-1} className="mt-6 text-[26px] leading-[1.2] font-extrabold outline-none sm:text-[30px]">
        Заявка отправлена
      </h3>
      <p className="mt-2 text-[17px] text-muted">Мы свяжемся с вами и подтвердим участие.</p>
      {IS_DEMO && (
        <p className="mt-4 rounded-lg bg-surface px-4 py-2 text-[14px] font-semibold text-bronze">
          Демо-режим: данные никуда не отправлены
        </p>
      )}
      <dl className="mt-8 w-full max-w-[460px] text-left">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 border-t border-line py-3">
            <dt className="text-muted">{label}</dt>
            <dd className="min-w-0 text-right font-bold wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 cursor-pointer rounded-[10px] border-2 border-line px-6 py-3 font-bold transition-colors hover:bg-surface focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold"
      >
        Отправить ещё одну заявку
      </button>
    </div>
  );
}
