import { useState, useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { ArrowUpRight, Instagram, Send, ShieldCheck, Clock, Users, Compass, Heart, Lock, CircleHelp as HelpCircle, CircleDollarSign, Wind, TrendingDown, Brain, Sun } from "lucide-react";
import { BookingForm } from "./BookingForm";

const TG_LINK = "https://t.me/prostranstvopsihologii1_bot";
const INSTAGRAM_LINK = "https://www.instagram.com/prostranstvo.psihologii/";

const heroImg =
  "https://images.pexels.com/photos/5253698/pexels-photo-5253698.jpeg?auto=compress&cs=tinysrgb&h=1400&w=1000";
const communityImg =
  "https://images.pexels.com/photos/7155948/pexels-photo-7155948.jpeg?auto=compress&cs=tinysrgb&h=900&w=1000";
const finalImg =
  "https://images.pexels.com/photos/14313678/pexels-photo-14313678.jpeg?auto=compress&cs=tinysrgb&h=900&w=700";

// Block 2 — states (recognising the problem)
const states = [
  {
    no: "01",
    title: "Постоянно думаете о прошлом",
    text: "Снова вспоминаете разговоры, хорошие моменты и то, что хотелось бы изменить.",
  },
  {
    no: "02",
    title: "Осталась обида или злость",
    text: "Вроде бы всё закончилось, но некоторые слова и поступки до сих пор задевают.",
  },
  {
    no: "03",
    title: "Вините себя",
    text: "Думаете, что могли поступить иначе. Снова и снова ищете, где допустили ошибку.",
  },
  {
    no: "04",
    title: "Тревожно за будущее",
    text: "Не знаете, как привыкнуть к жизни без этих отношений и что делать дальше.",
  },
];

// Block 3 — reasons (why it's hard to let go)
const reasons = [
  {
    icon: TrendingDown,
    title: "Осталось много вопросов",
    text: "Вы пытаетесь понять, почему всё произошло именно так и можно ли было что-то изменить.",
  },
  {
    icon: HelpCircle,
    title: "Трудно привыкнуть к переменам",
    text: "Раньше вы многое делали вместе. Теперь приходится привыкать к другой жизни.",
  },
  {
    icon: Heart,
    title: "Воспоминания возвращаются",
    text: "Иногда кажется, что стало легче. Но случайная фотография, песня или место снова напоминают о прошлом.",
  },
  {
    icon: Wind,
    title: "Не знаете, что делать с чувствами",
    text: "Вы можете одновременно скучать, злиться и понимать, что возвращаться не хотите.",
  },
];

// Block 4 — how consultation can help (different layout: vertical list with accents)
const helpDirections = [
  {
    icon: Compass,
    title: "Разобраться в чувствах",
    text: "Понять, почему после расставания остаются обида, тревога, вина или тоска.",
  },
  {
    icon: ShieldCheck,
    title: "Посмотреть на ситуацию иначе",
    text: "Разобраться в произошедшем без постоянных обвинений себя или бывшего партнёра.",
  },
  {
    icon: Brain,
    title: "Понять, что вам сейчас нужно",
    text: "Определить, что особенно беспокоит и на что стоит обратить внимание.",
  },
  {
    icon: Sun,
    title: "Найти следующие шаги",
    text: "Обсудить, что может помочь вам справляться с переживаниями и двигаться дальше.",
  },
];

// Block 5 — what to expect on the consultation (3 steps)
const steps = [
  {
    num: "01",
    title: "Расскажете о своей ситуации",
    text: "Вы сможете поделиться тем, что произошло и что беспокоит вас сейчас.",
  },
  {
    num: "02",
    title: "Разберётесь в переживаниях",
    text: "Психолог поможет лучше понять ваши чувства и причины беспокойства.",
  },
  {
    num: "03",
    title: "Обсудите, что делать дальше",
    text: "Вместе вы определите, какие шаги могут помочь именно в вашей ситуации.",
  },
];

// Block 6 — community principles
const principles = [
  { icon: Users, text: "Индивидуальные онлайн-консультации" },
  { icon: Clock, text: "Внимательное отношение к вашей ситуации" },
  { icon: Heart, text: "Без осуждения и навязанных решений" },
  { icon: Lock, text: "Возможность получить поддержку, не выходя из дома" },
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
    title: "Выберите время",
    text: "Мы свяжемся с вами и поможем подобрать удобное время консультации.",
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
      ? "bg-deep hover:bg-ink text-white shadow-[0_8px_24px_#0d6e6c40] hover:shadow-[0_12px_30px_#0a3d3c50]"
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

  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <header className="relative md:sticky md:top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md py-2.5 md:py-4">
        <div className="w-full max-w-[1160px] mx-auto px-4 md:px-6 flex justify-between items-center gap-3 md:gap-5">
          <a href="#top" className="flex items-center gap-2 md:gap-3 no-underline text-ink min-w-0">
            <span className="flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-sage">
              <img
                src="/images/Минималистичныи_зеленыи_логотип_с_лотосом.webp"
                alt="Логотип Пространства психологии"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="font-sans text-lg md:text-xl font-bold leading-tight truncate">
              Пространство психологии
              <span className="hidden sm:block font-sans text-[11px] tracking-[0.16em] uppercase text-muted mt-0.5">
                Психологическое сообщество
              </span>
            </span>
          </a>
          <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
            <div className="text-[13px] md:text-[13px] text-muted hidden lg:block mr-3">
              Консультация психолога
            </div>
            <a
              href={TG_LINK}
              aria-label="Telegram-бот"
              data-event="telegram-click"
              className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full bg-sage text-deep transition-all duration-200 hover:bg-deep hover:text-white hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
            >
              <Send className="h-5 w-5" strokeWidth={1.5} />
            </a>
            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full bg-sage text-deep transition-all duration-200 hover:bg-deep hover:text-white hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
            >
              <Instagram className="h-5 w-5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero — «Это про меня, здесь мне могут помочь» */}
        <section ref={heroRef} className="hero-section relative overflow-hidden py-12 md:py-16">
          <div className="w-full max-w-[1160px] mx-auto px-6 grid md:grid-cols-[1.05fr_0.95fr] gap-8 md:gap-[6%] items-center">
            <div className="order-1 md:order-1 reveal">
              <Eyebrow className="hidden md:block">Пространство психологии</Eyebrow>
              <h1 className="text-[32px] md:text-[56px] leading-[1.15] my-4 md:my-5">
                Отношения закончились. Почему внутри всё ещё неспокойно?
              </h1>
              <p className="text-lg leading-[1.6] text-body max-w-[530px] mb-3">
                Вы можете скучать, злиться, винить себя или чувствовать пустоту.
              </p>
              <p className="text-lg leading-[1.6] text-body max-w-[530px] mb-3">
                Даже если расставание было вашим решением, переживания не всегда проходят сразу.
                На индивидуальной консультации психолог поможет разобраться в чувствах и понять, как двигаться дальше.
              </p>
              <div className="flex flex-col items-start gap-2.5 text-base md:text-[16px] text-deep mb-5">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 shrink-0" /> Онлайн · 60 минут
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CircleDollarSign className="w-4 h-4 shrink-0" /> Стоимость консультации — <span className="font-sans font-semibold tabular-nums tracking-normal">19</span> долларов
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" /> Не почувствуете пользы — вернём деньги
                </span>
              </div>
              <CTAButton onOpenForm={openForm}>Записаться на консультацию</CTAButton>
            </div>
            <div className="image-frame order-2 md:order-2 h-[380px] md:h-[560px] bg-[#c8e4e4] overflow-hidden reveal reveal-delay-1">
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

        {/* 2. Знакомы ли вам эти состояния? */}
        <section className="editorial-section relative overflow-hidden bg-paper py-14 md:py-24">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6 max-w-[700px] mx-auto text-center">
              Узнаёте себя?
            </h2>
            <p className="text-base md:text-[18px] text-muted mb-10 leading-[1.7] max-w-[700px] mx-auto text-center">
              После расставания бывает по-разному. Возможно, что-то из этого вам знакомо.
            </p>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {states.map((s, i) => (
                <article
                  key={s.no}
                  className={`botanical-card bg-cream p-6 md:p-8 border border-line min-h-[170px] reveal reveal-delay-${i + 1}`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage font-sans text-base font-bold tabular-nums text-deep leading-none mb-3">
                    {s.no}
                  </span>
                  <h3 className="text-[24px] md:text-[24px] leading-[1.35] my-2.5">{s.title}</h3>
                  <p className="text-base md:text-[16px] text-muted m-0 leading-[1.6]">{s.text}</p>
                </article>
              ))}
            </div>
            <p className="font-sans text-[24px] md:text-[30px] font-semibold leading-[1.4] text-deep mt-10 max-w-[860px] mx-auto text-center">
              Возможно, вам знакомо сразу несколько таких чувств. Необязательно справляться с ними в одиночку.
            </p>
          </div>
        </section>

        {/* 3. Почему так сложно отпустить прошлые отношения? */}
        <section className="reasons-section relative overflow-hidden py-14 md:py-24">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <div className="text-center max-w-[700px] mx-auto">
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Почему после расставания так трудно успокоиться?
              </h2>
              <p className="text-base md:text-[18px] text-muted mt-4">
                Даже когда отношения закончились, чувства не исчезают сразу. И это может происходить по разным причинам.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3.5 mt-10">
              {reasons.map((r, i) => (
                <article
                  key={r.title}
                  className={`reason-card bg-paper p-6 md:p-8 border border-line reveal reveal-delay-${i + 1}`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-leaf text-deep mb-4">
                    <r.icon className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="text-[24px] md:text-[24px] leading-[1.35] mb-2">{r.title}</h3>
                  <p className="text-base md:text-[16px] text-muted m-0 leading-[1.6]">{r.text}</p>
                </article>
              ))}
            </div>
            <blockquote className="font-sans text-[20px] md:text-[26px] font-medium leading-[1.45] text-deep mt-10 max-w-[700px] mx-auto text-center border-l-4 border-olive pl-6 md:pl-8">
              Необязательно искать ответы на все вопросы самостоятельно. Иногда разговор с психологом помогает лучше понять, что с вами происходит.
            </blockquote>
          </div>
        </section>

        {/* 4. Чем может быть полезна консультация психолога? */}
        <section className="help-section relative overflow-hidden bg-paper py-14 md:py-24">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <div className="text-center max-w-[700px] mx-auto">
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Чем может помочь консультация психолога?
              </h2>
              <p className="text-base md:text-[18px] text-muted mt-4">
                На консультации можно спокойно поговорить о том, что вас беспокоит, и вместе со специалистом разобраться в ситуации.
              </p>
            </div>
            <div className="mt-10 space-y-3.5 max-w-[760px] mx-auto">
              {helpDirections.map((d, i) => (
                <article
                  key={d.title}
                  className={`help-item flex items-start gap-4 md:gap-5 bg-cream p-6 md:p-7 border border-line rounded-[3px] reveal reveal-delay-${i + 1}`}
                >
                  <span className="flex h-11 w-11 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-sage text-deep mt-0.5">
                    <d.icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="text-[20px] md:text-[22px] leading-[1.35] mb-1.5">{d.title}</h3>
                    <p className="text-base md:text-[16px] text-muted m-0 leading-[1.6]">{d.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="font-sans text-[20px] md:text-[26px] font-medium leading-[1.45] text-deep mt-10 max-w-[700px] mx-auto text-center">
              Вам не нужно заранее знать, с чего начать разговор. Можно просто рассказать о том, что вас беспокоит.
            </p>
          </div>
        </section>

        {/* 5. Что вас ждёт на консультации? — 3 шага */}
        <section className="steps-section relative overflow-hidden py-14 md:py-24">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <div className="text-center max-w-[700px] mx-auto">
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Что вас ждёт на консультации?
              </h2>
              <p className="text-base md:text-[18px] text-muted mt-4">
                Это индивидуальный разговор с психологом. Вам не нужно специально готовиться или подбирать правильные слова.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-3.5 mt-10">
              {steps.map((s, i) => (
                <article
                  key={s.title}
                  className={`step-card bg-paper p-6 md:p-7 border-t-2 border-olive reveal reveal-delay-${i + 1}`}
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage font-sans text-base font-bold tabular-nums text-deep leading-none">
                      {s.num}
                    </span>
                    <h3 className="text-[24px] md:text-[24px] leading-[1.35] m-0">{s.title}</h3>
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

        {/* 6. Как мы можем вам помочь — сообщество */}
        <section className="portrait-section relative overflow-hidden py-14 md:py-24">
          <div className="w-full max-w-[1160px] mx-auto px-6 grid md:grid-cols-[0.85fr_1.15fr] gap-8 md:gap-[7%] items-center">
            <div className="image-frame h-[340px] md:h-[500px] bg-[#bedede] overflow-hidden">
              <img
                src={communityImg}
                alt="Женщина на скамье у спокойного пейзажа"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Пространство психологии
              </h2>
              <p className="text-base md:text-[18px] text-muted mb-4 leading-[1.6]">
                «Пространство психологии» — место, где можно получить психологическую поддержку, когда в жизни становится непросто.
                Мы помогаем людям разобраться в переживаниях, отношениях и сложных жизненных ситуациях.
                Вы можете говорить о своих чувствах открыто, без страха осуждения.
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

        {/* 7. Стоимость консультации */}
        <section className="price-section relative overflow-hidden py-14 md:py-24">
          <div className="w-full max-w-[760px] mx-auto px-6 text-center">
            <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
              Первый шаг к пониманию себя
            </h2>
            <div className="mt-8 p-8 md:p-12 bg-paper border border-line shadow-[0_22px_65px_#0a3d3c18] reveal">
              <div className="font-sans font-bold tabular-nums tracking-[-0.02em] text-[58px] md:text-[64px] leading-[1.1] text-deep my-4">
                19 $
              </div>
              <p className="font-sans text-2xl md:text-2xl font-semibold text-ink mb-2">
                Стоимость консультации — <span className="font-sans font-semibold tabular-nums tracking-normal">19</span> долларов
              </p>
              <p className="text-base md:text-[18px] text-muted mb-7">
                Индивидуальная онлайн-консультация с психологом. 60 минут, чтобы спокойно поговорить о вашей ситуации,
                разобраться в чувствах и обсудить возможные следующие шаги.
              </p>
              <CTAButton onOpenForm={openForm}>Записаться за 19 $</CTAButton>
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

        {/* 8. Как записаться на консультацию? */}
        <section className="soft-section relative overflow-hidden bg-cream py-14 md:py-24">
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

        {/* 9. Финальный экран */}
        <section className="final-section bg-deep text-white py-14 md:py-20">
          <div className="w-full max-w-[1160px] mx-auto px-6 grid md:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-[7%] items-center">
            <div>
              <Eyebrow className="text-leaf">Ваш следующий шаг</Eyebrow>
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6 text-white">
                Необязательно переживать расставание в одиночку
              </h2>
              <p className="text-[17px] md:text-[18px] text-[#b8d8d8] mb-7 max-w-[520px] leading-[1.6]">
                Возможно, вы уже многое перепробовали, чтобы почувствовать себя лучше.
                Если переживания продолжают беспокоить, вы можете обсудить их с психологом.
                Иногда первый шаг — просто рассказать о том, что происходит внутри.
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-base md:text-[16px] text-[#b8d8d8] mb-7">
                <span className="inline-flex items-center gap-1.5">
                  Онлайн · 60 минут · 19 $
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
            <div className="image-frame h-[300px] md:h-[420px] bg-[#0a3d3c] overflow-hidden">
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

      <footer className="bg-darkdeep text-[#8db8b8] text-[13px] md:text-[13px] py-6 pb-28">
        <div className="w-full max-w-[1160px] mx-auto px-6 flex flex-col sm:flex-row sm:justify-between gap-2">
          <span>© Пространство психологии</span>
          <span>Консультация психолога · 60 минут онлайн · 19 $</span>
        </div>
      </footer>

      <button
        type="button"
        onClick={openForm}
        data-event="telegram-click"
        aria-label="Записаться на консультацию"
        className={`fixed left-3 right-3 bottom-[60px] md:left-auto md:right-6 md:bottom-[72px] z-40 inline-flex items-center justify-center gap-2 bg-cream text-deep hover:bg-white no-underline px-5 py-3.5 text-base md:text-[16px] font-bold tracking-[0.045em] rounded-[3px] shadow-[0_8px_30px_#0a3d3c50] ring-1 ring-deep/30 transition-all duration-300 hover:-translate-y-0.5 md:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep ${
          showSticky
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none md:opacity-100 md:translate-y-0 md:pointer-events-auto"
        }`}
      >
        <Send className="w-4 h-4" />
        Записаться на консультацию
        <ArrowUpRight className="w-4 h-4" />
      </button>

      {formOpen && <BookingForm onClose={() => setFormOpen(false)} />}

      {/* Analytics: Meta Pixel — PageView in index.html, ViewContent on load, Lead on Telegram click (NOT Purchase). Purchase fires only after confirmed payment, which happens off-site in Telegram; if server-side confirmation becomes available, fire fbq('track','Purchase',{value:19,currency:'USD'}) from that callback. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
        if (typeof fbq !== 'undefined') {
          fbq('track', 'ViewContent', { content_name: 'Rasstavanie', value: 19, currency: 'USD' });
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
