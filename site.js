const storageKey = "error.ee.lang";
const root = document.documentElement;
const buttons = Array.from(document.querySelectorAll("[data-set-lang]"));

function setLang(lang) {
  const next = lang === "en" ? "en" : "et";
  root.dataset.lang = next;
  root.lang = next;
  document.querySelectorAll("[data-href-et][data-href-en]").forEach((anchor) => {
    anchor.href = anchor.dataset[next === "en" ? "hrefEn" : "hrefEt"];
  });
  try {
    localStorage.setItem(storageKey, next);
  } catch {
    // Ignore storage failures in restricted contexts.
  }
  buttons.forEach((button) => {
    const active = button.dataset.setLang === next;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("is-active", active);
  });
}

let initialLang = "et";
try {
  initialLang = localStorage.getItem(storageKey) || initialLang;
} catch {
  // Use the default when storage is unavailable.
}

buttons.forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.setLang));
});

setLang(initialLang);
