/* =========================================================
   CASES — card dei casi di analisi
   ---------------------------------------------------------
   Lo scorrimento è quello nativo del contenitore (scroll-snap):
   swipe, trackpad e barra funzionano anche senza questo file.
   Qui: frecce (con stato disabilitato a inizio/fine), frecce da
   tastiera, e la rotazione della card con i dettagli sul retro.
   Una sola card girata alla volta; il lato nascosto è `inert`,
   così tastiera e screen reader leggono solo quello visibile.
   ========================================================= */
import { reduceMotion } from "./state.js";
import { I18N } from "../i18n/dictionary.js";

const lang = () => (document.documentElement.lang === "en" ? "en" : "it");

export function initCases() {
  const track = document.querySelector("[data-cases]");
  if (!track) return;
  const section = track.closest("section");
  const cards = [...track.querySelectorAll(".cs-card")];
  const [prev, next] = section.querySelectorAll(".cs-arrow");
  let first = 0, frame = 0, flipped = null;

  /* indice della prima card allineata a sinistra */
  const firstVisible = () => {
    const x = track.scrollLeft;
    let best = 0, dist = Infinity;
    cards.forEach((c, i) => { const d = Math.abs(c.offsetLeft - x); if (d < dist) { dist = d; best = i; } });
    return best;
  };
  const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;

  function sync() {
    first = firstVisible();
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = atEnd();
  }

  function go(i) {
    i = Math.max(0, Math.min(cards.length - 1, i));
    track.scrollTo({ left: cards[i].offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
  }

  function flip(card, on) {
    if (on && flipped && flipped !== card) flip(flipped, false);
    const front = card.querySelector(".cs-front"), back = card.querySelector(".cs-back");
    const open = card.querySelector(".cs-open");
    card.classList.toggle("is-flipped", on);
    front.inert = on; back.inert = !on;
    open.setAttribute("aria-expanded", String(on));
    flipped = on ? card : null;
    if (on) {
      back.querySelector(".cs-back-scroll").scrollTop = 0;
      /* la card girata entra tutta nel binario */
      const l = card.offsetLeft, r = l + card.offsetWidth;
      if (l < track.scrollLeft || r > track.scrollLeft + track.clientWidth) go(cards.indexOf(card));
      setTimeout(() => card.querySelector(".cs-close").focus({ preventScroll: true }), reduceMotion ? 0 : 320);
    } else {
      open.focus({ preventScroll: true });
    }
  }

  cards.forEach(card => {
    card.querySelector(".cs-open").addEventListener("click", () => flip(card, true));
    card.querySelector(".cs-close").addEventListener("click", () => flip(card, false));
  });
  [prev, next].forEach(b => b.addEventListener("click", () => go(first + +b.dataset.step)));

  track.addEventListener("scroll", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(sync);
  }, { passive: true });
  track.addEventListener("keydown", e => {
    if (e.target !== track) return;
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); go(first + step); }
  });
  section.addEventListener("keydown", e => {
    if (e.key === "Escape" && flipped) flip(flipped, false);
  });
  addEventListener("resize", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => { track.scrollTo({ left: cards[first].offsetLeft }); sync(); });
  });

  /* etichette accessibili nella lingua attiva (i18n.js cambia <html lang>) */
  function syncLabels() {
    const dict = I18N[lang()];
    section.querySelectorAll("[data-i18n-label]").forEach(el => {
      const v = dict[el.dataset.i18nLabel];
      if (v) el.setAttribute("aria-label", v);
    });
    cards.forEach(card => {
      const name = card.querySelector(".cs-name").textContent.trim();
      card.querySelector(".cs-open").setAttribute("aria-label", `${dict["cases.details"] || "Details"}: ${name}`);
    });
  }
  syncLabels();
  new MutationObserver(syncLabels).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  sync();
}
