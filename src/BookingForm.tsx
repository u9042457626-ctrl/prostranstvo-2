import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { supabase } from "./lib/supabaseClient";
import { ArrowUpRight, Check, Phone, Send, Wind, X, MessageCircle, Smartphone } from "lucide-react";

type ContactMethod = "max" | "telegram" | "whatsapp" | "call";

const CONTACT_OPTIONS: { id: ContactMethod; label: string; icon: typeof Send }[] = [
  { id: "max", label: "MAX", icon: Smartphone },
  { id: "telegram", label: "Telegram", icon: Send },
  { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
  { id: "call", label: "Звонок", icon: Phone },
];

type Status = "idle" | "sending" | "success" | "error";

export function BookingForm({ onClose }: { onClose: () => void }) {
  const [method, setMethod] = useState<ContactMethod>("telegram");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    dialogRef.current?.querySelector<HTMLElement>("button, input, textarea")?.focus();
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || status === "sending") return;
    setStatus("sending");
    try {
      const { error } = await supabase.from("consultation_requests").insert({
          contact_method: method,
          name: name.trim(),
          phone: phone.trim(),
          comment: comment.trim() || null,
        });
      if (error) throw error;

      // Best effort: notify via Telegram without blocking the success screen
      try {
        await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/notify-consultation-request`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            },
            body: JSON.stringify({
              name: name.trim(),
              phone: phone.trim(),
              comment: comment.trim() || null,
              contact_method: method,
            }),
          },
        );
      } catch {
        // notification failure should not affect the user flow
      }

      setStatus("success");
      // Redirect happens only after the request was saved successfully
      setTimeout(() => {
        window.location.assign("/thank-you");
      }, 1200);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/60 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Запись на консультацию"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-[520px] max-h-[92vh] supports-[height:100dvh]:max-h-[92dvh] overflow-y-auto overscroll-contain bg-paper border border-line shadow-[0_22px_65px_#0a3d3c30] rounded-t-[6px] sm:rounded-[3px] p-6 md:p-8"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h3 className="text-[24px] md:text-[28px] leading-[1.25] m-0">Запись на консультацию</h3>
            <p className="text-base md:text-[16px] text-muted mt-1.5 mb-0 leading-[1.6]">
              Оставьте заявку — мы свяжемся с вами и подберём удобное время.
              Стоимость первой консультации — <span className="font-semibold text-deep">1 500 ₽</span>, 60 минут, онлайн.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть форму"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage text-deep transition-all duration-200 hover:bg-deep hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {status === "success" ? (
          <div className="text-center py-8">
            <span className="flex h-14 w-14 mx-auto items-center justify-center rounded-full bg-sage text-deep mb-5">
              <Check className="w-7 h-7" strokeWidth={1.5} />
            </span>
            <h4 className="text-[22px] md:text-[26px] leading-[1.3] mt-0 mb-3">Заявка отправлена</h4>
            <p className="text-base md:text-[16px] text-muted leading-[1.6] mt-0 mb-7">
              Спасибо, {name.trim()}. Мы свяжемся с вами в ближайшее время и обсудим вашу ситуацию.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-3 bg-deep hover:bg-ink text-white no-underline px-7 py-4 text-base md:text-[16px] font-bold tracking-[0.045em] rounded-[3px] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
            >
              Готово
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-5">
            <fieldset className="border-0 p-0 m-0">
              <legend className="text-[13px] font-bold tracking-[0.08em] uppercase text-deep mb-2.5 p-0">
                Как с вами связаться?
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {CONTACT_OPTIONS.map((opt) => {
                  const active = method === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMethod(opt.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-center gap-2 px-4 py-3 rounded-[3px] border-2 text-base md:text-[16px] font-bold tracking-[0.02em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep ${
                        active
                          ? "border-deep bg-deep text-white shadow-[0_6px_18px_#0d6e6c40]"
                          : "border-line bg-transparent text-ink hover:border-deep hover:text-deep"
                      }`}
                    >
                      <opt.icon className="w-4 h-4" strokeWidth={1.5} />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="block">
              <span className="block text-[13px] font-bold tracking-[0.08em] uppercase text-deep mb-2">Ваше имя</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={80}
                autoComplete="name"
                placeholder="Как к вам обращаться"
                className="w-full px-4 py-3.5 text-base md:text-[16px] leading-[1.5] bg-cream border border-line rounded-[3px] text-ink placeholder:text-muted/70 focus:outline-none focus:border-deep focus:ring-2 focus:ring-deep/20 transition-all duration-200"
              />
            </label>

            <label className="block">
              <span className="block text-[13px] font-bold tracking-[0.08em] uppercase text-deep mb-2">
                Номер телефона
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                maxLength={25}
                autoComplete="tel"
                inputMode="tel"
                placeholder="+7 900 000-00-00"
                className="w-full px-4 py-3.5 text-base md:text-[16px] leading-[1.5] bg-cream border border-line rounded-[3px] text-ink placeholder:text-muted/70 focus:outline-none focus:border-deep focus:ring-2 focus:ring-deep/20 transition-all duration-200"
              />
            </label>

            <label className="block">
              <span className="block text-[13px] font-bold tracking-[0.08em] uppercase text-deep mb-2">
                Комментарий <span className="font-medium normal-case tracking-normal text-muted">(необязательно)</span>
              </span>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                maxLength={1000}
                placeholder="Например, кратко о том, что вас беспокоит или в какое время удобно связаться"
                className="w-full px-4 py-3.5 text-base md:text-[16px] leading-[1.5] bg-cream border border-line rounded-[3px] text-ink placeholder:text-muted/70 resize-y focus:outline-none focus:border-deep focus:ring-2 focus:ring-deep/20 transition-all duration-200"
              />
            </label>

            {status === "error" && (
              <p className="flex items-start gap-2 text-base md:text-[16px] text-red-700 bg-red-50 border border-red-200 rounded-[3px] px-4 py-3 m-0 leading-[1.5]">
                <Wind className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.5} />
                Не удалось отправить заявку. Попробуйте ещё раз через минуту.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending" || !name.trim() || !phone.trim()}
              className="group inline-flex items-center justify-center gap-3 bg-deep hover:bg-ink text-white shadow-[0_8px_24px_#0d6e6c40] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 no-underline px-7 py-4 text-base md:text-[16px] font-bold tracking-[0.045em] rounded-[3px] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
            >
              {status === "sending" ? "Отправляем…" : "Отправить заявку"}
              {status !== "sending" && (
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
