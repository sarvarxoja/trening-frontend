import { useLayoutEffect, useRef, useState } from 'react';
import { currentPrice, formatSum, isEarlyBooking, plans } from '../data/prices.js';
import { trainingFormats } from '../data/event.js';
import { PHONES, TELEGRAM_URL } from '../data/contacts.js';
import { formatPhone, PHONE_LENGTH, phoneDigits } from '../lib/phone.js';
import { sendRegistration } from '../lib/api.js';

const MAX_PARTICIPANTS = 100;

const labelClass = 'mb-2 block text-[15px] font-bold';
const fieldClass = (invalid) =>
  `flex h-[52px] w-full items-center rounded-[10px] border-2 bg-white text-[17px] transition-colors focus-within:border-navy ${
    invalid ? 'border-danger' : 'border-line hover:border-mist'
  }`;

function validate({ fullName, phone, format, days }) {
  const errors = {};
  if (fullName.trim().split(/\s+/).filter(Boolean).length < 2) errors.full_name = 'Укажите фамилию и имя';
  if (phone.length !== PHONE_LENGTH) errors.phone = 'Введите номер полностью: 9 цифр после +998';
  if (!format) errors.format = 'Выберите формат обучения';
  if (!days) errors.days = 'Выберите количество дней';
  return errors;
}

function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 animate-rise text-[14px] font-semibold text-danger">
      {children}
    </p>
  );
}

function PhoneInput({ value, onChange, invalid }) {
  const ref = useRef(null);
  const caret = useRef(null);

  // Formatlashdan keyin kursor o'z joyida qoladi
  useLayoutEffect(() => {
    if (caret.current === null) return;
    const text = formatPhone(value);
    let position = 0;
    for (let seen = 0; position < text.length && seen < caret.current; position += 1) {
      if (text[position] !== ' ') seen += 1;
    }
    ref.current.setSelectionRange(position, position);
    caret.current = null;
  });

  const handleChange = ({ target }) => {
    const before = target.value.slice(0, target.selectionStart).replace(/\D/g, '').length;
    const removedPrefix = target.value.replace(/\D/g, '').length > PHONE_LENGTH && /^\D*998/.test(target.value);
    caret.current = Math.max(before - (removedPrefix ? 3 : 0), 0);
    onChange(phoneDigits(target.value));
  };

  return (
    <div className={fieldClass(invalid)}>
      <span className="pl-4 font-bold text-muted" aria-hidden="true">
        +998
      </span>
      <input
        ref={ref}
        id="phone"
        name="phone"
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="90 123 45 67"
        value={formatPhone(value)}
        onChange={handleChange}
        aria-invalid={invalid}
        aria-describedby={invalid ? 'phone-error' : undefined}
        className="h-full w-full min-w-0 bg-transparent pr-4 pl-2 outline-none placeholder:text-outline"
      />
    </div>
  );
}

function OptionCard({ name, value, checked, onSelect, invalid, children }) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3.5 rounded-xl border-2 px-4 py-2.5 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold ${
        checked ? 'border-navy bg-navy text-white' : `${invalid ? 'border-danger' : 'border-line'} hover:border-mist hover:bg-surface`
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onSelect} className="sr-only" />
      <span
        aria-hidden="true"
        className={`flex size-5 flex-none items-center justify-center rounded-full border-2 transition-colors ${
          checked ? 'border-gold' : 'border-outline'
        }`}
      >
        <span className={`size-2.5 rounded-full bg-gold transition-transform ${checked ? 'scale-100' : 'scale-0'}`} />
      </span>
      {children}
    </label>
  );
}

function PlanOption({ plan, checked, onSelect, invalid }) {
  return (
    <OptionCard name="days" value={plan.days} checked={checked} onSelect={onSelect} invalid={invalid}>
      <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4">
        <span>
          <span className="text-[17px] font-extrabold">{plan.title}</span>{' '}
          <span className={`text-[14px] ${checked ? 'text-mist' : 'text-muted'}`}>{plan.note}</span>
        </span>
        <span className="flex flex-col whitespace-nowrap min-[480px]:flex-row min-[480px]:items-baseline min-[480px]:gap-2">
          {/* 28-dekabrdan keyin standart narx chiqadi, yozuv o'zi yo'qoladi */}
          {isEarlyBooking() && (
            <span className={`text-[13px] ${checked ? 'text-mist' : 'text-muted'}`}>цена до 28 декабря</span>
          )}
          <span className={`text-[17px] font-extrabold ${checked ? 'text-gold' : ''}`}>
            {formatSum(currentPrice(plan))}
          </span>
        </span>
      </span>
    </OptionCard>
  );
}

function ParticipantsInput({ value, onChange }) {
  const [draft, setDraft] = useState(null);
  const clamp = (number) => Math.min(Math.max(number || 1, 1), MAX_PARTICIPANTS);
  const buttonClass =
    'h-full w-[52px] flex-none cursor-pointer text-[24px] leading-none font-bold transition-colors hover:bg-surface disabled:cursor-default disabled:text-mist disabled:hover:bg-transparent';

  return (
    <div className={`${fieldClass(false)} overflow-hidden`}>
      <button
        type="button"
        aria-label="Уменьшить количество участников"
        disabled={value <= 1}
        onClick={() => onChange(clamp(value - 1))}
        className={buttonClass}
      >
        −
      </button>
      <input
        id="participants"
        name="participants"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={draft ?? value}
        onChange={({ target }) => {
          const digits = target.value.replace(/\D/g, '').slice(0, 3);
          const number = clamp(Number(digits));
          setDraft(digits === '' ? '' : String(number));
          onChange(number);
        }}
        onBlur={() => setDraft(null)}
        className="h-full w-full min-w-0 bg-transparent text-center font-extrabold outline-none"
      />
      <button
        type="button"
        aria-label="Увеличить количество участников"
        disabled={value >= MAX_PARTICIPANTS}
        onClick={() => onChange(clamp(value + 1))}
        className={buttonClass}
      >
        +
      </button>
    </div>
  );
}

export default function RegistrationForm({ onSent }) {
  const formRef = useRef(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [format, setFormat] = useState(null);
  const [days, setDays] = useState(null);
  const [participants, setParticipants] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState('idle');

  const errors = submitted ? validate({ fullName, phone, format, days }) : {};
  const plan = plans.find((item) => item.days === days);
  const price = plan ? currentPrice(plan) : 0;
  const total = price * participants;
  const sending = status === 'sending';

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    setSubmitted(true);

    const [firstError] = Object.keys(validate({ fullName, phone, format, days }));
    if (firstError) {
      formRef.current.querySelector(`[name="${firstError}"]`)?.focus();
      return;
    }

    const payload = {
      full_name: fullName.trim().replace(/\s+/g, ' '),
      phone: `+998${phone}`,
      format,
      days,
      participants,
    };

    setStatus('sending');
    try {
      const saved = await sendRegistration(payload);
      onSent({ ...payload, total_price: total, ...saved });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col lg:flex-row">
      <div className="grid min-w-0 flex-1 gap-5 p-6 sm:grid-cols-2 sm:p-8">
        <div className="sm:col-span-2">
          <label htmlFor="full_name" className={labelClass}>
            ФИО
          </label>
          <div className={fieldClass(errors.full_name)}>
            <input
              id="full_name"
              name="full_name"
              type="text"
              autoComplete="name"
              maxLength={120}
              placeholder="Фамилия Имя Отчество"
              value={fullName}
              onChange={({ target }) => setFullName(target.value)}
              aria-invalid={Boolean(errors.full_name)}
              aria-describedby={errors.full_name ? 'full_name-error' : undefined}
              className="h-full w-full min-w-0 bg-transparent px-4 outline-none placeholder:text-outline"
            />
          </div>
          <FieldError id="full_name-error">{errors.full_name}</FieldError>
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Номер телефона
          </label>
          <PhoneInput value={phone} onChange={setPhone} invalid={Boolean(errors.phone)} />
          <FieldError id="phone-error">{errors.phone}</FieldError>
        </div>

        <div>
          <label htmlFor="participants" className={labelClass}>
            Количество участников
          </label>
          <ParticipantsInput value={participants} onChange={setParticipants} />
        </div>

        <fieldset className="min-w-0 sm:col-span-2" aria-describedby={errors.format ? 'format-error' : undefined}>
          <legend className={labelClass}>Формат обучения</legend>
          <div className="grid grid-cols-2 gap-2 sm:gap-5">
            {trainingFormats.map((item) => (
              <OptionCard
                key={item.value}
                name="format"
                value={item.value}
                checked={item.value === format}
                onSelect={() => setFormat(item.value)}
                invalid={Boolean(errors.format)}
              >
                <span className="text-[17px] font-extrabold">{item.title}</span>
              </OptionCard>
            ))}
          </div>
          <FieldError id="format-error">{errors.format}</FieldError>
        </fieldset>

        <fieldset className="min-w-0 sm:col-span-2" aria-describedby={errors.days ? 'days-error' : undefined}>
          <legend className={labelClass}>Бронь на дни</legend>
          <div className="flex flex-col gap-2">
            {plans.map((item) => (
              <PlanOption
                key={item.days}
                plan={item}
                checked={item.days === days}
                onSelect={() => setDays(item.days)}
                invalid={Boolean(errors.days)}
              />
            ))}
          </div>
          <FieldError id="days-error">{errors.days}</FieldError>
        </fieldset>
      </div>

      <div className="flex flex-col justify-between gap-8 bg-navy p-6 text-white sm:p-8 lg:w-[380px] lg:flex-none">
        <div>
          <h3 className="text-[22px] font-extrabold">Ваша бронь</h3>
          <dl className="mt-5 flex flex-col gap-3 text-[15px]">
            <div className="flex justify-between gap-4">
              <dt className="text-mist">Формат</dt>
              <dd className="text-right font-bold">
                {trainingFormats.find((item) => item.value === format)?.title ?? 'Не выбран'}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-mist">Дни</dt>
              <dd className="text-right font-bold">{plan ? plan.title : 'Не выбраны'}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-mist">Цена за участника</dt>
              <dd className="text-right font-bold">{plan ? formatSum(price) : '—'}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-mist">Участников</dt>
              <dd className="text-right font-bold">{participants}</dd>
            </div>
          </dl>
        </div>

        <div>
          <div className="border-t border-outline pt-5" aria-live="polite">
            <div className="text-[15px] text-mist">Итого</div>
            <div key={total} className="animate-bump text-[32px] leading-[1.2] font-extrabold text-gold">
              {plan ? formatSum(total) : '—'}
            </div>
          </div>

          <button
            type="submit"
            disabled={sending}
            className="mt-5 flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-[10px] bg-gold text-[17px] font-extrabold text-navy transition-colors hover:bg-[#f7c576] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white disabled:cursor-wait"
          >
            {sending && (
              <span className="size-5 animate-spin rounded-full border-3 border-navy border-t-transparent" aria-hidden="true" />
            )}
            {sending ? 'Отправляем…' : 'Отправить заявку'}
          </button>

          {status === 'error' && (
            <p role="alert" className="mt-4 animate-rise text-[14px]">
              Заявка не отправлена. Попробуйте ещё раз, позвоните{' '}
              <a href={PHONES[0].href} className="font-bold whitespace-nowrap underline">
                {PHONES[0].label}
              </a>{' '}
              или напишите в{' '}
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                Telegram
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
