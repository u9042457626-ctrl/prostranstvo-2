import { useState, useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { ArrowUpRight, MessageCircle, Send, ShieldCheck, Users, Heart, Lock, Check } from "lucide-react";
import { BookingForm } from "./BookingForm";

const TG_LINK = "https://t.me/prostranstvo_psihologii";
const MAX_LINK = "https://max.ru/u/f9LHodD0cOIKokIuWjhsXc-0eFyenee1irAqLiCcWJU3FF1zKLVIGgjhuHE";

const heroImg =
  "https://images.pexels.com/photos/11116485/pexels-photo-11116485.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const communityImg =
  "https://images.pexels.com/photos/6510278/pexels-photo-6510278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const finalImg =
  "https://images.pexels.com/photos/40234896/pexels-photo-40234896.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

// Block 2 — states (recognising the problem)
const states = [
  "После развода вы постоянно испытываете внутреннее напряжение.",
  "Накопилось много злости, обиды или чувства вины.",
  "Будущее вызывает тревогу и неопределённость.",
  "Не хватает сил и желания что-либо делать.",
  "Сложно привыкнуть к изменившейся жизни.",
  "Эмоции мешают заниматься повседневными делами.",
];

// Block 4 — how a psychologist can help
const helpDirections = [
  "Справиться с тревогой и внутренним напряжением.",
  "Разобраться в своих чувствах и переживаниях.",
  "Научиться справляться с обидой, злостью и чувством вины.",
  "Вернуть уверенность в себе.",
  "Перестать бояться будущего.",
  "Постепенно адаптироваться к новой жизни.",
];

// Block 5 — what to expect on the consultation (4 steps)
const steps = [
  { num: "01", text: "Вы рассказываете психологу о своей ситуации и переживаниях." },
  { num: "02", text: "Вместе с психологом разбираетесь в своём эмоциональном состоянии." },
  { num: "03", text: "Определяете, что мешает вам восстановиться после развода." },
  { num: "04", text: "Намечаете конкретные шаги, которые помогут справиться с переживаниями." },
];

// Block 6 — community principles
const principles = [
  { icon: Users, text: "Индивидуальный подбор психолога под вашу ситуацию." },
  { icon: Lock, text: "Конфиденциальность консультаций." },
  { icon: Heart, text: "Бережное отношение без осуждения." },
  { icon: ShieldCheck, text: "Профессиональная психологическая помощь." },
];

// Block 8 — how to sign up (3 steps)
const applySteps = [
  {
    num: "01",
    title: "Оставьте заявку",
    text: "Нажмите кнопку записи и ответьте на несколько коротких вопросов.",
  },
  {
    num: "02",
    title: "Согласуем удобное время",
    text: "Мы свяжемся с вами после получения заявки и согласуем удобное время для онлайн-консультации.",
  },
  {
    num: "03",
    title: "Поговорите с психологом",
    text: "В назначенное время подключитесь к индивидуальной онлайн-консультации.",
  },
];

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`text-[11px] md:text-[12px] leading-[1.5] tracking-[0.19em] uppercase font-bold text-rose2 ${className}`}
    >
      {children}
    </div>
  );
}

function CTAButton({
  children,
  variant = "deep",
  className = "",
  onOpenForm,
}: {
  children: ReactNode;
  variant?: "deep" | "outline";
  className?: string;
  onOpenForm: () => void;
}) {
  const base =
    variant === "deep"
      ? "bg-deep hover:bg-ink text-white shadow-[0_8px_24px_#355b5240] hover:shadow-[0_12px_30px_#233c3650]"
      : "bg-transparent border-2 border-deep text-deep hover:bg-deep hover:text-white";
  return (
    <button
      type="button"
      onClick={onOpenForm}
      data-event="telegram-click"
      className={`group inline-flex items-center justify-center gap-3 ${base} no-underline px-7 py-4 text-base md:text-[16px] font-bold tracking-[0.045em] rounded-[3px] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep ${className}`}
    >
      {children}
      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}

function AppRasstavanie() {
  const heroRef = useRef<HTMLElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const openForm = () => setFormOpen(true);

  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;
      setShowSticky(window.scrollY > hero.offsetHeight);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const scrollToHash = () => {
      const targetId = window.location.hash.slice(1);
      if (!targetId) return;
      document.getElementById(targetId)?.scrollIntoView({ behavior: "auto", block: "start" });
    };

    window.addEventListener("hashchange", scrollToHash);
    // Run once the page is settled: at mount and again after images/layout shift scrolling.
    window.requestAnimationFrame(scrollToHash);
    window.addEventListener("load", scrollToHash, { once: true });
    const settleTimer = window.setTimeout(scrollToHash, 400);

    return () => {
      window.removeEventListener("hashchange", scrollToHash);
      window.removeEventListener("load", scrollToHash);
      window.clearTimeout(settleTimer);
    };
  }, []);

  // Anchor-less navigation always starts at the very top, even if the browser
  // or an in-app webview restored a previous scroll position after load.
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo(0, 0);
    const timer = window.setTimeout(() => {
      if (!window.location.hash) window.scrollTo(0, 0);
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <header className="relative md:sticky md:top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md py-2.5 md:py-4">
        <div className="w-full max-w-[1160px] mx-auto px-4 md:px-6 flex justify-between items-center gap-3 md:gap-5">
          <a href="#top" className="flex items-center gap-2 md:gap-3 no-underline text-ink min-w-0">
            <span className="flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-sage">
              <img
                src="/images/logo-header.webp"
                alt="Логотип Пространства психологии"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="font-sans text-[13px] sm:text-lg md:text-xl font-bold leading-[1.12] text-deep">
              <span className="block sm:hidden">Пространство</span>
              <span className="block sm:hidden">психологии</span>
              <span className="hidden sm:inline">Пространство психологии</span>
              <span className="hidden sm:block font-sans text-[11px] tracking-[0.16em] uppercase text-rose2 mt-0.5">
                Психологическое сообщество
              </span>
            </span>
          </a>
          <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
            <div className="text-[13px] md:text-[13px] text-muted hidden lg:block mr-3">
              Психолог после развода — онлайн
            </div>
            <a
              href={TG_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать нам в Telegram"
              className="flex h-9 md:h-10 items-center justify-center gap-1.5 rounded-[4px] bg-sage px-3 text-deep transition-all duration-200 hover:bg-deep hover:text-white hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
            >
              <Send className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.5} />
              <span className="hidden md:inline text-sm font-bold tracking-[0.02em]">Написать в Telegram</span>
              <span className="md:hidden text-xs font-bold tracking-[0.02em]">Telegram</span>
            </a>
            <a
              href={MAX_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать нам в MAX"
              className="flex h-9 md:h-10 items-center justify-center gap-1.5 rounded-[4px] bg-sage px-3 text-deep transition-all duration-200 hover:bg-deep hover:text-white hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
            >
              <MessageCircle className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.5} />
              <span className="hidden md:inline text-sm font-bold tracking-[0.02em]">Написать в MAX</span>
              <span className="md:hidden text-xs font-bold tracking-[0.02em]">MAX</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section ref={heroRef} className="hero-section relative overflow-hidden py-12 md:py-16">
          <div className="w-full max-w-[1160px] mx-auto px-6 grid md:grid-cols-[1.05fr_0.95fr] gap-8 md:gap-[6%] items-center">
            <div className="order-1 md:order-1 reveal">
              <h1 className="text-[32px] md:text-[56px] leading-[1.15] my-4 md:my-5">
                Психолог после развода — онлайн
              </h1>
              <p className="text-lg leading-[1.6] text-body max-w-[530px] mb-3">
                Поможем спокойно пройти через развод и вернуть опору в жизни.
              </p>
              <div className="flex flex-col items-start gap-2.5 text-base md:text-[16px] text-deep mb-5 bg-cream border border-line rounded-[3px] px-5 py-4">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" /> Онлайн — 60 минут
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Check className="w-4 h-4 shrink-0" /> Стоимость — <span className="font-sans font-bold tabular-nums tracking-normal">1 500 ₽</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Check className="w-4 h-4 shrink-0" /> Не почувствуете пользу — вернём деньги
                </span>
              </div>
              <CTAButton onOpenForm={openForm}>Записаться на консультацию</CTAButton>
              <p className="text-sm md:text-[14px] text-muted mt-3 leading-[1.5]">
                Оставьте заявку, и мы свяжемся с вами, чтобы согласовать удобное время.
              </p>
            </div>
            <div className="image-frame order-2 md:order-2 h-[380px] md:h-[560px] bg-[#e4ece5] overflow-hidden reveal reveal-delay-1">
              <img
                src={heroImg}
                alt="Женщина у окна в спокойной утренней обстановке"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* 2. Узнаёте себя? */}
        <section className="editorial-section relative overflow-hidden bg-paper py-14 md:py-24">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6 max-w-[700px] mx-auto text-center">
              Узнаёте себя?
            </h2>
            <p className="text-base md:text-[18px] text-muted mb-10 leading-[1.7] max-w-[700px] mx-auto text-center">
              После развода бывает по-разному. Возможно, что-то из этого вам знакомо.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {states.map((s, i) => (
                <article
                  key={s}
                  className={`botanical-card relative bg-cream p-6 md:p-8 pt-7 border border-line reveal reveal-delay-${(i % 3) + 1}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-5 font-sans text-[40px] md:text-[48px] font-bold leading-none text-deep/15 tabular-nums select-none"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base md:text-[17px] text-ink m-0 leading-[1.6] pr-8">{s}</p>
                </article>
              ))}
            </div>
            <p className="font-sans text-[24px] md:text-[30px] font-semibold leading-[1.4] text-deep mt-10 max-w-[860px] mx-auto text-center">
              Даже если решение о разводе приняли вы сами, пережить этот период бывает непросто.
            </p>
          </div>
        </section>

        {/* 3. Чем поможет психолог? */}
        <section id="help" className="help-section relative overflow-hidden bg-paper py-14 md:py-24">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <div className="text-center max-w-[700px] mx-auto">
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Чем поможет психолог?
              </h2>
              <p className="text-base md:text-[18px] text-muted mt-4">
                На консультации можно спокойно поговорить о том, что вас беспокоит, и вместе со специалистом разобраться в ситуации.
              </p>
            </div>
            <div className="mt-10 grid gap-3 max-w-[820px] mx-auto">
              {helpDirections.map((d, i) => (
                <article
                  key={d}
                  className={`help-item flex items-center gap-4 md:gap-5 bg-paper border border-line border-l-4 border-l-olive rounded-[3px] px-5 md:px-7 py-6 md:py-5 reveal reveal-delay-${(i % 3) + 1}`}
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-full bg-sage font-sans text-base md:text-[15px] font-bold tabular-nums text-deep leading-none"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base md:text-[17px] text-ink m-0 leading-[1.6]">{d}</p>
                </article>
              ))}
            </div>
            <p className="font-sans text-[20px] md:text-[26px] font-medium leading-[1.45] text-deep mt-10 max-w-[700px] mx-auto text-center">
              Вам не нужно заранее знать, с чего начать разговор. Можно просто рассказать о том, что вас беспокоит.
            </p>
          </div>
        </section>

        {/* 4. Как проходит консультация? — 4 этапа */}
        <section id="consultation" className="steps-section relative overflow-hidden py-14 md:py-24">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <div className="text-center max-w-[700px] mx-auto">
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Как проходит консультация?
              </h2>
              <p className="text-base md:text-[18px] text-muted mt-4">
                Во время первой консультации психолог поможет разобраться в ситуации, определить основные сложности и наметить дальнейшие шаги. Вам не нужно специально готовиться или подбирать правильные слова.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-10">
              {steps.map((s, i) => (
                <article
                  key={s.num}
                  className={`step-card bg-paper p-6 md:p-7 border-t-2 border-olive reveal reveal-delay-${i + 1}`}
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage font-sans text-base font-bold tabular-nums text-deep leading-none">
                      {s.num}
                    </span>
                  </div>
                  <p className="text-base md:text-[16px] text-muted m-0 leading-[1.6]">{s.text}</p>
                </article>
              ))}
            </div>
            <p className="font-sans text-[20px] md:text-[26px] font-medium leading-[1.45] text-deep mt-10 max-w-[700px] mx-auto text-center">
              Здесь вас не будут осуждать или решать за вас. Вы сможете спокойно поговорить о том, что для вас важно.
            </p>
            <div className="text-center mt-10">
              <CTAButton variant="outline" onOpenForm={openForm}>Записаться на консультацию</CTAButton>
            </div>
          </div>
        </section>

        {/* 5. Сообщество «Пространство психологии» */}
        <section className="portrait-section relative overflow-hidden py-14 md:py-24">
          <div className="w-full max-w-[1160px] mx-auto px-6 grid md:grid-cols-[0.85fr_1.15fr] gap-8 md:gap-[7%] items-center">
            <div className="image-frame h-[340px] md:h-[500px] bg-[#dfe7df] overflow-hidden">
              <img
                src={communityImg}
                alt="Женщина с длинными волосами со спины у окна смотрит на горы"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Пространство психологии
              </h2>
              <p className="text-base md:text-[18px] text-muted mb-4 leading-[1.6]">
                Мы — сообщество психологов, которые помогают людям справляться с эмоциональными
                трудностями во время развода и после него.
              </p>
              <p className="font-sans text-[20px] md:text-[24px] font-semibold leading-[1.4] text-deep mb-4">
                Что важно в нашей работе
              </p>
              <div className="space-y-3">
                {principles.map((p) => (
                  <div key={p.text} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage text-deep mt-0.5">
                      <p.icon className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                    <span className="text-base md:text-[16px] text-muted leading-[1.6]">{p.text}</span>
                  </div>
                ))}
              </div>
              <p className="text-base md:text-[18px] text-muted mt-6 leading-[1.6]">
                Вы можете начать с разговора о том, что чувствуете сейчас.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Стоимость консультации */}
        <section id="price" className="price-section relative overflow-hidden py-14 md:py-24">
          <div className="w-full max-w-[760px] mx-auto px-6 text-center">
            <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
              Стоимость консультации
            </h2>
            <div className="mt-8 p-8 md:p-12 bg-paper border border-line shadow-[0_22px_65px_#263e3920] reveal">
              <div className="font-sans font-bold tabular-nums tracking-[-0.02em] text-[58px] md:text-[64px] leading-[1.1] text-deep my-4">
                1 500 ₽
              </div>
              <p className="font-sans text-2xl md:text-2xl font-semibold text-ink mb-2">
                Стоимость первой консультации — <span className="font-sans font-semibold tabular-nums tracking-normal">1 500</span> ₽
              </p>
              <p className="text-base md:text-[18px] text-muted mb-7">
                Индивидуальная онлайн-консультация с психологом. 60 минут, чтобы спокойно поговорить о вашей ситуации,
                разобраться в переживаниях и обсудить возможные следующие шаги.
              </p>
              <CTAButton onOpenForm={openForm}>Записаться на консультацию</CTAButton>
            </div>
            <div className="mt-6 flex gap-4 text-left bg-sage p-7 md:p-8 items-start">
              <ShieldCheck className="w-8 h-8 text-deep shrink-0 mt-1" />
              <div>
                <h3 className="text-[22px] md:text-[28px] leading-[1.3] mb-3">Гарантия возврата денег</h3>
                <p className="text-base md:text-[16px] text-muted m-0 leading-[1.6]">
                  Если после консультации вы почувствуете, что она не была для вас полезной, мы вернём стоимость консультации.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Как записаться на консультацию? */}
        <section id="booking" className="soft-section relative overflow-hidden bg-cream py-14 md:py-24">
          <div className="w-full max-w-[900px] mx-auto px-6">
            <div className="text-center">
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Как записаться на консультацию?
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-3.5 mt-10">
              {applySteps.map((s, i) => (
                <div
                  key={s.num}
                  className={`bg-paper p-6 md:p-7 border border-line reveal reveal-delay-${i + 1}`}
                >
                  <div className="flex flex-col gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage font-sans text-base font-bold tabular-nums text-deep leading-none">
                      {s.num}
                    </span>
                    <h3 className="text-[20px] md:text-[20px] leading-[1.35] m-0">{s.title}</h3>
                    <p className="text-base md:text-[16px] text-muted m-0 leading-[1.6]">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <CTAButton onOpenForm={openForm}>Записаться на консультацию</CTAButton>
            </div>
          </div>
        </section>

        {/* 8. Финальный экран */}
        <section className="final-section bg-darkdeep text-white py-14 md:py-20">
          <div className="w-full max-w-[1160px] mx-auto px-6 grid md:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-[7%] items-center">
            <div>
              <Eyebrow className="text-leaf">Ваш следующий шаг</Eyebrow>
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6 text-white">
                Необязательно переживать развод в одиночку
              </h2>
              <p className="text-[17px] md:text-[18px] text-[#d9e3dd] mb-7 max-w-[520px] leading-[1.6]">
                Независимо от того, кто принял решение о разводе, вы можете обратиться за психологической поддержкой
                и постепенно восстановить эмоциональное равновесие.
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-base md:text-[16px] text-[#d9e3dd] mb-7">
                <span className="inline-flex items-center gap-1.5">
                  Онлайн · 60 минут · 1 500 ₽ · Не почувствуете пользу — вернём деньги
                </span>
              </div>
              <CTAButton
                variant="outline"
                className="border-white text-white hover:bg-white hover:!text-deep"
                onOpenForm={openForm}
              >
                Записаться на консультацию
              </CTAButton>
            </div>
            <div className="image-frame h-[300px] md:h-[420px] bg-[#233c36] overflow-hidden">
              <img
                src={finalImg}
                alt="Женщина идёт по осеннему парку в мягком свете"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1B2D28] text-[#a6b8ad] text-[13px] md:text-[13px] py-6 pb-28 border-t border-white/10">
        <div className="w-full max-w-[1160px] mx-auto px-6 flex flex-col items-start text-left gap-4">
          <span>© Пространство психологии</span>
          <span>Консультация психолога · 60 минут онлайн · 1 500 ₽</span>
          <span className="flex flex-wrap justify-start gap-2">
            <a
              href={TG_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать нам в Telegram"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[4px] bg-sage px-3 text-deep transition-all duration-200 hover:bg-deep hover:text-white hover:-translate-y-0.5"
            >
              <Send className="h-4 w-4" strokeWidth={1.5} />
              <span className="text-xs font-bold tracking-[0.02em]">Написать в Telegram</span>
            </a>
            <a
              href={MAX_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать нам в MAX"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[4px] bg-sage px-3 text-deep transition-all duration-200 hover:bg-deep hover:text-white hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span className="text-xs font-bold tracking-[0.02em]">Написать в MAX</span>
            </a>
          </span>
        </div>
      </footer>

      <div
        className={`fixed left-3 right-3 bottom-[60px] md:left-auto md:right-6 md:bottom-[72px] z-40 flex items-stretch gap-2 transition-all duration-300 ${
          showSticky
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none md:opacity-100 md:translate-y-0 md:pointer-events-auto"
        }`}
      >
        <button
          type="button"
          onClick={openForm}
          data-event="telegram-click"
          aria-label="Записаться на консультацию"
          className="min-w-0 flex-1 inline-flex items-center justify-center gap-2 bg-cream text-deep hover:bg-white no-underline px-3 py-3.5 text-[13px] leading-[1.25] md:px-5 md:text-[16px] md:leading-normal font-bold tracking-[0.045em] rounded-[3px] shadow-[0_8px_30px_#233c3650] ring-1 ring-deep/30 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
        >
          <Send className="w-4 h-4 shrink-0" />
          <span>Записаться на консультацию</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </button>
        <a
          href={MAX_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Открыть диалог в MAX"
          className="md:hidden inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[3px] bg-sage px-3 text-sm font-bold text-deep shadow-[0_8px_30px_#233c3650] ring-1 ring-deep/30 transition-all duration-300 hover:bg-deep hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
          MAX
        </a>
      </div>

      {formOpen && <BookingForm onClose={() => setFormOpen(false)} />}

      {/* Analytics: Meta Pixel — PageView in index.html, ViewContent on load, Lead on sign-up click (NOT Purchase). Purchase fires only after confirmed payment, which happens off-site; if server-side confirmation becomes available, fire fbq('track','Purchase',{value:1500,currency:'RUB'}) from that callback. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
        if (typeof fbq !== 'undefined') {
          fbq('track', 'ViewContent', { content_name: 'Rasstavanie', value: 1500, currency: 'RUB' });
          document.querySelectorAll('[data-event="telegram-click"]').forEach(function(el){
            el.addEventListener('click', function(){ fbq('track', 'Lead', { content_name: 'Rasstavanie' }); });
          });
        }
      `,
        }}
      />
    </div>
  );
}

export default AppRasstavanie;
