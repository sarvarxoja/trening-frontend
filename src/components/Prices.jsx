import { Container, Eyebrow, Heading } from './Section.jsx';
import { DAY_PRICE, formatSum, plans } from '../data/prices.js';

function PlanCard({ plan }) {
  const { featured } = plan;
  const secondary = featured ? 'text-mist' : 'text-muted';

  return (
    <article
      className={`flex min-w-0 flex-col gap-1.5 rounded-[20px] p-7 ${
        featured ? 'flex-[1_1_376px] bg-navy text-white' : 'flex-[1_1_378px] border border-line'
      }`}
    >
      {featured && (
        <div className="mb-1.5 self-start rounded-full bg-gold px-2.5 py-1 text-[12px] font-extrabold tracking-[0.08em] text-navy">
          МАКСИМУМ
        </div>
      )}
      <h3 className="text-[18px] font-extrabold">{plan.title}</h3>
      <div className={`text-[14px] ${secondary}`}>{plan.note}</div>
      <div className={`mt-3.5 text-[13px] font-bold ${secondary}`}>До 28 декабря</div>
      <div className="text-[32px] leading-[1.1] font-extrabold">{formatSum(plan.early)}</div>
      <div className={`text-[14px] ${secondary}`}>{formatSum(plan.early / plan.days)} за день</div>
      <div className={`mt-3.5 text-[14px] ${secondary}`}>
        После 28 декабря: <b className={featured ? 'text-white' : ''}>{formatSum(plan.regular)}</b>
      </div>
      <div className={`mt-2.5 text-[14px] ${featured ? 'font-extrabold text-gold' : 'font-bold text-saving'}`}>
        Экономия {formatSum(DAY_PRICE * plan.days - plan.early)}
      </div>
    </article>
  );
}

export default function Prices() {
  return (
    <section id="prices" className="px-6 py-[72px]">
      <Container>
        <Eyebrow>Стоимость участия</Eyebrow>
        <Heading className="mt-2 mb-3">Чем раньше бронь, тем выгоднее</Heading>
        <p className="mb-8 max-w-[720px] text-[17px] text-muted">
          Ранняя бронь действует до 28 декабря. После 28 декабря действует стандартная стоимость.
        </p>
        <div className="flex flex-wrap items-stretch gap-5">
          {plans.map((plan) => (
            <PlanCard key={plan.days} plan={plan} />
          ))}
        </div>
        <p className="mt-5 text-[13px] text-subtle">
          Экономия рассчитана при оплате до 28 декабря относительно стандартной стоимости разового посещения (
          {formatSum(DAY_PRICE)} в день).
        </p>
      </Container>
    </section>
  );
}
