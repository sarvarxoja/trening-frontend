import { Container, Eyebrow, Heading } from './Section.jsx';
import { speakers } from '../data/speakers.js';

export default function Speakers() {
  return (
    <section id="speakers" className="bg-surface px-6 py-[72px]">
      <Container>
        <Eyebrow>Спикеры</Eyebrow>
        <Heading className="mt-2 mb-8">Кто ведёт тренинг</Heading>
        <div className="flex flex-wrap gap-5">
          {speakers.map((speaker) => (
            <article
              key={speaker.name}
              className="flex min-w-0 flex-[1_1_390px] items-start gap-5 rounded-[20px] border border-line bg-white p-6"
            >
              <img
                src={speaker.photo}
                alt={speaker.name}
                width="480"
                height="600"
                className="size-[120px] flex-none rounded-full border-4 border-gold object-cover object-top"
              />
              <div className="min-w-0">
                <h3 className="mb-2 text-[19px] leading-[1.3] font-extrabold">{speaker.name}</h3>
                <p className="text-[15px] text-muted">{speaker.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
