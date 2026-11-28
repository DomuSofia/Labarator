/* ============================================================
   Лекция 08 · script.js
   ============================================================ */
(function(){
"use strict";

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

/* ---------- Частицы фона ---------- */
const particles = $("#particles");
if (particles) {
  for (let i = 0; i < 26; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = (14 + Math.random() * 22) + "s";
    p.style.animationDelay = (-Math.random() * 30) + "s";
    p.style.background = ["var(--cyan)","var(--magenta)","var(--lime)","var(--blue)"][i % 4];
    p.style.opacity = (.25 + Math.random() * .4).toFixed(2);
    particles.appendChild(p);
  }
}

/* ---------- Toast ---------- */
const toast = $("#toast");
let toastTimer;
function showToast(msg){
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- Навигация ---------- */
const menuBtn = $("#menuBtn"), navLinks = $("#navLinks"),
      progressLine = $("#progressLine"), toTop = $("#toTop");

function closeMenu(){
  if (!navLinks || !menuBtn) return;
  navLinks.classList.remove("open");
  menuBtn.setAttribute("aria-expanded","false");
  menuBtn.setAttribute("aria-label","Открыть меню");
}
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  });
  $$(".nav-links a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
}

const sections = $$("main section[id]");
const navMap = new Map($$(".nav-links a").map(a => [a.getAttribute("href").slice(1), a]));
function onScroll(){
  const y = window.scrollY;
  if (progressLine) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressLine.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  }
  if (toTop) toTop.classList.toggle("show", y > 600);
  let current = "";
  for (const sec of sections) if (y >= sec.offsetTop - 140) current = sec.id;
  navMap.forEach((a, id) => a.classList.toggle("active", id === current));
}
window.addEventListener("scroll", onScroll, {passive:true});
onScroll();
if (toTop) toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

/* ---------- Reveal ---------- */
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, {threshold:.12, rootMargin:"0px 0px -40px 0px"});
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("in"));
}

/* ============================================================
   КАРТА ПРОФЕССИИ
   ============================================================ */
const specs = [
  {id:"layout", icon:"🎨", title:"Верстальщик", sub:"HTML · CSS · адаптив",
   desc:"Порог входа самый низкий: здесь учатся думать сетками, отступами и поведением элементов. Основа для всех остальных ролей.",
   tags:["HTML5","CSS3","Flexbox","Grid","Адаптив","Доступность"],
   meters:[["Точность макета",85],["Скорость вёрстки",70]],
   meta:[["Порог входа","низкий"],["Через сколько","2–4 месяца"]]},
  {id:"js", icon:"⚡", title:"Frontend-разработчик", sub:"JavaScript · DOM · API",
   desc:"Оживляет интерфейсы: реакции на действия пользователя, работа с данными сервера, динамические состояния. Ядро профессии.",
   tags:["JavaScript","DOM","Fetch","JSON","localStorage","ES6+"],
   meters:[["Логика и алгоритмы",75],["Работа с данными",80]],
   meta:[["Порог входа","средний"],["Через сколько","4–8 месяцев"]]},
  {id:"framework", icon:"🧩", title:"Framework-разработчик", sub:"React · Vue · Angular",
   desc:"Строит приложения из компонентов: состояние, маршруты, переиспользование. Фреймворк — инструмент, а не замена знания JS.",
   tags:["React","Vue","Компоненты","Состояние","Роутинг"],
   meters:[["Архитектура компонентов",80],["Знание экосистемы",70]],
   meta:[["Порог входа","средний"],["Через сколько","после крепкого JS"]]},
  {id:"ui", icon:"✨", title:"UI-инженер", sub:"Анимации · дизайн-системы",
   desc:"Отвечает за то, чтобы интерфейс не только работал, но и ощущался живым: микровзаимодействия, переходы, библиотеки компонентов.",
   tags:["CSS-анимации","Canvas","SVG","Дизайн-системы","Web Animations"],
   meters:[["Чувство деталей",85],["CSS-мастерство",90]],
   meta:[["Порог входа","средний"],["Через сколько","6–12 месяцев"]]},
  {id:"fullstack", icon:"🛠️", title:"Fullstack", sub:"Frontend + Node.js",
   desc:"Закрывает и клиент, и сервер: понимает весь путь данных от клика до базы. Ценится в малых командах и на фрилансе.",
   tags:["Node.js","Express","SQL","REST","Аутентификация"],
   meters:[["Ширина знаний",80],["Самостоятельность",85]],
   meta:[["Порог входа","высокий"],["Через сколько","10–18 месяцев"]]},
  {id:"lead", icon:"🚀", title:"Frontend-лид", sub:"Архитектура · менторство",
   desc:"Отвечает за качество кода команды, технические решения и рост людей. Больше общения, меньше верстки.",
   tags:["Архитектура","Код-ревью","Менторство","Планирование"],
   meters:[["Системное мышление",90],["Коммуникация",85]],
   meta:[["Порог входа","высокий"],["Через сколько","3+ года практики"]]}
];

const specList = $("#specList"), specDetail = $("#specDetail");
if (specList && specDetail) {
  let currentSpec = 0;
  function renderSpecDetail(i){
    const s = specs[i];
    specDetail.innerHTML = `
      <div class="spec-detail-head">
        <div><span class="badge cyan">${s.sub}</span><h3 style="margin-top:10px">${s.title}</h3></div>
        <div class="spec-ico" aria-hidden="true">${s.icon}</div>
      </div>
      <p>${s.desc}</p>
      <div class="skill-tags">${s.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      ${s.meters.map(m => `
        <div class="meter">
          <div class="meter-label"><span>${m[0]}</span><span>${m[1]}%</span></div>
          <div class="meter-track"><div class="meter-fill" style="width:0" data-w="${m[1]}"></div></div>
        </div>`).join("")}
      <div class="spec-meta">
        <div class="meta-box"><span>Порог входа</span><b>${s.meta[0][1]}</b></div>
        <div class="meta-box"><span>Сроки</span><b>${s.meta[1][1]}</b></div>
      </div>`;
    requestAnimationFrame(() => specDetail.querySelectorAll(".meter-fill")
      .forEach(f => f.style.width = f.dataset.w + "%"));
  }
  specs.forEach((s, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "spec-item";
    btn.setAttribute("role","tab");
    btn.innerHTML = `<span class="spec-ico" aria-hidden="true">${s.icon}</span><span><b>${s.title}</b><small>${s.sub}</small></span>`;
    btn.addEventListener("click", () => {
      currentSpec = i;
      specList.querySelectorAll(".spec-item").forEach((el, j) => el.classList.toggle("active", j === i));
      renderSpecDetail(i);
    });
    specList.appendChild(btn);
  });
  specList.children[0].classList.add("active");
  renderSpecDetail(0);
}

/* ============================================================
   ЛАБОРАТОРИЯ ФРЕЙМВОРКОВ
   ============================================================ */
const frameworks = [
  {name:"Vanilla JS", file:"button.js",
   info:[["Среда","Браузер напрямую"],["Состояние","DOM своими руками"],["Подход","Императивный"],["Порог входа","низкий"]],
   code:`// Vanilla JS: сами читаем и меняем DOM
const btn = document.querySelector("#btn");

function render(count) {
  btn.innerHTML = 'Записаться';
  if (count > 0) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = count;
    btn.appendChild(badge);
  }
}

let count = 3;
btn.addEventListener("click", () => {
  count++;
  render(count); // состояние и DOM держим в голове
});
render(count);`},
  {name:"React", file:"Button.jsx",
   info:[["Среда","Virtual DOM"],["Состояние","useState хук"],["Подход","Декларативный"],["Порог входа","средний"]],
   code:`// React: описываем, как выглядит UI при данном состоянии
import { useState } from "react";

export default function Button({ label, initial = 3 }) {
  const [count, setCount] = useState(initial);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      {label}
      {count > 0 && <span className="badge">{count}</span>}
    </button>
  );
}
// Состояние меняется → React сам пересчитывает DOM`},
  {name:"Vue", file:"Button.vue",
   info:[["Среда","Реактивность Vue"],["Состояние","ref() / reactive()"],["Подход","Декларативный"],["Порог входа","низкий"]],
   code:`<!-- Vue: разметка, логика и стили в одном файле -->
<template>
  <button @click="count++">
    {{ label }}
    <span v-if="count > 0" class="badge">{{ count }}</span>
  </button>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({ label: String });
const count = ref(3);
</script>`},
  {name:"Svelte", file:"Button.svelte",
   info:[["Среда","Компиляция в JS"],["Состояние","переменные"],["Подход","Декларативный"],["Порог входа","низкий"]],
   code:`<!-- Svelte: почти чистый HTML+JS, без виртуального DOM -->
<script>
  export let label = "Записаться";
  let count = 3;
</script>

<button on:click={() => count++}>
  {label}
  {#if count > 0}<span class="badge">{count}</span>{/if}
</button>`}
];

const fwTabs = $("#fwTabs"), fwInfo = $("#fwInfo"), codeOut = $("#codeOut"), codeFile = $("#codeFile");
if (fwTabs && fwInfo && codeOut) {
  let currentFw = 0;
  function renderFw(i){
    currentFw = i;
    const f = frameworks[i];
    fwTabs.querySelectorAll(".tab").forEach((t, j) => t.classList.toggle("active", j === i));
    fwInfo.innerHTML = f.info.map(x => `<div class="fw-box"><span>${x[0]}</span><b>${x[1]}</b></div>`).join("");
    codeOut.textContent = f.code;
    if (codeFile) codeFile.textContent = f.file;
  }
  frameworks.forEach((f, i) => {
    const t = document.createElement("button");
    t.type = "button";
    t.className = "tab";
    t.setAttribute("role","tab");
    t.textContent = f.name;
    t.addEventListener("click", () => renderFw(i));
    fwTabs.appendChild(t);
  });
  renderFw(0);
}

const copyBtn = $("#copyCode");
if (copyBtn && codeOut) {
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(codeOut.textContent)
      .then(() => showToast("Код скопирован"))
      .catch(() => showToast("Не удалось скопировать"));
  });
}

/* ---------- Песочница кнопки ---------- */
const DEFAULTS = {label:"Записаться", count:3, variant:"primary", size:16, radius:12, pad:14,
                  badge:true, disabled:false, glow:true, icon:true};
const sandbox = {
  label: $("#labelInput"), count: $("#countOut"), minus: $("#countMinus"), plus: $("#countPlus"),
  variant: $("#variantSelect"), size: $("#sizeRange"), sizeVal: $("#sizeVal"),
  radius: $("#radiusRange"), radiusVal: $("#radiusVal"),
  pad: $("#padRange"), padVal: $("#padVal"),
  badge: $("#badgeToggle"), disabled: $("#disabledToggle"),
  glow: $("#glowToggle"), icon: $("#iconToggle"),
  btn: $("#demoBtn")
};
if (sandbox.btn) {
  const st = {...DEFAULTS};
  const VARIANTS = {
    primary: "background:var(--grad);color:#06101c;box-shadow:0 10px 30px rgba(0,229,255,.3)",
    ghost:   "background:transparent;border:1px solid var(--line2);color:var(--text)",
    danger:  "background:var(--red);color:#fff;box-shadow:0 10px 30px rgba(255,71,87,.3)",
    success: "background:var(--green);color:#06101c;box-shadow:0 10px 30px rgba(46,229,157,.3)"
  };
  function apply(){
    const style = VARIANTS[st.variant] || VARIANTS.primary;
    sandbox.btn.setAttribute("style", style + `;padding:${st.pad}px ${st.pad*2}px;border-radius:${st.radius}px;font-size:${st.size}px`);
    if (st.glow && st.variant === "primary") sandbox.btn.style.boxShadow = "0 0 34px rgba(0,229,255,.45)";
    sandbox.btn.disabled = st.disabled;
    sandbox.btn.innerHTML = (st.icon ? '<span aria-hidden="true">🚀</span>' : "") +
      `<span>${st.label.replace(/</g,"&lt;")}</span>` +
      (st.badge && st.count > 0 ? `<span class="demo-badge">${st.count}</span>` : "");
    if (sandbox.count) sandbox.count.textContent = st.count;
    if (sandbox.sizeVal) sandbox.sizeVal.textContent = st.size;
    if (sandbox.radiusVal) sandbox.radiusVal.textContent = st.radius;
    if (sandbox.padVal) sandbox.padVal.textContent = st.pad;
  }
  sandbox.btn.addEventListener("click", () => { st.count++; apply(); showToast("Кнопка нажата: счётчик " + st.count); });
  if (sandbox.label) sandbox.label.addEventListener("input", () => { st.label = sandbox.label.value || "Кнопка"; apply(); });
  if (sandbox.minus) sandbox.minus.addEventListener("click", () => { st.count = Math.max(0, st.count - 1); apply(); });
  if (sandbox.plus) sandbox.plus.addEventListener("click", () => { st.count = Math.min(99, st.count + 1); apply(); });
  if (sandbox.variant) sandbox.variant.addEventListener("change", () => { st.variant = sandbox.variant.value; apply(); });
  const bindRange = (el, key, out) => { if (el) el.addEventListener("input", () => { st[key] = +el.value; if(out) out.textContent = el.value; apply(); }); };
  bindRange(sandbox.size, "size", sandbox.sizeVal);
  bindRange(sandbox.radius, "radius", sandbox.radiusVal);
  bindRange(sandbox.pad, "pad", sandbox.padVal);
  const bindToggle = (el, key) => { if (el) el.addEventListener("change", () => { st[key] = el.checked; apply(); }); };
  bindToggle(sandbox.badge, "badge");
  bindToggle(sandbox.disabled, "disabled");
  bindToggle(sandbox.glow, "glow");
  bindToggle(sandbox.icon, "icon");
  const resetBtn = $("#resetSandbox"), randBtn = $("#randomSandbox"), expBtn = $("#exportSandbox");
  if (resetBtn) resetBtn.addEventListener("click", () => { Object.assign(st, DEFAULTS); if(sandbox.label)sandbox.label.value=DEFAULTS.label; if(sandbox.variant)sandbox.variant.value="primary"; ["size","radius","pad"].forEach(k=>{if(sandbox[k])sandbox[k].value=DEFAULTS[k];}); ["badge","glow","icon"].forEach(k=>{if(sandbox[k])sandbox[k].checked=true;}); if(sandbox.disabled)sandbox.disabled.checked=false; apply(); showToast("Настройки сброшены"); });
  if (randBtn) randBtn.addEventListener("click", () => {
    st.variant = ["primary","ghost","danger","success"][Math.floor(Math.random()*4)];
    st.size = 12 + Math.floor(Math.random()*13);
    st.radius = Math.floor(Math.random()*29);
    st.pad = 8 + Math.floor(Math.random()*17);
    st.icon = Math.random() > .5; st.badge = Math.random() > .5;
    apply(); showToast("Случайные настройки применены");
  });
  if (expBtn) expBtn.addEventListener("click", () => {
    const data = JSON.stringify(st, null, 2);
    const blob = new Blob([data], {type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "button-settings.json";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Настройки выгружены в файл");
  });
  apply();
}

/* ============================================================
   ПУТЬ ЗАПРОСА (Интернет)
   ============================================================ */
const flow = [
  {t:"Ввод адреса", s:"my-site.netlify.app",
   d:"Вы печатаете адрес в строке браузера. Пока это просто текст — ни один сервер ещё не знает, что вы хотите открыть сайт.",
   c:"// вы вводите в адресной строке\nmy-site.netlify.app"},
  {t:"Спрос DNS", s:"«Какой IP у домена?»",
   d:"Браузер не умеет открывать сайты по именам — ему нужен числовой IP-адрес. Он спрашивает DNS-сервер, как телефонная книга: по имени находит номер.",
   c:"DNS-запрос: my-site.netlify.app = ?"},
  {t:"Ответ DNS", s:"104.198.14.52",
   d:"DNS возвращает IP-адрес сервера. Теперь браузер знает, куда отправлять запрос. Проверить любую пару можно на dnschecker.org.",
   c:"DNS-ответ: 104.198.14.52"},
  {t:"HTTP-запрос", s:"GET /",
   d:"Браузер устанавливает соединение с сервером и отправляет HTTP-запрос GET / — «дай мне главную страницу».",
   c:"GET / HTTP/1.1\nHost: my-site.netlify.app"},
  {t:"Ответ сервера", s:"200 OK + index.html",
   d:"Сервер находит файл index.html и отвечает кодом 200 OK вместе с содержимым страницы.",
   c:"HTTP/1.1 200 OK\nContent-Type: text/html\n\n<html>...</html>"},
  {t:"Скачивание", s:"style.css и script.js",
   d:"Браузер читает HTML, находит <link> и <script> и скачивает остальные файлы: стили и скрипты.",
   c:'<link rel="stylesheet" href="css/style.css">\n<script src="js/script.js" defer></script>'},
  {t:"Отрисовка", s:"страница на экране",
   d:"Браузер строит DOM из HTML, применяет CSS и выполняет JavaScript — страница отрисована и оживает.",
   c:"DOM + CSSOM → отрисовка на экране"}
];

const flowSteps = $("#flowSteps"), flowDetail = $("#flowDetail");
if (flowSteps && flowDetail) {
  function renderFlowDetail(i){
    const f = flow[i];
    flowSteps.querySelectorAll(".flow-step").forEach((el, j) => el.classList.toggle("active", j === i));
    flowDetail.innerHTML = `<div class="card"><h3>${i+1}. ${f.t}</h3><p>${f.d}</p><div class="flow-code">${f.c.replace(/</g,"&lt;")}</div></div>`;
  }
  flow.forEach((f, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "flow-step";
    btn.setAttribute("role","tab");
    btn.innerHTML = `<span class="flow-num">${i+1}</span><b>${f.t}</b><small>${f.s}</small>`;
    btn.addEventListener("click", () => renderFlowDetail(i));
    flowSteps.appendChild(btn);
  });
  renderFlowDetail(0);
}

/* ============================================================
   КАРЬЕРА
   ============================================================ */
const career = [
  {lvl:"01", name:"Junior", sub:"учусь под присмотром", marker:12, value:"40–80 тыс ₽",
   points:["Выполняет простые задачи по понятным инструкциям","Правит вёрстку и мелкие баги по ревью","Учится читать чужой код и задавать вопросы","Знает HTML, CSS, базовый JavaScript"]},
  {lvl:"02", name:"Middle", sub:"работаю самостоятельно", marker:40, value:"100–180 тыс ₽",
   points:["Закрывает задачи целиком: от постановки до деплоя","Сам находит причину бага и способы решения","Пишет чистый код, который легко поддерживать","Уверенно работает с API и фреймворком"]},
  {lvl:"03", name:"Senior", sub:"отвечаю за решения", marker:72, value:"200–350 тыс ₽",
   points:["Выбирает архитектурные решения и технологии","Проектирует сложные фичи и системы","Помогает команде: ревью, менторство","Отвечает за производительность и надёжность"]},
  {lvl:"04", name:"Lead", sub:"отвечаю за команду", marker:94, value:"350 тыс ₽ +",
   points:["Управляет техническим направлением проекта","Планирует работу и оценивает сроки","Растит команду: найм, обучение, процессы","Отвечает за качество продукта в целом"]}
];

const ladder = $("#ladder"), careerCard = $("#careerCard"),
      salaryMarker = $("#salaryMarker"), salaryValue = $("#salaryValue");
if (ladder && careerCard) {
  function renderCareer(i){
    const c = career[i];
    ladder.querySelectorAll(".rung").forEach((el, j) => el.classList.toggle("active", j === i));
    careerCard.innerHTML = `<div class="spec-detail-head"><div><span class="badge amber">${c.lvl} · ${c.name}</span><h3 style="margin-top:10px">${c.sub}</h3></div></div>
      <ul>${c.points.map(p => `<li>${p}</li>`).join("")}</ul>`;
    if (salaryMarker) salaryMarker.style.left = c.marker + "%";
    if (salaryValue) salaryValue.textContent = c.value;
  }
  career.forEach((c, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "rung";
    btn.setAttribute("role","tab");
    btn.innerHTML = `<span class="lvl">${c.lvl}</span><b>${c.name}</b><small>${c.sub}</small>`;
    btn.addEventListener("click", () => renderCareer(i));
    ladder.appendChild(btn);
  });
  renderCareer(0);
}

/* ============================================================
   ПОРТФОЛИО
   ============================================================ */
const ideas = [
  {t:"Дашборд привычек с фильтрами", d:"Пользователь отмечает прогресс, фильтрует записи по неделям и видит статистику. Данные сохраняются в localStorage, есть пустое состояние и подтверждение удаления.", stack:["HTML","CSS","JS","localStorage"]},
  {t:"Трекер заявок для мастерской", d:"Список заказов со статусами («новая», «в работе», «готово»), поиск по имени клиента и смена статуса кликом. Данные в localStorage.", stack:["JS","Массивы","События","localStorage"]},
  {t:"Каталог рецептов с поиском", d:"Карточки блюд, живой поиск по названию и ингредиентам, фильтр по категориям и страница рецепта без перезагрузки.", stack:["Fetch","JSON","Фильтры","Роутинг на JS"]},
  {t:"Погодный виджет по городу", d:"Ввод названия города, запрос к открытому API погоды, обработка ошибок сети и кэш последнего ответа для офлайн-режима.", stack:["Fetch","API","Обработка ошибок"]},
  {t:"Конструктор резюме с экспортом", d:"Форма с полями, живой предпросмотр слева, валидация полей и кнопка «скачать PDF» через печать страницы.", stack:["Формы","Валидация","Печать"]},
  {t:"Квиз по любому предмету", d:"Вопросы с вариантами, подсчёт баллов, таймер на вопрос и итоговый экран с разбором ошибок.", stack:["JS","Массивы","Таймер"]}
];

const ideaTitle = $("#ideaTitle"), ideaDesc = $("#ideaDesc"), ideaStack = $("#ideaStack"), newIdea = $("#newIdea");
if (newIdea && ideaTitle && ideaDesc && ideaStack) {
  let ideaIdx = 0;
  function renderIdea(i){
    ideaIdx = i;
    ideaTitle.textContent = ideas[i].t;
    ideaDesc.textContent = ideas[i].d;
    ideaStack.innerHTML = ideas[i].stack.map(s => `<span class="tag">${s}</span>`).join("");
  }
  newIdea.addEventListener("click", () => {
    let next;
    do { next = Math.floor(Math.random() * ideas.length); } while (next === ideaIdx);
    renderIdea(next);
  });
  renderIdea(0);
}

const checklistData = [
  ["Живое демо", "Сайт доступен по ссылке, а не только в папке на компьютере"],
  ["Понятный README", "Что за проект, стек, как запустить, скриншот"],
  ["Чистая структура", "Папки и имена файлов говорят сами за себя"],
  ["Адаптив", "Корректно выглядит и на телефоне, и на большом экране"],
  ["Состояния UI", "Загрузка, пустой список, ошибка — всё показано пользователю"],
  ["Доступность", "alt у картинок, label у полей, логичный порядок фокуса"]
];
const checklistEl = $("#portfolioChecklist");
if (checklistEl) {
  const saved = JSON.parse(localStorage.getItem("lec08-checklist") || "[]");
  checklistData.forEach((item, i) => {
    const div = document.createElement("label");
    div.className = "check" + (saved.includes(i) ? " done" : "");
    div.innerHTML = `<input type="checkbox" ${saved.includes(i) ? "checked" : ""}><span><b>${item[0]}</b><small>${item[1]}</small></span>`;
    div.querySelector("input").addEventListener("change", e => {
      const set = new Set(JSON.parse(localStorage.getItem("lec08-checklist") || "[]"));
      e.target.checked ? set.add(i) : set.delete(i);
      localStorage.setItem("lec08-checklist", JSON.stringify([...set]));
      div.classList.toggle("done", e.target.checked);
    });
    checklistEl.appendChild(div);
  });
}

/* ============================================================
   ТЕСТ
   ============================================================ */
(function () {
  "use strict";

  const card = document.getElementById("quizCard");
  if (!card) return;

  const countEl    = document.getElementById("quizCount");
  const barEl      = document.getElementById("quizBar");
  const scoreEl    = document.getElementById("quizScore");
  const nextBtn    = document.getElementById("quizNext");
  const restartBtn = document.getElementById("quizRestart");

  const questions = [
    {
      q: "Что делает DNS?",
      options: [
        "Шифрует данные между браузером и сервером",
        "Переводит домен в IP-адрес",
        "Хранит файлы сайта",
        "Отвечает за дизайн страницы"
      ],
      answer: 1,
      explain: "DNS — «телефонная книга» интернета: переводит понятное имя сайта (ya.ru) в числовой IP-адрес (77.88.55.242)."
    },
    {
      q: "Чем HTTPS отличается от HTTP?",
      options: [
        "Скоростью загрузки",
        "Наличием шифрования данных",
        "Поддержкой только мобильных браузеров",
        "Ничем, это синонимы"
      ],
      answer: 1,
      explain: "HTTPS — тот же HTTP плюс шифрование (буква s — secure). Его обеспечивает SSL-сертификат; сертификаты Let's Encrypt бесплатны."
    },
    {
      q: "Код состояния 404 означает…",
      options: [
        "Всё прошло успешно",
        "Ресурс не найден на сервере",
        "Ошибка на стороне сервера",
        "Доступ запрещён"
      ],
      answer: 1,
      explain: "404 Not Found — сервер жив, но запрошенного файла или страницы на нём нет. 403 — запрещено, 500 — ошибка сервера."
    },
    {
      q: "Скрипт с атрибутом defer выполнится…",
      options: [
        "Сразу, как только браузер его встретит",
        "После построения DOM-дерева",
        "Только по клику пользователя",
        "Никогда — defer отключает скрипт"
      ],
      answer: 1,
      explain: "defer гарантирует: скрипт выполнится после полной загрузки HTML, когда все элементы уже есть в DOM. Поэтому его можно ставить и в <head>."
    },
    {
      q: "Что браузер строит, объединив DOM и CSSOM?",
      options: [
        "Fetch-дерево",
        "Render-дерево",
        "JSON-дерево",
        "Git-дерево"
      ],
      answer: 1,
      explain: "DOM (структура) + CSSOM (правила стилей) → render tree — то, что реально видно. Дальше идут раскладка (layout) и отрисовка (paint)."
    },
    {
      q: "Какие свойства анимируют, чтобы не тормозить страницу?",
      options: [
        "margin и width",
        "transform и opacity",
        "padding и border",
        "font-size и line-height"
      ],
      answer: 1,
      explain: "Изменение стилей заставляет браузер пересчитывать раскладку — это дорого. transform и opacity обрабатываются без пересчёта layout."
    },
    {
      q: "Какое правило JSON верно?",
      options: [
        "Ключи можно писать в одинарных кавычках",
        "После последнего элемента можно ставить запятую",
        "В JSON допустимы комментарии",
        "Ключи и строки — только в двойных кавычках"
      ],
      answer: 3,
      explain: "В JSON ключи и строки — в двойных кавычках, комментарии и висячая запятая запрещены, а числа и true/false/null пишутся без кавычек."
    },
    {
      q: "Какой метод HTTP используют, чтобы создать данные?",
      options: ["GET", "POST", "DELETE", "HEAD"],
      answer: 1,
      explain: "POST — создать (отправка формы, новый комментарий). GET — получить, PUT/PATCH — обновить, DELETE — удалить."
    },
    {
      q: "fetch получил ответ со статусом 404. Что произойдёт?",
      options: [
        "Промис перейдёт в состояние rejected",
        "Браузер покажет ошибку вместо кода",
        "Промис выполнится успешно — проверить надо response.ok",
        "Запрос автоматически повторится"
      ],
      answer: 2,
      explain: "fetch отклоняет промис только при сетевом сбое. Ответ 404/500 для него — «успех», поэтому вручную проверяют response.ok и при необходимости делают throw new Error()."
    },
    {
      q: "Промис в состоянии pending — это значит…",
      options: [
        "Запрос завершился ошибкой",
        "Данные уже получены",
        "Запрос ещё выполняется",
        "Промис удалён из памяти"
      ],
      answer: 2,
      explain: "Три состояния промиса: pending — запрос летит, fulfilled — данные пришли, rejected — что-то пошло не так."
    },
    {
      q: "Какой aria-атрибут сообщает скринридеру, открыто ли бургер-меню?",
      options: [
        "aria-hidden",
        "aria-expanded",
        "aria-selected",
        "aria-modal"
      ],
      answer: 1,
      explain: "aria-expanded показывает состояние (открыто/закрыто), aria-controls указывает, каким элементом управляет кнопка, aria-label — подпись для иконки без текста."
    },
    {
      q: "Что делает команда git push?",
      options: [
        "Скачивает изменения с сервера",
        "Записывает изменения в локальную историю",
        "Отправляет локальные коммиты на удалённый сервер",
        "Создаёт новую папку проекта"
      ],
      answer: 2,
      explain: "Полный цикл: add (подготовить) → commit (записать в историю) → push (отправить на сервер). pull — забрать изменения с сервера."
    }
  ];

  let current = 0;
  let score = 0;
  let answered = false;

  function updateTop() {
    if (countEl) {
      countEl.textContent = current < questions.length
        ? "Вопрос " + (current + 1) + " / " + questions.length
        : "Тест завершён";
    }
    if (scoreEl) scoreEl.textContent = "Верно: " + score;
    if (barEl) barEl.style.width = Math.round((current / questions.length) * 100) + "%";
  }

  function renderQuestion() {
    answered = false;
    nextBtn.disabled = true;
    nextBtn.textContent = current === questions.length - 1
      ? "Показать результат →"
      : "Следующий вопрос →";
    updateTop();

    const item = questions[current];
    card.innerHTML = "";

    const qEl = document.createElement("p");
    qEl.className = "quiz-q";
    qEl.textContent = item.q;
    card.appendChild(qEl);

    const list = document.createElement("div");
    list.className = "quiz-options";

    item.options.forEach(function (opt, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";

      const key = document.createElement("span");
      key.className = "key";
      key.textContent = String.fromCharCode(65 + i); // A, B, C, D

      const label = document.createElement("span");
      label.textContent = opt;

      btn.appendChild(key);
      btn.appendChild(label);
      btn.addEventListener("click", function () { chooseAnswer(i); });
      list.appendChild(btn);
    });
    card.appendChild(list);

    const explain = document.createElement("div");
    explain.className = "quiz-explain";
    explain.id = "quizExplain";
    card.appendChild(explain);
  }

  function chooseAnswer(i) {
    if (answered) return;
    answered = true;

    const item = questions[current];
    const opts = card.querySelectorAll(".quiz-opt");
    opts.forEach(function (b) { b.disabled = true; });

    opts[item.answer].classList.add("correct");
    if (i !== item.answer) {
      opts[i].classList.add("wrong");
    } else {
      score++;
    }

    const explain = document.getElementById("quizExplain");
    if (explain) {
      explain.textContent = item.explain;
      explain.classList.add("show");
    }

    updateTop();
    nextBtn.disabled = false;
  }

  function renderResult() {
    if (barEl) barEl.style.width = "100%";
    if (countEl) countEl.textContent = "Тест завершён";
    if (scoreEl) scoreEl.textContent = "Верно: " + score + " из " + questions.length;

    const pct = Math.round((score / questions.length) * 100);
    let msg, sub;

    if (pct === 100) {
      msg = "Безупречно!";
      sub = "Все ответы верные — вы полностью усвоили материал курса.";
    } else if (pct >= 70) {
      msg = "Отличный результат!";
      sub = "Основное вы усвоили. Прогоните разделы с ошибками — и будет 100%.";
    } else if (pct >= 40) {
      msg = "Неплохо, но есть пробелы";
      sub = "Вернитесь к разделам «Интернет», «Данные» и «Ошибки» — там живут ответы на пропущенные вопросы.";
    } else {
      msg = "Стоит повторить материал";
      sub = "Пройдитесь по лекции с начала: путь запроса, fetch и доступность — и тест поддастся.";
    }

    card.innerHTML =
      '<div class="quiz-result">' +
        '<div class="result-score">' + score + "/" + questions.length + "</div>" +
        '<p class="result-msg">' + msg + "</p>" +
        '<p class="result-sub">' + sub + "</p>" +
      "</div>";

    nextBtn.disabled = true;
  }

  nextBtn.addEventListener("click", function () {
    if (!answered) return;
    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    } else {
      renderResult();
    }
  });

  restartBtn.addEventListener("click", function () {
    current = 0;
    score = 0;
    renderQuestion();
  });

  renderQuestion();
})();


/* ============================================================
   ПЛАН НА 90 ДНЕЙ
   ============================================================ */
const phases = [
  {title:"Дни 1–30", sub:"Углубить JavaScript", tasks:[
    "Переписать 3 старых проекта на современном синтаксисе (const/let, шаблонные строки)",
    "Освоить массивы: map, filter, reduce — на живых задачах",
    "Разобраться с localStorage и сохранить прогресс хотя бы в одном проекте",
    "Пройти основы Git: init, add, commit, push",
    "Верстать адаптивно без готовых шаблонов"
  ]},
  {title:"Дни 31–60", sub:"Фреймворк и сборка", tasks:[
    "Выбрать один фреймворк (React или Vue) и не распыляться",
    "Пройти официальное руководство от начала до конца",
    "Переписатьpet-проект на компоненты и состояние",
    "Подключить сборщик (Vite) и деплой на Netlify или GitHub Pages",
    "Начать вести ежедневные коммиты"
  ]},
  {title:"Дни 61–90", sub:"Портфолио и собеседования", tasks:[
    "Собрать 3 сильных проекта с живыми демо",
    "Написать README к каждому: стек, запуск, скриншот",
    "Проверить проекты по чек-листу доступности",
    "Составить резюме и открыть профиль на hh.ru",
    "Пройти 5–10 пробных откликов и разобрать фидбек"
  ]}
];

const planGrid = $("#planGrid");
if (planGrid) {
  const total = phases.reduce((n, p) => n + p.tasks.length, 0);
  let done = new Set(JSON.parse(localStorage.getItem("lec08-plan") || "[]"));
  const planDone = $("#planDone"), planTotal = $("#planTotal"),
        planBar = $("#planBar"), planPct = $("#planPct");
  const planReset = $("#planReset"), planExport = $("#planExport");

  function updateProgress(){
    if (planDone) planDone.textContent = done.size;
    if (planTotal) planTotal.textContent = total;
    const pct = Math.round(done.size / total * 100);
    if (planBar) planBar.style.width = pct + "%";
    if (planPct) planPct.textContent = pct + "%";
  }
  phases.forEach((p, pi) => {
    const col = document.createElement("div");
    col.className = "phase card";
    col.innerHTML = `<div class="phase-head"><span class="phase-num">${pi + 1}</span><div><b>${p.title}</b><small>${p.sub}</small></div></div>`;
    p.tasks.forEach((t, ti) => {
      const idx = phases.slice(0, pi).reduce((n, x) => n + x.tasks.length, 0) + ti;
      const task = document.createElement("div");
      task.className = "task" + (done.has(idx) ? " done" : "");
      const id = "task-" + idx;
      task.innerHTML = `<input type="checkbox" id="${id}" ${done.has(idx) ? "checked" : ""}><label for="${id}">${t}</label>`;
      task.querySelector("input").addEventListener("change", e => {
        e.target.checked ? done.add(idx) : done.delete(idx);
        localStorage.setItem("lec08-plan", JSON.stringify([...done]));
        task.classList.toggle("done", e.target.checked);
        updateProgress();
      });
      col.appendChild(task);
    });
    planGrid.appendChild(col);
  });
  updateProgress();
  if (planReset) planReset.addEventListener("click", () => {
    done = new Set();
    localStorage.setItem("lec08-plan", "[]");
    planGrid.querySelectorAll(".task").forEach(t => {
      t.classList.remove("done");
      t.querySelector("input").checked = false;
    });
    updateProgress();
    showToast("Прогресс сброшен");
  });
  if (planExport) planExport.addEventListener("click", () => {
    let text = "План развития на 90 дней — Лекция 08\n\n";
    phases.forEach((p, pi) => {
      text += `${p.title} · ${p.sub}\n`;
      p.tasks.forEach((t, ti) => {
        const idx = phases.slice(0, pi).reduce((n, x) => n + x.tasks.length, 0) + ti;
        text += `  [${done.has(idx) ? "x" : " "}] ${t}\n`;
      });
      text += "\n";
    });
    const blob = new Blob([text], {type:"text/plain;charset=utf-8"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "plan-90-days.txt";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("План сохранён в файл");
  });
}

})();
