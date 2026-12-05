import { useEffect } from "react";
import { ArrowLeft, Check, Clock, Send, ShieldCheck, RussianRuble } from "lucide-react";

export function ThankYou() {
  useEffect(() => {
    document.title = "Спасибо! Ваша заявка принята | Пространство психологии";

    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "noindex, nofollow");
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <header className="border-b border-line bg-paper/90 backdrop-blur-md py-2.5 md:py-4">
        <div className="w-full max-w-[1160px] mx-auto px-4 md:px-6 flex justify-between items-center gap-3 md:gap-5">
          <a href="/" className="flex items-center gap-2 md:gap-3 no-underline text-ink min-w-0">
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
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center py-16 md:py-24">
        <div className="w-full max-w-[640px] mx-auto px-6 text-center">
          <div className="bg-paper border border-line shadow-[0_22px_65px_#0a3d3c18] p-8 md:p-12 reveal">
            <span className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-sage text-deep mb-6">
              <Check className="w-8 h-8" strokeWidth={1.5} />
            </span>
            <h1 className="text-[30px] md:text-[44px] leading-[1.2] my-4">
              Спасибо! Ваша заявка принята.
            </h1>
            <p className="text-base md:text-[18px] text-muted leading-[1.6] mb-8">
              Мы свяжемся с вами в ближайшее время, чтобы согласовать удобное время консультации с психологом.
            </p>
            <div className="grid gap-2.5 w-full max-w-[440px] mx-auto !text-left mb-8">
              <div className="flex items-center justify-start gap-3 bg-cream border border-line rounded-[3px] px-4 py-3 text-base md:text-[16px] text-deep !text-left">
                <Clock className="w-5 h-5 shrink-0" />
                <span className="!text-left">Онлайн — 60 минут</span>
              </div>
              <div className="flex items-center justify-start gap-3 bg-cream border border-line rounded-[3px] px-4 py-3 text-base md:text-[16px] text-deep font-semibold !text-left">
                <RussianRuble className="w-5 h-5 shrink-0" />
                <span className="!text-left">Стоимость — <span className="font-sans font-bold tabular-nums tracking-normal">1 500 ₽</span></span>
              </div>
              <div className="flex items-start justify-start gap-3 bg-cream border border-line rounded-[3px] px-4 py-3 text-base md:text-[16px] text-deep font-semibold !text-left">
                <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
                <span className="!text-left">Не почувствуете пользу — вернём деньги</span>
              </div>
            </div>
            <a
              href="/"
              className="group inline-flex items-center justify-center gap-3 bg-deep hover:bg-ink text-white no-underline px-7 py-4 text-base md:text-[16px] font-bold tracking-[0.045em] rounded-[3px] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              Вернуться на главную
            </a>
          </div>
          <p className="text-sm md:text-[14px] text-muted mt-6 leading-[1.5] inline-flex items-center gap-1.5">
            <Send className="w-4 h-4" />
            Если удобно, вы также можете написать нам в Telegram — ссылка в подвале сайта.
          </p>
        </div>
      </main>

      <footer className="bg-darkdeep text-[#8db8b8] text-[13px] py-6">
        <div className="w-full max-w-[1160px] mx-auto px-6 flex flex-col sm:flex-row sm:justify-between gap-2">
          <span>© Пространство психологии</span>
          <span>Консультация психолога · 60 минут онлайн · 1 500 ₽</span>
        </div>
      </footer>
    </div>
  );
}
