import { useState, useEffect } from "react";

const TODAY = new Date().toISOString().slice(0, 10);

const phases = [
  {
    id: 1,
    label: "Фаза 1",
    period: "Месяцы 1–3",
    color: "#ef4444",
    bg: "#fef2f2",
    goal: "A1 → A2+",
    setup: [
      { id: "s1", text: "Скачать Anki на телефон (бесплатно, anki.net)" },
      { id: "s2", text: "Создать 3 колоды в Anki: «Базовая» / «Бизнес» / «Operations & COO»" },
      { id: "s3", text: "В колоду «Базовая» загрузить топ-1000 частотных слов (искать «Top 1000 frequency» на ankiweb.net)" },
      { id: "s4", text: "В колоду «Бизнес» добавлять слова по мере изучения: revenue, workflow, stakeholder, budget..." },
      { id: "s5", text: "В колоду «Operations» добавлять: KPI, OKR, SOP, hiring, performance review, dashboard..." },
      { id: "s6", text: "Установить расширение Language Reactor в браузер (languagereactor.com)" },
      { id: "s7", text: "Найти PDF «Murphy — Essential Grammar in Use» (красный, Elementary)" },
      { id: "s8", text: "Открыть perfectenglishgrammar.com — добавить в закладки" },
      { id: "s9", text: "Завести тетрадь для разборов ошибок ChatGPT" },
    ],
    weekday: [
      { id: "w1", text: "20 мин — Anki: 8–10 новых слов из «Базовой» + повторение" },
      { id: "w2", text: "15 мин — Murphy красный: 1 юнит + упражнения (ошибки → perfectenglishgrammar.com)" },
      { id: "w3", text: "10 мин — Shadowing: Simon Sinek / TED на YouTube, 30 сек → слушай → повторяй вслух × 5" },
      { id: "w4", text: "30 мин — ChatGPT диалог: «Act as my English tutor. I'm an Operations Director, level A1. Speak simply. Correct every mistake. Let's discuss my work tasks today.»" },
      { id: "w5", text: "15 мин — EnglishClass101 на YouTube: смотреть с Language Reactor, новые слова → Anki" },
    ],
    weekend: [
      { id: "we1", text: "15 мин — Anki: только повторение, без новых слов" },
      { id: "we2", text: "15 мин — вслух: расскажи о своей рабочей неделе по-английски (запись на телефон)" },
    ],
    monthly: [
      { id: "m1", text: "KPI: пройти тест на testyourvocab.com — записать результат" },
      { id: "m2", text: "KPI: сделать 1 запись на Speechling (speechling.com) — получить фидбек носителя" },
    ],
    tips: [
      { id: "t1", text: "⚡ Профессиональный контекст с ПЕРВОГО месяца — ты уже знаешь операционные концепции на русском. Просто привязываешь английские слова к существующей модели мира." },
      { id: "t2", text: "⚡ Shadowing важнее грамматики. 10 минут в день дают огромный прирост к произношению и беглости." },
    ],
  },
  {
    id: 2,
    label: "Фаза 2",
    period: "Месяцы 4–6",
    color: "#f59e0b",
    bg: "#fffbeb",
    goal: "A2 → B1",
    setup: [
      { id: "s10", text: "Открыть VOA Learning English (learningenglish.voanews.com) — добавить в закладки" },
      { id: "s11", text: "Установить Readlang (readlang.com) — расширение для браузера" },
      { id: "s12", text: "Подписаться на подкаст «6 Minute English» (BBC)" },
      { id: "s13", text: "Найти сериал The Office или Modern Family — включить английские субтитры" },
      { id: "s14", text: "Зарегистрироваться на italki.com — найти non-native professional tutor $8–12/час" },
      { id: "s15", text: "Murphy синий (Intermediate) — найти PDF, начать параллельно с красным" },
    ],
    weekday: [
      { id: "w6", text: "20 мин — Anki: «Базовая» слова 700–1500 + активно пополнять «Бизнес» и «Operations»" },
      { id: "w7", text: "15 мин — Murphy синий: Passive Voice, Conditionals, Perfect tenses" },
      { id: "w8", text: "10 мин — Shadowing: перейти на Business English спикеров (Business English Pod на YouTube)" },
      { id: "w9", text: "30 мин — ChatGPT диалог: «Let's simulate a weekly ops review. I'm COO, you're my analyst. Correct my English after each message.»" },
      { id: "w10", text: "15 мин — VOA Learning English: статья + незнакомые слова через Readlang → Anki" },
    ],
    weekend: [
      { id: "we3", text: "15 мин — Anki: только повторение" },
      { id: "we4", text: "15 мин — пересказать вслух серию или статью недели (запись на телефон)" },
    ],
    weekly: [
      { id: "wk1", text: "2–3 серии сериала: активный просмотр — пауза после фразы → повтори вслух → дальше" },
      { id: "wk2", text: "Загуглить любой рабочий вопрос ТОЛЬКО на английском. Читать ответ через Readlang." },
      { id: "wk3", text: "Написать 1 короткий email или memo на английском → ChatGPT исправит" },
    ],
    monthly: [
      { id: "m3", text: "KPI: тест на testyourvocab.com — результат должен быть выше прошлого месяца" },
      { id: "m4", text: "KPI: 1 урок с репетитором на italki ($8–12) — формат: симуляция созвона, не правила" },
      { id: "m5", text: "KPI: 1–2 записи на Speechling — фидбек по произношению" },
    ],
    tips: [
      { id: "t3", text: "⚡ С этой фазы все рабочие поиски — только на английском. Google, Stack Overflow, статьи — переключи язык интерфейса." },
      { id: "t4", text: "⚡ Репетитор нужен для разговорной практики, не для правил. Приходи со сценарием: «Давай проведём стендап» или «Я презентую тебе OKR»." },
    ],
  },
  {
    id: 3,
    label: "Фаза 3",
    period: "Месяцы 7–9",
    color: "#3b82f6",
    bg: "#eff6ff",
    goal: "B1 → B1+",
    setup: [
      { id: "s16", text: "Подписаться на подкасты «How I Built This» и «Masters of Scale»" },
      { id: "s17", text: "Открыть YouTube канал Business English Pod — смотреть с Language Reactor" },
      { id: "s18", text: "Найти шаблоны на английском: OKR-документ, KPI-отчёт, performance review, SOP" },
      { id: "s19", text: "Купить подписку: 1–2 урока в неделю на italki ($8–12 × 4 = ~$40–50/мес)" },
    ],
    weekday: [
      { id: "w11", text: "20 мин — Anki: «Бизнес» и «Operations» колоды в приоритете" },
      { id: "w12", text: "10 мин — Shadowing: подкасты «How I Built This» — выбрать 30 сек и отработать" },
      { id: "w13", text: "30 мин — ChatGPT: симуляция рабочих сценариев. «Let's do a hiring interview. I'm the hiring manager. Ask me about the candidate and challenge my decisions.»" },
      { id: "w14", text: "15 мин — Business English Pod: тема дня (emails / presentations / negotiations)" },
      { id: "w15", text: "15 мин — читать статью McKinsey / HBR через Readlang" },
    ],
    weekend: [
      { id: "we5", text: "30 мин — урок с репетитором на italki (1–2 раза в неделю)" },
    ],
    weekly: [
      { id: "wk4", text: "Написать 1 рабочий документ на английском: OKR / KPI-отчёт / memo → ChatGPT исправит" },
      { id: "wk5", text: "Записать 2 минуты речи на рабочую тему → прослушать → выписать 3 ошибки → исправить" },
      { id: "wk6", text: "Любые технические вопросы по работе — гуглить и читать только на английском" },
    ],
    monthly: [
      { id: "m6", text: "KPI: тест на testyourvocab.com — зафиксировать динамику" },
      { id: "m7", text: "KPI: квартальный созвон-интервью с репетитором — оценить уровень" },
      { id: "m8", text: "KPI: 2–3 записи на Speechling" },
    ],
    tips: [
      { id: "t5", text: "⚡ На этом этапе проблема не грамматика — проблема говорить. Репетитор именно для этого. Минимум правил, максимум живой речи." },
    ],
  },
  {
    id: 4,
    label: "Фаза 4",
    period: "Месяцы 10–12",
    color: "#10b981",
    bg: "#f0fdf4",
    goal: "B1+ → B2",
    setup: [
      { id: "s20", text: "Найти бесплатные Cambridge B2 practice tests онлайн" },
      { id: "s21", text: "Поставить камеру / телефон на штатив для записи питчей" },
      { id: "s22", text: "Найти 2–3 реальных вакансии Operations Manager / COO на английском — они станут твоими учебными кейсами" },
    ],
    weekday: [
      { id: "w16", text: "20 мин — Anki: финальное закрепление всех трёх колод" },
      { id: "w17", text: "10 мин — Shadowing: сложные спикеры — Lex Fridman / подкасты без субтитров" },
      { id: "w18", text: "30 мин — ChatGPT: «Simulate a board meeting. I'm presenting Q3 ops results. Challenge me with tough questions.»" },
      { id: "w19", text: "30 мин — писать: ТЗ, документацию, letters of intent на английском → самостоятельная правка → ChatGPT" },
    ],
    weekend: [
      { id: "we6", text: "30 мин — урок с репетитором: симуляция интервью на позицию Operations Manager" },
    ],
    weekly: [
      { id: "wk7", text: "Записать на камеру 3-минутный питч: «Вот моя операционная система компании» — пересмотреть, разобрать с ИИ" },
      { id: "wk8", text: "Пройти 1 блок Cambridge B2 practice test — зафиксировать результат" },
      { id: "wk9", text: "Провести воображаемый митинг на английском — записать, принести на урок с репетитором" },
    ],
    monthly: [
      { id: "m9", text: "KPI: полный mock B2 тест (Cambridge practice) — оценить готовность" },
      { id: "m10", text: "KPI: тест на testyourvocab.com — итоговая динамика за год" },
      { id: "m11", text: "KPI: финальный квартальный созвон с репетитором — честная оценка уровня" },
    ],
    tips: [
      { id: "t6", text: "⚡ Цель этой фазы — не сертификат, а рабочий B1+/B2 для интервью и работы в международной компании. Это ценнее любой бумаги." },
      { id: "t7", text: "⚡ Камера — лучший учитель. Смотришь на себя и сразу слышишь ошибки, которые не замечаешь в разговоре." },
    ],
  },
];

const RECURRING_TYPES = ["weekday", "weekend", "weekly", "monthly"];

const SECTION_META = {
  setup:   { label: "Настройка (один раз)", icon: "⚙️", recurring: false },
  weekday: { label: "Каждый будний день (1.5 ч)", icon: "📅", recurring: true },
  weekend: { label: "Каждый выходной (30 мин)", icon: "🌅", recurring: true },
  weekly:  { label: "Каждую неделю", icon: "📌", recurring: true },
  monthly: { label: "Каждый месяц — KPI", icon: "📊", recurring: true },
  tips:    { label: "Принципы фазы", icon: "⚡", recurring: false },
};

const tools = [
  { name: "Anki (3 колоды)", desc: "Базовая / Бизнес / Operations — по контексту", when: "Весь год", free: true },
  { name: "Language Reactor", desc: "Слова из видео в Anki с контекстом", when: "Весь год", free: true },
  { name: "ChatGPT (ежедневно)", desc: "Персональный репетитор + диалоги + исправление", when: "Весь год", free: true },
  { name: "Murphy красный", desc: "Essential Grammar in Use (Elementary)", when: "М. 1–4", free: true },
  { name: "Murphy синий", desc: "Intermediate Grammar in Use", when: "М. 4–9", free: true },
  { name: "Perfect English Grammar", desc: "Справочник по грамматике на сайте", when: "Весь год", free: true },
  { name: "VOA Learning English", desc: "Мост между учебными подкастами и живой речью", when: "М. 4–6", free: true },
  { name: "Readlang", desc: "Чтение: клик на слово → перевод + в Anki", when: "М. 4–12", free: true },
  { name: "Speechling", desc: "Фидбек носителя по произношению (10 отзывов/мес бесплатно)", when: "М. 1–12", free: true },
  { name: "testyourvocab.com", desc: "Ежемесячный тест словарного запаса — KPI", when: "Весь год", free: true },
  { name: "Business English Pod", desc: "Деловой английский + shadowing", when: "М. 4–12", free: true },
  { name: "italki — non-native tutor", desc: "$8–12/час — практика речи, не правила", when: "М. 7–12", free: false },
];

const milestones = [
  { month: 3, text: "Понимаешь простые тексты. Разговариваешь с ChatGPT о работе без остановок на 30 мин.", color: "#ef4444" },
  { month: 6, text: "Понимаешь 60–70% The Office. Пишешь деловое письмо сам, ChatGPT правит мелочи.", color: "#f59e0b" },
  { month: 9, text: "Проводишь симуляцию рабочего созвона. Говоришь без перевода в голове.", color: "#3b82f6" },
  { month: 12, text: "Проходишь интервью на Operations Manager в международной компании. Рабочий B1+/B2.", color: "#10b981" },
];

function loadChecked() {
  try {
    const setup = JSON.parse(localStorage.getItem("eng2_setup") || "{}");
    const recurring = JSON.parse(localStorage.getItem(`eng2_rec_${TODAY}`) || "{}");
    return { setup, recurring };
  } catch { return { setup: {}, recurring: {} }; }
}
function saveSetup(s) { try { localStorage.setItem("eng2_setup", JSON.stringify(s)); } catch {} }
function saveRecurring(r) { try { localStorage.setItem(`eng2_rec_${TODAY}`, JSON.stringify(r)); } catch {} }

function Badge({ recurring }) {
  return (
    <span style={{
      fontSize: "10px", fontWeight: "700", padding: "2px 7px", borderRadius: "99px",
      background: recurring ? "#eff6ff" : "#f0fdf4",
      color: recurring ? "#3b82f6" : "#10b981",
      border: `1px solid ${recurring ? "#bfdbfe" : "#bbf7d0"}`,
      flexShrink: 0,
    }}>
      {recurring ? "↺ каждый день" : "✓ один раз"}
    </span>
  );
}

function CheckItem({ item, isSetup, isTip, checked, onToggle, accent }) {
  if (isTip) return (
    <div style={{ padding: "10px 12px", borderRadius: "8px", marginBottom: "4px", background: `${accent}10`, border: `1px solid ${accent}25` }}>
      <span style={{ fontSize: "14px", color: accent, lineHeight: "1.6" }}>{item.text}</span>
    </div>
  );
  return (
    <div onClick={() => onToggle(item.id, isSetup)} style={{
      display: "flex", alignItems: "flex-start", gap: "10px", padding: "9px 12px",
      borderRadius: "8px", cursor: "pointer", userSelect: "none", marginBottom: "2px",
      background: checked ? "rgba(0,0,0,0.03)" : "transparent", transition: "background 0.15s",
    }}>
      <div style={{
        width: "20px", height: "20px", borderRadius: "5px", flexShrink: 0, marginTop: "1px",
        border: checked ? `2px solid ${accent}` : "2px solid #d1d5db",
        background: checked ? accent : "white", display: "flex", alignItems: "center",
        justifyContent: "center", transition: "all 0.15s",
      }}>
        {checked && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      </div>
      <span style={{ fontSize: "14px", lineHeight: "1.5", color: checked ? "#9ca3af" : "#374151", textDecoration: checked ? "line-through" : "none", transition: "all 0.15s" }}>
        {item.text}
      </span>
    </div>
  );
}

function Section({ title, icon, items, type, setupChecked, recurringChecked, onToggle, accent }) {
  if (!items || items.length === 0) return null;
  const isSetup = type === "setup"; const isTip = type === "tips";
  const recurring = SECTION_META[type]?.recurring;
  return (
    <div style={{ marginBottom: "16px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px", paddingLeft: "12px", paddingRight: "4px" }}>
        <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", color: accent, display: "flex", alignItems: "center", gap: "6px" }}>
          <span>{icon}</span> {title}
        </div>
        {!isTip && <Badge recurring={recurring} />}
      </div>
      {items.map(item => {
        const checked = isSetup ? !!setupChecked[item.id] : !!recurringChecked[item.id];
        return <CheckItem key={item.id} item={item} isSetup={isSetup} isTip={isTip} checked={checked} onToggle={onToggle} accent={accent} />;
      })}
    </div>
  );
}

export default function App() {
  const [setupChecked, setSetupChecked] = useState({});
  const [recurringChecked, setRecurringChecked] = useState({});
  const [activePhase, setActivePhase] = useState(1);
  const [tab, setTab] = useState("plan");

  useEffect(() => {
    const { setup, recurring } = loadChecked();
    setSetupChecked(setup); setRecurringChecked(recurring);
  }, []);

  const toggle = (id, isSetup) => {
    if (isSetup) {
      setSetupChecked(prev => { const n = { ...prev, [id]: !prev[id] }; saveSetup(n); return n; });
    } else {
      setRecurringChecked(prev => { const n = { ...prev, [id]: !prev[id] }; saveRecurring(n); return n; });
    }
  };

  const allSetup = phases.flatMap(p => p.setup || []);
  const allRecurring = phases.flatMap(p => RECURRING_TYPES.flatMap(t => p[t] || []));
  const setupDone = allSetup.filter(i => setupChecked[i.id]).length;
  const recurringDone = allRecurring.filter(i => recurringChecked[i.id]).length;

  const phase = phases.find(p => p.id === activePhase);
  const phaseRecurring = RECURRING_TYPES.flatMap(t => phase[t] || []);
  const phaseTodayDone = phaseRecurring.filter(i => recurringChecked[i.id]).length;

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Georgia', serif", padding: "24px 16px 48px" }}>
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#94a3b8", fontFamily: "monospace", marginBottom: "6px" }}>
            A1 → B2 · 12 месяцев · Супер-оптимум
          </div>
          <h1 style={{ fontSize: "26px", fontWeight: "700", color: "#0f172a", margin: "0 0 4px 0", letterSpacing: "-0.5px" }}>
            План по английскому
          </h1>
          <div style={{ fontSize: "14px", color: "#64748b" }}>Операционный директор · рабочий B1+/B2</div>
        </div>

        {/* Progress */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          {[
            { label: "Настройка (навсегда)", done: setupDone, total: allSetup.length, color: "#10b981" },
            { label: "Сегодня", done: recurringDone, total: allRecurring.length, color: "#3b82f6" },
          ].map((c, i) => (
            <div key={i} style={{ flex: 1, background: "white", borderRadius: "12px", padding: "14px 16px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "12px", color: "#64748b" }}>{c.label}</span>
                <span style={{ fontSize: "12px", fontWeight: "700", color: c.color, fontFamily: "monospace" }}>{c.done}/{c.total}</span>
              </div>
              <div style={{ height: "6px", background: "#e2e8f0", borderRadius: "99px", overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: "99px", transition: "width 0.4s ease", width: `${c.total ? Math.round((c.done / c.total) * 100) : 0}%`, background: c.color }} />
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
          {[{ id: "plan", label: "📋 План" }, { id: "tools", label: "🛠 Инструменты" }, { id: "kpi", label: "📊 KPI" }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: "10px 8px", borderRadius: "10px",
              border: tab === t.id ? "2px solid #3b82f6" : "2px solid #e2e8f0",
              background: tab === t.id ? "#eff6ff" : "white", cursor: "pointer",
              fontSize: "13px", fontWeight: "600", color: tab === t.id ? "#3b82f6" : "#64748b",
              fontFamily: "inherit", transition: "all 0.15s",
            }}>{t.label}</button>
          ))}
        </div>

        {/* PLAN TAB */}
        {tab === "plan" && (
          <>
            <div style={{ display: "flex", gap: "10px", marginBottom: "16px", padding: "10px 14px", background: "white", borderRadius: "10px", border: "1px solid #e2e8f0", fontSize: "12px", color: "#64748b" }}>
              <span><span style={{ color: "#10b981", fontWeight: "700" }}>✓ зелёный</span> — сделал раз и готово</span>
              <span><span style={{ color: "#3b82f6", fontWeight: "700" }}>↺ синий</span> — сбрасывается каждый день</span>
            </div>

            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
              {phases.map(p => {
                const ps = (p.setup || []).filter(i => setupChecked[i.id]).length;
                const pr = RECURRING_TYPES.flatMap(t => p[t] || []).filter(i => recurringChecked[i.id]).length;
                const active = activePhase === p.id;
                return (
                  <button key={p.id} onClick={() => setActivePhase(p.id)} style={{
                    flex: 1, padding: "10px 6px", borderRadius: "10px",
                    border: active ? `2px solid ${p.color}` : "2px solid #e2e8f0",
                    background: active ? p.bg : "white", cursor: "pointer",
                    transition: "all 0.15s", textAlign: "center", fontFamily: "inherit",
                  }}>
                    <div style={{ fontSize: "12px", fontWeight: "700", color: active ? p.color : "#94a3b8", marginBottom: "2px" }}>{p.label}</div>
                    <div style={{ fontSize: "10px", color: "#94a3b8" }}>{p.period}</div>
                    <div style={{ fontSize: "10px", fontFamily: "monospace", color: active ? p.color : "#cbd5e1", marginTop: "3px" }}>
                      ✓{ps}/{(p.setup||[]).length} ↺{pr}/{RECURRING_TYPES.flatMap(t=>p[t]||[]).length}
                    </div>
                  </button>
                );
              })}
            </div>

            <div style={{ background: phase.bg, borderRadius: "10px", padding: "10px 16px", marginBottom: "12px", border: `1px solid ${phase.color}30`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "13px", color: "#374151" }}>Повторяющихся сегодня</span>
              <span style={{ fontSize: "13px", fontWeight: "700", color: phase.color, fontFamily: "monospace" }}>
                {phaseTodayDone}/{phaseRecurring.length}{phaseTodayDone === phaseRecurring.length && phaseRecurring.length > 0 ? " 🎉" : ""}
              </span>
            </div>

            <div style={{ background: "white", borderRadius: "14px", border: `1px solid ${phase.color}30`, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", overflow: "hidden", marginBottom: "20px" }}>
              <div style={{ background: phase.bg, padding: "14px 20px", borderBottom: `1px solid ${phase.color}20` }}>
                <div style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a" }}>{phase.label} · {phase.period}</div>
                <div style={{ fontSize: "13px", color: phase.color, fontWeight: "600", marginTop: "2px" }}>Цель: {phase.goal}</div>
              </div>
              <div style={{ padding: "12px 8px" }}>
                {Object.entries(SECTION_META).map(([type, meta]) =>
                  phase[type]?.length > 0 ? (
                    <Section key={type} title={meta.label} icon={meta.icon} items={phase[type]} type={type}
                      setupChecked={setupChecked} recurringChecked={recurringChecked} onToggle={toggle} accent={phase.color} />
                  ) : null
                )}
              </div>
            </div>

            <div style={{ background: "#0f172a", borderRadius: "14px", padding: "20px" }}>
              <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", color: "#64748b", marginBottom: "14px" }}>⚡ Три принципа супер-оптимума</div>
              {[
                "Профессиональный контекст с месяца 1 — ты уже знаешь операционные концепции. Просто учишь английские слова для них.",
                "Shadowing + ChatGPT-диалог каждый день — это 70% результата. Всё остальное вспомогательное.",
                "Цель — рабочий B1+/B2 для интервью, не сертификат. Это ценнее.",
              ].map((rule, i) => (
                <div key={i} style={{ display: "flex", gap: "10px", marginBottom: i < 2 ? "10px" : 0 }}>
                  <span style={{ color: "#10b981", fontFamily: "monospace", fontSize: "14px", fontWeight: "700", flexShrink: 0 }}>{i + 1}.</span>
                  <span style={{ fontSize: "14px", color: "#e2e8f0", lineHeight: "1.5" }}>{rule}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* TOOLS TAB */}
        {tab === "tools" && (
          <div style={{ background: "white", borderRadius: "14px", border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #f1f5f9", background: "#f8fafc" }}>
              <div style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a" }}>Инструменты супер-оптимума</div>
              <div style={{ fontSize: "13px", color: "#64748b", marginTop: "2px" }}>Только то, что даёт реальный ROI</div>
            </div>
            {tools.map((tool, i) => (
              <div key={i} style={{ padding: "14px 20px", borderBottom: i < tools.length - 1 ? "1px solid #f1f5f9" : "none", display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a" }}>{tool.name}</div>
                  <div style={{ fontSize: "13px", color: "#64748b", marginTop: "2px" }}>{tool.desc}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px", flexShrink: 0 }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", padding: "2px 8px", borderRadius: "99px", background: tool.free ? "#f0fdf4" : "#fffbeb", color: tool.free ? "#10b981" : "#f59e0b", border: `1px solid ${tool.free ? "#bbf7d0" : "#fde68a"}` }}>
                    {tool.free ? "Бесплатно" : "$8–12/урок"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "monospace" }}>{tool.when}</span>
                </div>
              </div>
            ))}
            <div style={{ padding: "14px 20px", background: "#fef2f2", borderTop: "1px solid #fee2e2" }}>
              <div style={{ fontSize: "13px", color: "#ef4444", fontWeight: "600" }}>❌ Убрать навсегда</div>
              <div style={{ fontSize: "13px", color: "#6b7280", marginTop: "4px" }}>Duolingo — геймификация без результата для твоего уровня и цели</div>
            </div>
          </div>
        )}

        {/* KPI TAB */}
        {tab === "kpi" && (
          <div>
            <div style={{ background: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", marginBottom: "16px" }}>
              <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", color: "#94a3b8", marginBottom: "16px" }}>🏁 Контрольные точки</div>
              {milestones.map((m, i) => (
                <div key={i} style={{ display: "flex", gap: "14px", alignItems: "flex-start", marginBottom: i < milestones.length - 1 ? "16px" : 0 }}>
                  <div style={{ minWidth: "48px", fontSize: "12px", fontWeight: "700", fontFamily: "monospace", color: "white", background: m.color, borderRadius: "8px", padding: "6px 8px", textAlign: "center" }}>М{m.month}</div>
                  <div style={{ fontSize: "14px", color: "#374151", lineHeight: "1.6", paddingTop: "4px" }}>{m.text}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", marginBottom: "16px" }}>
              <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", color: "#94a3b8", marginBottom: "16px" }}>📈 Метрики прогресса</div>
              {[
                { freq: "Ежедневно", metric: "Anki streak — ни одного пропуска. 3 пропуска подряд = потеря темпа на месяц.", color: "#ef4444" },
                { freq: "Раз в месяц", metric: "testyourvocab.com — тест словарного запаса. Динамика должна быть строго вверх.", color: "#f59e0b" },
                { freq: "Раз в квартал", metric: "Созвон-интервью с репетитором на italki — честная оценка текущего уровня.", color: "#10b981" },
              ].map((kpi, i) => (
                <div key={i} style={{ display: "flex", gap: "12px", marginBottom: i < 2 ? "14px" : 0 }}>
                  <span style={{ fontSize: "11px", fontWeight: "700", padding: "3px 8px", borderRadius: "6px", background: kpi.color + "15", color: kpi.color, flexShrink: 0, alignSelf: "flex-start", marginTop: "2px" }}>{kpi.freq}</span>
                  <span style={{ fontSize: "14px", color: "#374151", lineHeight: "1.5" }}>{kpi.metric}</span>
                </div>
              ))}
            </div>

            <div style={{ background: "white", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", color: "#94a3b8", marginBottom: "16px" }}>💰 Бюджет</div>
              {[
                { period: "Месяцы 1–6", cost: "0 $", desc: "Полностью бесплатно", color: "#10b981" },
                { period: "Месяцы 7–12", cost: "~40–50 $", desc: "4–5 уроков/мес на italki по $8–12 (non-native tutor)", color: "#f59e0b" },
              ].map((b, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i === 0 ? "1px solid #f1f5f9" : "none" }}>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: "600", color: "#0f172a" }}>{b.period}</div>
                    <div style={{ fontSize: "13px", color: "#64748b", marginTop: "2px" }}>{b.desc}</div>
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: "700", color: b.color, fontFamily: "monospace" }}>{b.cost}</div>
                </div>
              ))}
              <div style={{ marginTop: "14px", padding: "12px", background: "#fffbeb", borderRadius: "8px", border: "1px solid #fde68a" }}>
                <div style={{ fontSize: "13px", color: "#92400e" }}>
                  💡 Non-native tutor на $8–12 даёт столько же разговорной практики, что и native за $25. На этом этапе важна практика речи, а не акцент репетитора.
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}