/* Add your real contact details below. Empty values hide the corresponding link. */
const TELEGRAM_HANDLE = "@camypau633";
const WHATSAPP_NUMBER = "";
const CONTACT_EMAIL = "";
const LAVA_TOP_URL = "https://app.lava.top/3801793997";

const COPY = {
  en: {
    availability: "Available for custom builds",
    navProjects: "Projects",
    navCapabilities: "Capabilities",
    navContact: "Contact",
    contactKicker: "GET IN TOUCH",
    contactTitle: "Have a project in mind?",
    contactIntro: "Contact me directly to discuss your project, requirements, and next steps."
  },
  ru: {
    availability: "Открыт для индивидуальных проектов",
    navProjects: "Проекты",
    navCapabilities: "Возможности",
    navContact: "Контакты",
    contactKicker: "СВЯЗАТЬСЯ СО МНОЙ",
    contactTitle: "Есть задача для разработки?",
    contactIntro: "Напишите мне напрямую, чтобы обсудить ваш проект, требования и дальнейшие шаги."
  }
};

const languageButtons = [...document.querySelectorAll("[data-lang]")];

function getLanguage() {
  try {
    const saved = localStorage.getItem("camypau-portfolio-language");
    if (saved === "en" || saved === "ru") return saved;
  } catch (_) {}
  return "en";
}

let currentLanguage = getLanguage();

function normalizeTelegram(value) {
  return value.trim()
    .replace(/^@/, "")
    .replace("https://t.me/", "")
    .replace("http://t.me/", "")
    .replace(/\/$/, "");
}

function normalizePhone(value) {
  return value.replace(/[^\d]/g, "");
}

function updateContactLinks() {
  const telegram = document.getElementById("telegramLink");
  const whatsapp = document.getElementById("whatsappLink");
  const email = document.getElementById("emailLink");
  const lava = document.getElementById("lavaLink");

  const handle = normalizeTelegram(TELEGRAM_HANDLE);
  const phone = normalizePhone(WHATSAPP_NUMBER);
  const emailAddress = CONTACT_EMAIL.trim();
  const lavaUrl = LAVA_TOP_URL.trim();

  telegram.hidden = !handle;
  if (handle) telegram.href = "https://t.me/" + encodeURIComponent(handle);

  whatsapp.hidden = !phone;
  if (phone) whatsapp.href = "https://wa.me/" + phone;

  email.hidden = !emailAddress;
  if (emailAddress) email.href = "mailto:" + emailAddress;

  lava.hidden = !lavaUrl;
  if (lavaUrl) lava.href = lavaUrl;
}

function applyLanguage(language) {
  currentLanguage = language === "ru" ? "ru" : "en";
  const dictionary = COPY[currentLanguage];
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.textContent = dictionary[key];
    }
  });

  languageButtons.forEach(button => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.title = currentLanguage === "ru"
    ? "Camypau Web Tools — Разработка веб-инструментов"
    : "Camypau Web Tools — Client-Side Web Engineering";

  try {
    localStorage.setItem("camypau-portfolio-language", currentLanguage);
  } catch (_) {}
}

languageButtons.forEach(button => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

document.getElementById("year").textContent = String(new Date().getFullYear());
updateContactLinks();
applyLanguage(currentLanguage);
