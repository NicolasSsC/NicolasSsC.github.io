const languageToggle = document.querySelector(".language-toggle");
const languageStorageKey = "portfolio-language";
const supportedLanguages = ["es", "en"];

const translations = [
  ["data-en", null],
  ["data-en-label", "aria-label"],
  ["data-en-content", "content"]
].flatMap(([source, target]) =>
  Array.from(document.querySelectorAll(`[${source}]`), element => ({
    element,
    target,
    es: target ? element.getAttribute(target) : element.textContent,
    en: element.getAttribute(source)
  }))
);

function preferredLanguage() {
  try {
    const saved = localStorage.getItem(languageStorageKey);
    if (supportedLanguages.includes(saved)) {
      return saved;
    }
  } catch {
    // The page can still use the browser language if storage is unavailable.
  }

  const preferences = [...(navigator.languages || []), navigator.language];
  for (const preference of preferences) {
    const language = preference?.toLowerCase().split("-")[0];
    if (supportedLanguages.includes(language)) {
      return language;
    }
  }

  return "es";
}

function showLanguage(language) {
  document.documentElement.lang = language;
  for (const { element, target, ...text } of translations) {
    if (target) {
      element.setAttribute(target, text[language]);
    } else {
      element.textContent = text[language];
    }
  }

  const spanish = language === "es";
  languageToggle.textContent = spanish ? "EN" : "ES";
  languageToggle.setAttribute("aria-label", spanish ? "Cambiar a inglés" : "Switch to Spanish");
}

showLanguage(preferredLanguage());
languageToggle.hidden = false;

languageToggle.addEventListener("click", () => {
  const language = document.documentElement.lang === "es" ? "en" : "es";
  showLanguage(language);

  try {
    localStorage.setItem(languageStorageKey, language);
  } catch {
    // Switching still works for the current page.
  }
});
