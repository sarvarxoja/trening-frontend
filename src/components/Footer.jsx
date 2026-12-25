import { Container } from './Section.jsx';
import { OFFER_URL } from '../data/contacts.js';

export default function Footer() {
  return (
    <footer className="bg-navy-dark p-6 text-mist">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[14px]">
        <span>Тренинг 18–22 января 2027 · Ташкент, ул. Лабзак (Урда), 1А</span>
        <a
          href={OFFER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg border-2 border-outline px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-navy-light"
        >
          Скачать оферту
        </a>
      </Container>
    </footer>
  );
}
