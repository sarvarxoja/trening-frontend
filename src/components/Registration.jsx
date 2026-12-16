import { useEffect, useRef, useState } from 'react';
import { Container, Eyebrow, Heading } from './Section.jsx';
import RegistrationForm from './RegistrationForm.jsx';
import RegistrationSuccess from './RegistrationSuccess.jsx';
import { ARRIVE_EVENT } from '../lib/scroll.js';

export default function Registration() {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [sent, setSent] = useState(null);

  // Karta ekranga birinchi marta kirganda pastdan ko'tarilib chiqadi
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onArrive = () => {
      setVisible(true);
      setArrived(true);
      // Telefonda klaviatura o'z-o'zidan ochilib ketmasligi uchun faqat sichqonchali qurilmada
      if (window.matchMedia('(pointer: fine)').matches) {
        cardRef.current?.querySelector('input[name="full_name"]')?.focus({ preventScroll: true });
      }
    };
    window.addEventListener(ARRIVE_EVENT, onArrive);
    return () => window.removeEventListener(ARRIVE_EVENT, onArrive);
  }, []);

  return (
    <section id="register" className="overflow-x-clip bg-surface px-6 py-12">
      <Container>
        <Eyebrow>Запись на тренинг</Eyebrow>
        <Heading className="mt-2 mb-6">Забронируйте место</Heading>
        <div
          ref={cardRef}
          className={`transition-[opacity,translate] duration-700 ease-out ${
            visible ? '' : 'translate-y-12 opacity-0'
          }`}
        >
          <div
            onAnimationEnd={(event) => event.target === event.currentTarget && setArrived(false)}
            className={`overflow-hidden rounded-[20px] border border-line bg-white ${arrived ? 'animate-arrive' : ''}`}
          >
            {sent ? (
              <RegistrationSuccess data={sent} onReset={() => setSent(null)} />
            ) : (
              <RegistrationForm onSent={setSent} />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
