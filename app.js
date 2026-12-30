/* Configure real contact destinations here. Leave a value empty to hide that channel. */
const TELEGRAM_HANDLE = "";
const WHATSAPP_NUMBER = "";
const CONTACT_EMAIL = "";
const LAVA_TOP_URL = "";

const COPY = {
 en: {
  availability:"Available for custom builds", navProjects:"Projects", navCapabilities:"Capabilities", navContact:"Contact",
  eyebrow:"CLIENT-SIDE INTERACTIVE TOOLS · ZERO BACKEND OVERHEAD",
  heroTitle:"Custom calculators, configurators, and commerce tools built for conversion.",
  heroDescription:"Fast, self-contained HTML5/CSS3/Vanilla JS web applications hosted on GitHub Pages or embedded into any existing website — no monthly SaaS fees or heavy frameworks.",
  explore:"Explore Live Demos ↓", request:"Request a Custom Tool", buildNote:"BUILD PRINCIPLES",
  principle1:"No framework runtime", principle2:"No backend dependency", principle3:"Readable source code", principle4:"Deployable anywhere",
  heroMetaLeft:"INDEPENDENT WEB ENGINEERING", heroMetaRight:"HTML · CSS · JAVASCRIPT",
  selectedWork:"SELECTED WORK / 2026", projectsTitle:"Live projects",
  projectsIntro:"Three focused tools. Each one solves a defined commercial workflow and runs entirely in the browser.",
  liveDemo:"LIVE DEMO", roiReadout:"PROJECTED REVENUE / 6 MONTHS", solarReadout:"SYSTEM CONFIGURATION",
  arrayCapacity:"ARRAY CAPACITY", taxCredit:"TAX CREDIT", panels:"PANELS", compatibility:"COMPATIBILITY", validated:"VALIDATED",
  catalogReadout:"CATALOG / ORDER SUMMARY", orderTotal:"ORDER TOTAL", connected:"CONNECTED",
  project01:"PROJECT 01", project02:"PROJECT 02", project03:"PROJECT 03",
  roiTitle:"B2B ROI & Retainer Estimator", roiDescription:"Interactive agency pricing and ad-spend return modeler with a six-month cumulative revenue projection.",
  keyFeatures:"KEY FEATURES", roiFeatures:"Real-time financial modeling, Canvas chart, shareable URL state, and client-side PNG quote export.",
  solarTitle:"Residential Solar & Battery Configurator", solarDescription:"An engineering hardware planner calculating energy offset, 30% federal tax credit economics, and inverter/array compatibility.",
  solarFeatures:"Electrical compatibility validation, up to three saved build comparisons, and UTF-8 CSV specification export.",
  commerceTitle:"Google Sheets E-Commerce & Order Builder", commerceDescription:"A low-maintenance B2B/D2C catalog synced from a Google Sheets CSV feed, with live stock and volume pricing tiers.",
  commerceFeatures:"Custom CSV parser with local fallback catalog, instant search and filters, persistent cart, and Telegram/WhatsApp order dispatch.",
  launchDemo:"Launch Live Demo", deliveryStandard:"DELIVERY STANDARD / 03", capabilitiesTitle:"Built to stay simple.",
  capabilitiesIntro:"A practical architecture that keeps ownership, operating costs, and future changes straightforward.",
  cap1Title:"Zero Lock-In Architecture", cap1Text:"Runs on static hosting — GitHub Pages, Netlify, Vercel, or an existing website. No database and no recurring server bills.",
  cap2Title:"Bilingual & Localized", cap2Text:"Native EN/RU interfaces, tabular currency formatting, and clear data exports: PNG, CSV, and structured messenger orders.",
  cap3Title:"Fast Turnaround & Integration", cap3Text:"Clean, documented source code, ready for standalone deployment or integration through an iframe or script.",
  contactKicker:"START WITH THE WORKFLOW", contactTitle:"What should the tool make easier?",
  contactIntro:"Describe the outcome and the essential inputs. The brief builder will format a concise project request you can send or copy.",
  scopeTitle:"Quick Project Scope Builder", localOnly:"LOCAL · NO FORM SUBMISSION",
  toolType:"TOOL TYPE", typeRoi:"ROI / Pricing Calculator", typeConfigurator:"Product Configurator", typeCatalog:"Google Sheets Catalog", typeCustom:"Custom Web Tool",
  interfaceLanguage:"INTERFACE LANGUAGE", projectNote:"PROJECT NOTE",
  notePlaceholder:"What should the tool calculate, configure, or automate?",
  copyBrief:"Copy Project Brief", sendVia:"SEND VIA",
  channelNotice:"Copy the brief, then share it through your preferred channel.",
  copied:"Project brief copied.", copyFailed:"Copy failed. Select and copy the brief manually.",
  footerLine:"Independent client-side web engineering · HTML / CSS / JavaScript",
  backTop:"Back to top ↑", footerNote:"Built for ownership, speed, and straightforward maintenance.",
  briefTitle:"Project brief", briefType:"Tool type", briefLang:"Interface language", briefDetails:"Project details",
  noDetails:"Not specified", emailSubject:"Project inquiry — Camypau Web Tools"
 },
 ru: {
  availability:"Открыт для индивидуальных проектов", navProjects:"Проекты", navCapabilities:"Возможности", navContact:"Контакты",
  eyebrow:"ИНТЕРАКТИВНЫЕ ИНСТРУМЕНТЫ · БЕЗ СОБСТВЕННОГО БЭКЕНДА",
  heroTitle:"Калькуляторы, конфигураторы и инструменты продаж для коммерческих задач.",
  heroDescription:"Быстрые автономные веб-приложения на HTML5, CSS3 и Vanilla JavaScript. Размещение на GitHub Pages или интеграция в существующий сайт — без ежемесячной SaaS-подписки и тяжёлых фреймворков.",
  explore:"Открыть демо ↓", request:"Обсудить разработку", buildNote:"ПРИНЦИПЫ РАЗРАБОТКИ",
  principle1:"Без среды фреймворка", principle2:"Без серверной зависимости", principle3:"Понятный исходный код", principle4:"Размещение где угодно",
  heroMetaLeft:"НЕЗАВИСИМАЯ ВЕБ-РАЗРАБОТКА", heroMetaRight:"HTML · CSS · JAVASCRIPT",
  selectedWork:"ИЗБРАННЫЕ ПРОЕКТЫ / 2026", projectsTitle:"Рабочие проекты",
  projectsIntro:"Три прикладных инструмента. Каждый решает конкретную коммерческую задачу и полностью работает в браузере.",
  liveDemo:"ДЕМО ДОСТУПНО", roiReadout:"ПРОГНОЗ ВЫРУЧКИ / 6 МЕСЯЦЕВ", solarReadout:"КОНФИГУРАЦИЯ СИСТЕМЫ",
  arrayCapacity:"МОЩНОСТЬ МАССИВА", taxCredit:"НАЛОГОВЫЙ ВЫЧЕТ", panels:"ПАНЕЛИ", compatibility:"СОВМЕСТИМОСТЬ", validated:"ПРОВЕРЕНО",
  catalogReadout:"КАТАЛОГ / СОСТАВ ЗАКАЗА", orderTotal:"СУММА ЗАКАЗА", connected:"СИНХРОНИЗАЦИЯ",
  project01:"ПРОЕКТ 01", project02:"ПРОЕКТ 02", project03:"ПРОЕКТ 03",
  roiTitle:"Калькулятор ROI и стоимости B2B-сопровождения", roiDescription:"Интерактивная модель агентского ценообразования и окупаемости рекламных расходов с прогнозом совокупной выручки на шесть месяцев.",
  keyFeatures:"ОСНОВНЫЕ ФУНКЦИИ", roiFeatures:"Финансовые расчёты в реальном времени, график на Canvas, передача состояния через URL и экспорт коммерческого расчёта в PNG на стороне клиента.",
  solarTitle:"Конфигуратор солнечных панелей и аккумуляторов", solarDescription:"Инженерный подбор оборудования с расчётом покрытия энергопотребления, экономики федерального налогового вычета 30% и совместимости инвертора с массивом панелей.",
  solarFeatures:"Проверка электрической совместимости, сравнение до трёх сохранённых конфигураций и экспорт спецификации в UTF-8 CSV.",
  commerceTitle:"Интернет-каталог и сборщик заказов на Google Sheets", commerceDescription:"Каталог B2B/D2C с синхронизацией через CSV из Google Sheets, актуальными остатками и оптовыми ценовыми уровнями.",
  commerceFeatures:"Собственный CSV-парсер с локальным резервным каталогом, быстрый поиск и фильтры, сохраняемая корзина и отправка заказа в Telegram или WhatsApp.",
  launchDemo:"Открыть демо", deliveryStandard:"СТАНДАРТ РАЗРАБОТКИ / 03", capabilitiesTitle:"Простая архитектура.",
  capabilitiesIntro:"Практичный подход, который сохраняет контроль над проектом и упрощает эксплуатацию и дальнейшие изменения.",
  cap1Title:"Без привязки к платформе", cap1Text:"Работает на статическом хостинге: GitHub Pages, Netlify, Vercel или существующем сайте. Без базы данных и регулярных расходов на сервер.",
  cap2Title:"Два языка и локализация", cap2Text:"Интерфейсы на русском и английском, корректное отображение денежных значений и понятный экспорт данных: PNG, CSV и структурированные заказы для мессенджеров.",
  cap3Title:"Быстрая разработка и интеграция", cap3Text:"Чистый документированный исходный код для отдельного размещения или интеграции через iframe либо скрипт.",
  contactKicker:"НАЧНЁМ С БИЗНЕС-ЗАДАЧИ", contactTitle:"Какую задачу должен упростить инструмент?",
  contactIntro:"Опишите желаемый результат и основные входные данные. Конструктор подготовит краткое описание проекта, которое можно скопировать или отправить.",
  scopeTitle:"Краткое описание проекта", localOnly:"ЛОКАЛЬНО · БЕЗ ОТПРАВКИ ФОРМЫ",
  toolType:"ТИП ИНСТРУМЕНТА", typeRoi:"Калькулятор ROI / стоимости", typeConfigurator:"Конфигуратор продукта", typeCatalog:"Каталог на Google Sheets", typeCustom:"Другой веб-инструмент",
  interfaceLanguage:"ЯЗЫК ИНТЕРФЕЙСА", projectNote:"ОПИСАНИЕ ЗАДАЧИ",
  notePlaceholder:"Что должен рассчитывать, подбирать или автоматизировать инструмент?",
  copyBrief:"Скопировать описание", sendVia:"ОТПРАВИТЬ ЧЕРЕЗ",
  channelNotice:"Скопируйте описание и отправьте его удобным способом.",
  copied:"Описание проекта скопировано.", copyFailed:"Не удалось скопировать. Выделите текст и скопируйте вручную.",
  footerLine:"Независимая клиентская веб-разработка · HTML / CSS / JavaScript",
  backTop:"Наверх ↑", footerNote:"Разработка с упором на контроль, скорость и простоту поддержки.",
  briefTitle:"Запрос на разработку", briefType:"Тип инструмента", briefLang:"Язык интерфейса", briefDetails:"Описание задачи",
  noDetails:"Не указано", emailSubject:"Запрос на разработку — Camypau Web Tools"
 }
};

const toolLabels = {
 en:{roi:"ROI / Pricing Calculator",configurator:"Product Configurator",catalog:"Google Sheets Catalog",custom:"Custom Web Tool"},
 ru:{roi:"Калькулятор ROI / стоимости",configurator:"Конфигуратор продукта",catalog:"Каталог на Google Sheets",custom:"Другой веб-инструмент"}
};

const languageButtons = [...document.querySelectorAll("[data-lang]")];
const briefType = document.getElementById("toolType");
const briefLanguage = document.getElementById("briefLanguage");
const noteField = document.getElementById("projectNote");
const feedback = document.getElementById("copyFeedback");

function getLanguage() {
  try {
    const saved = localStorage.getItem("camypau-portfolio-language");
    if (saved === "en" || saved === "ru") return saved;
  } catch (_) {}
  return "en";
}

let currentLanguage = getLanguage();

function applyLanguage(language) {
  currentLanguage = language === "ru" ? "ru" : "en";
  const dictionary = COPY[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = currentLanguage === "ru"
    ? "Camypau Web Tools — Разработка веб-инструментов"
    : "Camypau Web Tools — Client-Side Web Engineering";
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.textContent = dictionary[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.placeholder = dictionary[key];
  });
  languageButtons.forEach(button => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  [...briefType.options].forEach(option => {
    option.textContent = toolLabels[currentLanguage][option.value];
  });
  if (feedback) feedback.textContent = "";
  updateContactLinks();
  try { localStorage.setItem("camypau-portfolio-language", currentLanguage); } catch (_) {}
}

function buildBrief() {
  const d = COPY[currentLanguage];
  const note = noteField.value.trim();
  return [
    d.briefTitle,
    "",
    d.briefType + ": " + toolLabels[currentLanguage][briefType.value],
    d.briefLang + ": " + briefLanguage.value,
    d.briefDetails + ": " + (note || d.noDetails)
  ].join("\n");
}

async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const temporary = document.createElement("textarea");
  temporary.value = value;
  temporary.setAttribute("readonly", "");
  temporary.style.position = "fixed";
  temporary.style.opacity = "0";
  document.body.appendChild(temporary);
  temporary.select();
  const success = document.execCommand("copy");
  temporary.remove();
  if (!success) throw new Error("Clipboard unavailable");
}

function normalizeTelegram(value) {
  return value.trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?t\.me\//, "").replace(/\/$/, "");
}
function normalizePhone(value) { return value.replace(/[^\d]/g, ""); }

function updateContactLinks() {
  const message = buildBrief();
  const telegram = document.getElementById("telegramLink");
  const whatsapp = document.getElementById("whatsappLink");
  const email = document.getElementById("emailLink");
  const lava = document.getElementById("lavaLink");
  const handle = normalizeTelegram(TELEGRAM_HANDLE);
  const phone = normalizePhone(WHATSAPP_NUMBER);
  telegram.hidden = !handle;
  if (handle) telegram.href = "https://t.me/" + encodeURIComponent(handle) + "?text=" + encodeURIComponent(message);
  whatsapp.hidden = !phone;
  if (phone) whatsapp.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  email.hidden = !CONTACT_EMAIL.trim();
  if (CONTACT_EMAIL.trim()) email.href = "mailto:" + CONTACT_EMAIL.trim() + "?subject=" + encodeURIComponent(COPY[currentLanguage].emailSubject) + "&body=" + encodeURIComponent(message);
  lava.hidden = !LAVA_TOP_URL.trim();
  if (LAVA_TOP_URL.trim()) lava.href = LAVA_TOP_URL.trim();
}

languageButtons.forEach(button => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});
[briefType, briefLanguage, noteField].forEach(control => {
  control.addEventListener("input", updateContactLinks);
  control.addEventListener("change", updateContactLinks);
});
document.getElementById("copyBrief").addEventListener("click", async () => {
  try {
    await copyText(buildBrief());
    feedback.textContent = COPY[currentLanguage].copied;
  } catch (_) {
    feedback.textContent = COPY[currentLanguage].copyFailed;
  }
});
document.getElementById("year").textContent = String(new Date().getFullYear());
applyLanguage(currentLanguage);
