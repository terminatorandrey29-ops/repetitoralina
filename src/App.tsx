import { useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Heart,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';

const CONTACTS = {
  phone: '8 902 275-29-24',
  phoneHref: '+79022752924',
  email: 'turalina123@gmail.com',
  telegram: 'https://t.me/a_ahsgw',
  whatsapp: 'https://wa.me/79022752924',
};

const fade = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] as const },
};

function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const move = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPos({ x: (event.clientX - rect.left - rect.width / 2) / 8, y: (event.clientY - rect.top - rect.height / 2) / 8 });
  };
  return (
    <motion.div className={className} animate={pos} transition={{ type: 'spring', stiffness: 180, damping: 16 }} onMouseMove={move} onMouseLeave={() => setPos({ x: 0, y: 0 })}>
      {children}
    </motion.div>
  );
}

function PrimaryButton({ href = '#contact', children = 'Записаться на занятие' }: { href?: string; children?: ReactNode }) {
  return (
    <Magnetic className="button-wrap">
      <a className="primary-button" href={href}>{children}<ArrowUpRight size={19} /></a>
    </Magnetic>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Обо мне', '#about'], ['Занятия', '#lessons'], ['Стоимость', '#prices'], ['Контакты', '#contact']];
  return (
    <motion.header className="header" initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
      <a href="#top" className="logo"><span>А</span> Алина Тураева</a>
      <nav>{links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
      <a href="#contact" className="header-cta">Связаться <ArrowUpRight size={17} /></a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X /> : <Menu />}</button>
      {open && <motion.nav id="mobile-navigation" className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>{links.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}</motion.nav>}
    </motion.header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <Header />
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 55 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.85 }}>
        <div className="eyebrow"><Sparkles size={16} /> Репетитор начальных классов</div>
        <h1>Учиться —<br /><em>легко</em> и интересно</h1>
        <p>Русский язык и математика для учеников 1–4 классов. Объясняю сложное простыми словами и помогаю поверить в свои силы.</p>
        <div className="hero-actions"><PrimaryButton /><a className="text-link" href="#about">Познакомиться ближе <ArrowDownRight size={19} /></a></div>
      </motion.div>

      <motion.div className="hero-portrait" initial={{ opacity: 0, scale: .86, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: 1.8 }} transition={{ delay: .35, duration: .9, ease: [0.16, 1, 0.3, 1] }}>
        <div className="portrait-sticker sticker-top"><Heart size={16} fill="currentColor" /> Доброжелательно</div>
        <img src="/images/alina-portrait.jpg" alt="Алина Тураева, репетитор" decoding="async" fetchPriority="high" />
        <div className="portrait-sticker sticker-bottom"><span>1–4</span> классы</div>
      </motion.div>

      <motion.div className="hero-note note-left" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .7 }}><BookOpen size={23} /><span>Все материалы<br />предоставляю</span></motion.div>
      <motion.div className="hero-note note-right" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .8 }}><MapPin size={23} /><span>Екатеринбург<br />Шарташский рынок</span></motion.div>
    </section>
  );
}

function Marquee() {
  const items = ['Математика', 'Русский язык', 'Домашние задания', 'Подготовка к контрольным'];
  return <div className="marquee"><motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 25, ease: 'linear', repeat: Infinity }}>{[...items, ...items].map((item, i) => <span key={i}>{item} <Sparkles /></span>)}</motion.div></div>;
}

function About() {
  return (
    <section className="about section" id="about">
      <motion.div className="section-label" {...fade}>01 — Обо мне</motion.div>
      <div className="about-grid">
        <motion.div className="about-gallery" {...fade}>
          <img className="photo-main" src="/images/alina-city.jpg" alt="Алина в городе" loading="lazy" decoding="async" />
          <motion.img className="photo-small" src="/images/alina-sun.jpg" alt="Алина на прогулке" loading="lazy" decoding="async" whileHover={{ rotate: 0, scale: 1.04 }} />
          <div className="flower-badge">🌸</div>
        </motion.div>
        <motion.div className="about-copy" {...fade} transition={{ ...fade.transition, delay: .12 }}>
          <h2>Здравствуйте!<br />Меня зовут <em>Алина</em></h2>
          <p className="lead">Я помогаю детям полюбить математику и русский язык без страха, скуки и зубрёжки.</p>
          <p>На занятиях всегда дружелюбная и комфортная атмосфера. Материал готовлю заранее, а некоторые темы объясняю через игры. Все необходимые тетради и материалы предоставляю сама.</p>
          <div className="quote"><Sparkles /><p>Моя цель — не просто «прорешать» домашнюю работу, а найти слабые места и объяснить сложные темы понятными словами.</p></div>
        </motion.div>
      </div>
    </section>
  );
}

const lessons = [
  { n: '01', title: 'Математика', text: 'Разбираем трудные темы, учимся рассуждать, решать задачи и уверенно считать.', icon: '＋' },
  { n: '02', title: 'Русский язык', text: 'Закрепляем правила, развиваем грамотность и учимся писать без страха ошибок.', icon: 'А' },
  { n: '03', title: 'Домашняя работа', text: 'Не даю готовые ответы — помогаю понять задание и выполнить его самостоятельно.', icon: '✓' },
  { n: '04', title: 'Занятия с другом', text: 'Мини-группа для детей из одного класса: больше общения, игр и полезной практики.', icon: '☺' },
];

function Lessons() {
  return (
    <section className="lessons section" id="lessons">
      <motion.div className="section-label" {...fade}>02 — Чем помогу</motion.div>
      <motion.div className="section-heading-row" {...fade}><h2>Занятия без<br /><em>лишнего стресса</em></h2><p>Программа подстраивается под знания, темп и цели ребёнка.</p></motion.div>
      <div className="lesson-list">
        {lessons.map((lesson, i) => (
          <motion.article className="lesson-item" key={lesson.title} {...fade} transition={{ ...fade.transition, delay: i * .08 }}>
            <span className="lesson-number">{lesson.n}</span><div className="lesson-icon">{lesson.icon}</div><h3>{lesson.title}</h3><p>{lesson.text}</p><ArrowUpRight />
          </motion.article>
        ))}
      </div>
    </section>
  );
}

const priceCards = [
  { type: 'Индивидуально', place: 'У меня дома', price: '900 ₽', time: '45 минут', tone: 'pink', details: ['Персональная программа', 'Все материалы включены', 'Район Шарташского рынка'] },
  { type: 'Индивидуально', place: 'С выездом', price: '1 100 ₽', time: '45 минут', tone: 'yellow', details: ['Занятие у вас дома', 'Персональная программа', 'Все материалы включены'] },
  { type: 'Вместе с другом', place: 'Мини-группа', price: '700 ₽', time: '50 минут / ребёнок', tone: 'blue', details: ['Дети из одного класса', 'Игровые задания', 'У вас или у меня дома'] },
];

function Prices() {
  return (
    <section className="prices section" id="prices">
      <motion.div className="section-label light" {...fade}>03 — Форматы и стоимость</motion.div>
      <motion.h2 {...fade}>Выберите удобный<br /><em>формат занятий</em></motion.h2>
      <div className="price-grid">
        {priceCards.map((card, i) => (
          <motion.article className={`price-card ${card.tone}`} key={card.place} initial={{ opacity: 0, y: 70, rotate: i === 0 ? -2 : i === 2 ? 2 : 0 }} whileInView={{ opacity: 1, y: 0, rotate: i === 0 ? -1 : i === 2 ? 1 : 0 }} viewport={{ once: true }} transition={{ duration: .75, delay: i * .1 }} whileHover={{ y: -12, rotate: 0 }}>
            <div><span>{card.type}</span><h3>{card.place}</h3></div>
            <div className="price"><strong>{card.price}</strong><small>{card.time}</small></div>
            <ul>{card.details.map(item => <li key={item}><Check size={16} /> {item}</li>)}</ul>
            <a href="#contact">Записаться <ArrowUpRight /></a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [['01', 'Знакомимся', 'Вы рассказываете, с чем нужна помощь и какой результат хотите получить.'], ['02', 'Определяем пробелы', 'На первом занятии спокойно проверяем знания без оценок и давления.'], ['03', 'Строим план', 'Подбираю упражнения и понятный темп именно для вашего ребёнка.']];
  return (
    <section className="process section">
      <motion.div className="section-label" {...fade}>04 — Как всё проходит</motion.div>
      <motion.h2 {...fade}>Понятный путь<br />к <em>уверенным знаниям</em></motion.h2>
      <div className="steps">{steps.map((step, i) => <motion.div key={step[0]} className="step" {...fade} transition={{ ...fade.transition, delay: i * .1 }}><span>{step[0]}</span><h3>{step[1]}</h3><p>{step[2]}</p></motion.div>)}</div>
      <motion.div className="location-card" {...fade}>
        <div><MapPin /><span>Где проходят занятия</span></div><h3>Екатеринбург</h3><p>У меня дома — район Шарташского рынка, рядом со школой №7. Или у вас дома по договорённости.</p>
      </motion.div>
    </section>
  );
}

function Contacts() {
  const openTelegram = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.location.assign(CONTACTS.telegram);
  };

  return (
    <footer className="contacts" id="contact">
      <div className="contact-orb" />
      <motion.div className="contact-content" {...fade}>
        <div className="eyebrow"><MessageCircle size={16} /> Связаться со мной</div>
        <h2>Обсудим, как помочь<br /><em>вашему ребёнку?</em></h2>
        <p>Напишите или позвоните. Отвечу на вопросы и подберу удобное время для первого занятия.</p>
        <div className="contact-links">
          <a href={`tel:${CONTACTS.phoneHref}`}><Phone /> <span><small>Телефон</small>{CONTACTS.phone}</span><ArrowUpRight /></a>
          <a href={`mailto:${CONTACTS.email}`}><Mail /> <span><small>Почта</small>{CONTACTS.email}</span><ArrowUpRight /></a>
        </div>
        <div className="messengers">
          <a href={CONTACTS.telegram} onClick={openTelegram} aria-label="Открыть Telegram Алины" title="Открыть Telegram @a_ahsgw"><Send /> <span>Telegram <small>@a_ahsgw</small></span><ArrowUpRight /></a>
          <a href={CONTACTS.whatsapp} aria-label="Открыть WhatsApp Алины"><MessageCircle /> <span>WhatsApp</span><ArrowUpRight /></a>
        </div>
      </motion.div>
      <div className="footer-bottom"><span>© 2026 Алина Тураева</span><a href="#top">Наверх ↑</a></div>
    </footer>
  );
}

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  return <main><motion.div className="progress" style={{ scaleX }} /><motion.div className="floating-symbol" style={{ y }}>✦</motion.div><Hero /><Marquee /><About /><Lessons /><Prices /><Process /><Contacts /></main>;
}

export default App;
