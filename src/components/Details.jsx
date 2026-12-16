import { Container, Eyebrow, Heading } from './Section.jsx';
import { details } from '../data/event.js';

export default function Details() {
  return (
    <section className="px-6 pt-[72px] pb-6">
      <Container>
        <Eyebrow>Организационные детали</Eyebrow>
        <Heading className="mt-2 mb-7">Что включено и где пройдёт</Heading>
        <div className="flex flex-wrap gap-5">
          {details.map((item) => (
            <div key={item.title} className="min-w-0 flex-[1_1_316px] rounded-2xl bg-surface p-7">
              <h3 className="mb-2 text-[18px] font-extrabold">{item.title}</h3>
              <p className="text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
