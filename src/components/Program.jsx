import { Container, Eyebrow, Heading } from './Section.jsx';
import { program } from '../data/program.js';

function DayCard({ day, number }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-line min-[890px]:flex-row">
      <div className="flex flex-none flex-col justify-center gap-1 bg-navy p-7 text-white min-[890px]:w-[256px]">
        <span className="text-[13px] font-bold tracking-[0.12em] text-gold">ДЕНЬ {number}</span>
        <span className="text-[52px] leading-none font-extrabold">{day.date}</span>
        <span className="text-[17px] font-semibold">января 2027</span>
      </div>
      <div className="min-w-0 flex-1 px-6 py-7 min-[890px]:px-8">
        <h3 className="mb-3 text-[22px] leading-[1.25] font-extrabold">{day.title}</h3>
        <p className="mb-4 font-bold text-muted">{day.speakers}</p>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-ink">
          {day.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Program() {
  return (
    <section id="program" className="px-6 py-[72px]">
      <Container>
        <Eyebrow>Программа тренинга</Eyebrow>
        <Heading className="mt-2 mb-8">Пять дней по темам</Heading>
        <div className="flex flex-col gap-5">
          {program.map((day, index) => (
            <DayCard key={day.date} day={day} number={index + 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
