import { Container, Eyebrow } from './Section.jsx';
import { facts } from '../data/event.js';
import { program } from '../data/program.js';
import { PHONES } from '../data/contacts.js';
import { goToRegistration } from '../lib/scroll.js';

// Kompyuterda (lg) hero ekranni to'liq egallaydi. Ekran past bo'lsa, shrift va oraliqlar
// balandlikka (svh) qarab kichrayadi, shunda hammasi bitta ekranga sig'adi.
const button = 'inline-block rounded-[10px] text-[17px] transition-colors lg:text-[clamp(14px,1.9svh,17px)]';

export default function Hero() {
  return (
    <section className="flex min-h-svh flex-col justify-center bg-navy px-6 pt-[72px] pb-[88px] text-white lg:py-[clamp(20px,5svh,72px)]">
      <Container className="flex w-full flex-wrap items-center gap-12">
        <div className="min-w-0 flex-[1_1_520px]">
          <Eyebrow className="text-gold">Ташкент · 11–15 января 2027</Eyebrow>
          <h1 className="mt-4 mb-5 text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] sm:text-[56px] lg:my-[clamp(8px,1.8svh,20px)] lg:text-[clamp(34px,6svh,56px)]">
            Главный практический тренинг января 2027 года
          </h1>
          <p className="mb-6 max-w-[620px] text-[22px] leading-[1.4] text-mist-light lg:mb-[clamp(12px,2.5svh,24px)] lg:text-[clamp(16px,2.35svh,22px)]">
            Налоги, НСФО, ТЦО, право и ИИ в 2027 году. Пять дней — пять тем, каждую ведёт практикующий эксперт.
          </p>

          <ul className="mb-8 flex max-w-[620px] flex-col gap-2.5 lg:mb-[clamp(14px,3svh,32px)] lg:gap-[clamp(6px,1svh,10px)]">
            {program.map((day) => (
              <li key={day.date} className="flex items-center gap-3.5 rounded-xl bg-white py-2.5 pr-[18px] pl-2.5 text-navy lg:py-[clamp(6px,1.05svh,10px)]">
                <span className="min-w-[92px] flex-none rounded-lg bg-navy px-2.5 py-2 text-center text-[13px] lg:py-[clamp(5px,0.85svh,8px)] font-extrabold text-gold">
                  {day.date} янв
                </span>
                <span className="text-[17px] leading-[1.3] font-bold lg:text-[clamp(14px,1.8svh,17px)]">{day.shortTitle}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4 lg:gap-3">
            <a
              href="#register"
              onClick={goToRegistration}
              className={`${button} bg-gold px-8 py-4 lg:px-[clamp(20px,3svh,32px)] lg:py-[clamp(11px,1.7svh,16px)] font-extrabold text-navy hover:bg-[#f7c576]`}
            >
              Записаться
            </a>
            <a href={PHONES[0].href} className={`${button} bg-white px-8 py-4 lg:px-[clamp(20px,3svh,32px)] lg:py-[clamp(11px,1.7svh,16px)] font-extrabold text-navy hover:bg-mist-light`}>
              Позвонить: {PHONES[0].label}
            </a>
            <a href="#program" className={`${button} border-2 border-outline px-[30px] py-3.5 lg:px-[clamp(18px,2.8svh,30px)] lg:py-[clamp(9px,1.5svh,14px)] font-bold text-white hover:bg-navy-light`}>
              Смотреть программу
            </a>
          </div>
        </div>

        <dl className="flex min-w-0 flex-[1_1_404px] flex-col gap-5 rounded-[20px] bg-navy-light p-8">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-0.5">
              <dt className="text-[13px] font-semibold text-mist">{fact.label}</dt>
              <dd className="text-[22px] font-extrabold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
