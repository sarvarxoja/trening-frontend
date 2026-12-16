import { Container, Heading } from './Section.jsx';
import { PHONES, TELEGRAM_URL } from '../data/contacts.js';

export default function Contacts() {
  return (
    <section id="contacts" className="bg-navy px-6 py-[72px] text-white">
      <Container className="flex flex-wrap items-center justify-between gap-10">
        <div className="min-w-0 flex-[1_1_420px]">
          <Heading className="mb-3">Контакты и запись</Heading>
          <p className="text-[18px] text-mist-light">
            Позвоните или напишите в Telegram, мы подберём пакет и подтвердим участие.
          </p>
        </div>
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5">
          {PHONES.map((phone) => (
            <a key={phone.href} href={phone.href} className="text-[26px] font-extrabold transition-colors hover:text-gold">
              {phone.label}
            </a>
          ))}
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block self-start rounded-[10px] bg-gold px-7 py-3.5 text-[17px] font-extrabold text-navy transition-colors hover:bg-[#f7c576]"
          >
            Написать в Telegram
          </a>
        </div>
      </Container>
    </section>
  );
}
