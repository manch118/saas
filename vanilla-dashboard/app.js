const state = { view: "dashboard", sidebar: false, selectedCoupon: 0 };

const navItems = [
  ["dashboard", "layout-dashboard", "Дашборд"],
  ["recommendations", "lightbulb", "Рекомендации"],
  ["risk_clients", "user-round-x", "Клиенты в зоне риска"],
  ["coupons", "ticket", "Купоны"],
  ["tasks", "briefcase", "Задачи"],
  ["reports", "bar-chart-3", "Отчёты"],
  ["settings", "settings", "Настройки"],
];

const revenueData = [2000, 3500, 5000, 6500, 8500, 9500, 12480];
const riskTrendData = [38, 42, 45, 43, 48, 52, 57];
const lossData = [5000, 12000, 8000, 15000, 10000, 14000, 18420];
const days = ["1 мая", "6 мая", "11 мая", "16 мая", "21 мая", "26 мая", "31 мая"];

const riskClients = [
  ["Иванов И.П.", "ООО «Иванов и Партнёры»", "Critical", 42, "#EF4444", "15.03.2024"],
  ["Petrov LLC", "Petrov LLC", "Critical", 38, "#EF4444", "20.03.2024"],
  ["Smith Co.", "Smith & Partners", "Medium", 25, "#F59E0B", "02.04.2024"],
  ["ИП Сидоров А.А.", "ИП Сидоров", "Medium", 22, "#F59E0B", "05.04.2024"],
  ["TechSolutions", "TechSolutions Ltd.", "Soft", 18, "#10B981", "10.04.2024"],
];

const recommendations = [
  ["Иванов И.П.", "ООО «Иванов и Партнёры»", "Критический", "42%", "на 40 дней больше ожидаемого цикла", "10%", "SAVE10-K2J9X", "Иван Петров"],
  ["Petrov LLC", "Petrov LLC", "Критический", "38%", "на 32 дня больше ожидаемого цикла", "10%", "SAVE10-8D7F3", "Мария Сидорова"],
  ["Smith Co.", "Smith & Partners", "Средний", "25%", "на 18 дней больше ожидаемого цикла", "5%", "SAVE5-A7H2K", "Алексей Кузнецов"],
  ["TechSolutions Ltd.", "TechSolutions Ltd.", "Мягкий", "16%", "на 9 дней больше ожидаемого цикла", "5%", "SAVE5-P9L3M", "Екатерина Волкова"],
  ["ООО «СтройМаркет»", "ООО «СтройМаркет»", "Критический", "45%", "на 45 дней больше ожидаемого цикла", "10%", "SAVE10-X1Z7Q", "Иван Петров"],
  ["Global Trade Inc.", "Global Trade Inc.", "Средний", "21%", "на 14 дней больше ожидаемого цикла", "5%", "SAVE5-L8B2N", "Мария Сидорова"],
];

const couponRows = [
  ["Иванов И.П.", "ООО «Иванов и Партнёры»", "Критический", "critical", "10%", "SAVE10-K2J9X", "Отправлен", "blue", "Иван Петров", "15.05.2024"],
  ["Petrov LLC", "Petrov LLC", "Средний", "medium", "5%", "SAVE5-8D7F3", "Использован", "soft", "Мария Сидорова", "14.05.2024"],
  ["Smith Co.", "Smith & Partners", "Средний", "medium", "5%", "SAVE5-AH2K9", "Создан", "slate", "Алексей Кузнецов", "13.05.2024"],
  ["TechSolutions Ltd.", "TechSolutions Ltd.", "Низкий", "soft", "5%", "SAVE5-P9L3M", "Создан", "slate", "Екатерина Волкова", "12.05.2024"],
  ["ООО «СтройМаркет»", "ООО «СтройМаркет»", "Критический", "critical", "15%", "SAVE15-X1Z7Q", "Просрочен", "critical", "Иван Петров", "10.05.2024"],
  ["Global Trade Inc.", "Global Trade Inc.", "Средний", "medium", "10%", "SAVE10-L8B2N", "Использован", "soft", "Мария Сидорова", "09.05.2024"],
  ["ИП Сидоров А.А.", "ИП Сидоров", "Низкий", "soft", "5%", "SAVE5-Q7N2K", "Отправлен", "blue", "Алексей Кузнецов", "08.05.2024"],
];

function icon(name, attrs = "") {
  return `<i data-lucide="${name}" ${attrs}></i>`;
}

function mountIcons() {
  if (window.lucide) lucide.createIcons({ attrs: { "stroke-width": 2 } });
}

function setView(view) {
  state.view = view;
  state.sidebar = false;
  render();
}

function toggleSidebar(force) {
  state.sidebar = typeof force === "boolean" ? force : !state.sidebar;
  document.getElementById("sidebar").classList.toggle("open", state.sidebar);
  document.getElementById("overlay").classList.toggle("show", state.sidebar);
  document.getElementById("mobileToggle").innerHTML = icon(state.sidebar ? "x" : "menu");
  mountIcons();
}

function sidebar() {
  return `
    <div class="brand">
      <div class="brand-mark">${icon("rotate-ccw")}</div>
      <div><h1>Реактивация клиентов</h1><p>для Bitrix24</p></div>
    </div>
    <nav class="nav">
      ${navItems.map(([id, ic, label]) => `
        <button class="nav-item ${state.view === id ? "active" : ""}" data-view="${id}">
          ${icon(ic)}<span>${label}</span>
        </button>`).join("")}
    </nav>
    <div class="help-card">
      <strong>${icon("help-circle")} Нужна помощь?</strong>
      <a href="#">Открыть инструкцию</a>
    </div>`;
}

function header(title = "", controls = true) {
  return `
    <div class="page-header">
      ${title ? `<h2>${title}</h2>` : ""}
      <div class="header-controls">
        ${controls ? `
          <div class="date-pill">${icon("calendar")}<span>01.05.2024 – 31.05.2024</span>${icon("chevron-down")}</div>
          <div class="muted-sync">${icon("rotate-ccw")}<span>Обновлено: 5 мин. назад</span></div>
        ` : `<div class="filter-chip">${icon("help-circle")}<span>Справка</span></div>`}
        <button class="icon-button">${icon("more-vertical")}</button>
      </div>
    </div>`;
}

function metric(iconName, title, value, change, positive, color = "bg-indigo") {
  return `
    <div class="card metric center">
      <div class="metric-icon ${color}">${icon(iconName)}</div>
      <div>
        <p class="metric-title">${title}</p>
        <strong class="metric-value">${value}</strong>
        <span class="change ${positive ? "positive" : "negative"}">${change} <span class="subtle">к прошлому месяцу</span></span>
      </div>
    </div>`;
}

function areaChart(values, color = "#8B5CF6", labels = true) {
  const max = Math.max(...values), min = Math.min(...values);
  const points = values.map((v, i) => {
    const x = 42 + i * ((520 - 42) / (values.length - 1));
    const y = 210 - ((v - min) / (max - min || 1)) * 160;
    return [x, y];
  });
  const line = points.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  const fill = `${line} L${points.at(-1)[0]},230 L${points[0][0]},230 Z`;
  return `
    <svg class="chart" viewBox="0 0 560 260" preserveAspectRatio="none">
      <defs><linearGradient id="grad-${color.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity=".16"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
      ${[0,1,2,3].map(i => `<line x1="40" x2="535" y1="${50+i*45}" y2="${50+i*45}" stroke="#F1F5F9"/>`).join("")}
      <path d="${fill}" fill="url(#grad-${color.slice(1)})"></path>
      <path d="${line}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
      ${points.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${color}" stroke="#fff" stroke-width="3"/>`).join("")}
      ${labels ? days.filter((_, i) => i % 2 === 0).map((d, i) => `<text x="${42 + i * 160}" y="252" fill="#94A3B8" font-size="11" font-weight="700">${d}</text>`).join("") : ""}
    </svg>`;
}

function donut() {
  return `
    <div class="donut-wrap">
      <svg width="230" height="230" viewBox="0 0 230 230">
        <circle cx="115" cy="115" r="90" fill="none" stroke="#10B981" stroke-width="30" stroke-dasharray="178 565" transform="rotate(-90 115 115)" stroke-linecap="round"/>
        <circle cx="115" cy="115" r="90" fill="none" stroke="#F59E0B" stroke-width="30" stroke-dasharray="212 565" stroke-dashoffset="-195" transform="rotate(-90 115 115)" stroke-linecap="round"/>
        <circle cx="115" cy="115" r="90" fill="none" stroke="#EF4444" stroke-width="30" stroke-dasharray="78 565" stroke-dashoffset="-425" transform="rotate(-90 115 115)" stroke-linecap="round"/>
      </svg>
      <div class="donut-center"><strong>84</strong><span>клиента</span></div>
    </div>
    <div class="legend">
      ${[["Soft",32,"#10B981"],["Medium",38,"#F59E0B"],["Critical",14,"#EF4444"]].map(([n,v,c]) => `
      <div class="legend-row"><span><b class="dot" style="background:${c}"></b>${n}</span><strong>${v} <span class="small-muted">(${Math.round(v/84*100)}%)</span></strong></div>`).join("")}
    </div>`;
}

function barChart(values) {
  const max = Math.max(...values);
  return `<svg class="chart" viewBox="0 0 320 180" preserveAspectRatio="none">
    ${values.map((v, i) => {
      const h = (v / max) * 130, x = 28 + i * 40;
      return `<rect x="${x}" y="${150 - h}" width="14" height="${h}" rx="4" fill="#C084FC"></rect>`;
    }).join("")}
  </svg>`;
}

function dashboard() {
  return `
    ${header()}
    <div class="grid metrics-4">
      ${metric("wallet", "Возвращённая выручка", "€12,480", "+18%", true, "bg-green")}
      ${metric("users", "Реактировано клиентов", "84", "+16%", true, "bg-blue")}
      ${metric("ticket", "Выдано рекомендаций", "312", "+12%", true, "bg-purple")}
      ${metric("triangle-alert", "Клиентов в зоне риска", "57", "-3%", false, "bg-orange")}
    </div>
    <div class="grid main-grid">
      <section class="card panel span-5">
        <div class="panel-title"><h3>1. Возвращённая выручка ${icon("info")}</h3><div class="tiny-select">По дням ${icon("chevron-down")}</div></div>
        <div class="big-number"><strong>€12,480</strong><span class="change positive">${icon("trending-up")} +18% <span class="subtle">к прошлому месяцу</span></span></div>
        ${areaChart(revenueData)}
      </section>
      <section class="card panel span-3"><div class="panel-title"><h3>2. Реактивировано клиентов</h3></div>${donut()}</section>
      <section class="card panel span-4">
        <div class="panel-title"><h3>3. Конверсия по этапам</h3></div>
        <div class="funnel">
          ${[["Soft","18%","#10B981","100%","polygon(0 0,100% 0,93% 100%,7% 100%)"],["Medium","31%","#F59E0B","86%","polygon(7% 0,93% 0,86% 100%,14% 100%)"],["Critical","22%","#EF4444","72%","polygon(14% 0,86% 0,79% 100%,21% 100%)"]].map(r => `
          <div class="funnel-row"><div class="funnel-shape" style="width:${r[3]};background:${r[2]};clip-path:${r[4]}">${r[0].toUpperCase()}</div><div class="funnel-side"><small>${r[0]}</small><strong>${r[1]}</strong></div></div>`).join("")}
        </div>
      </section>
    </div>
    <div class="grid main-grid">
      <section class="card panel span-4">
        <div class="panel-title"><h3>4. Эффективность скидок ${icon("info")}</h3></div>
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>Размер скидки</th><th class="text-center">Конверсия</th><th class="text-right">Выручка</th></tr></thead>
          <tbody>${[["5%",28,"€5,240",148,"#10B981"],["10%",29,"€4,860",96,"#3B82F6"],["15%",30,"€4,120",68,"#8B5CF6"]].map(r => `
            <tr><td><strong>${r[0]}</strong></td><td><div class="flex items-center gap-4"><div class="progress"><span style="width:${r[1]}%;background:${r[4]}"></span></div><strong>${r[1]}%</strong></div></td><td class="text-right"><strong>${r[2]}</strong><div class="small-muted">${r[3]} исп.</div></td></tr>`).join("")}
          </tbody></table></div>
        <div class="hint-card"><div class="metric-icon bg-purple">${icon("lightbulb")}</div><div><strong>Вывод: скидка 15% почти не эффективнее 5%.</strong><span>Рекомендуем использовать меньшие скидки для экономии бюджета.</span></div></div>
      </section>
      <section class="card panel span-8">
        <div class="panel-title"><h3>5. Клиенты в зоне риска ${icon("info")}</h3><button class="crm-button">Открыть в CRM</button></div>
        ${riskTable(riskClients)}
        <button class="secondary-button mt-6">Показать всех (57)</button>
      </section>
    </div>`;
}

function riskTable(rows) {
  return `<div class="table-wrap"><table class="data-table">
    <thead><tr><th>Клиент</th><th class="text-center">Этап</th><th>Задержка</th><th class="text-right">Последний заказ</th></tr></thead>
    <tbody>${rows.map(r => `<tr>
      <td><div class="client-name">${r[0]}</div><div class="client-sub">${r[1]}</div></td>
      <td class="text-center"><span class="badge ${r[2].toLowerCase()}">${r[2]}</span></td>
      <td><div class="flex items-center gap-4" style="width:176px"><strong>${r[3]}%</strong><div class="progress"><span style="width:${r[3]*1.6}%;background:${r[4]}"></span></div></div></td>
      <td class="text-right"><div class="flex items-center gap-4" style="justify-content:flex-end"><strong>${r[5]}</strong>${icon("rotate-ccw")}</div></td>
    </tr>`).join("")}</tbody></table></div>`;
}

function recommendationsView() {
  return `
    ${header()}
    <div class="view-title"><div><h2>Рекомендации</h2><p>Клиенты, которым стоит предложить скидку и напомнить о себе</p></div></div>
    <div class="grid metrics-4">
      ${metric("lightbulb","Всего рекомендаций","57","на сумму €18,620",true,"bg-indigo")}
      ${metric("check-circle-2","Готовы к работе","38","€12,430",true,"bg-emerald")}
      ${metric("clock","Кулдаун активен","12","€3,210",true,"bg-amber")}
      ${metric("ban","Исключены","7","€2,980",false,"bg-red")}
    </div>
    ${filters(["Фильтр","Все этапы","Все менеджеры"], "Поиск по клиенту...")}
    <section class="card" style="overflow:hidden">
      <div class="table-wrap"><table class="data-table" style="min-width:1000px">
        <thead><tr><th><input type="checkbox"></th><th>Клиент</th><th class="text-center">Этап</th><th>Задержка цикла</th><th>Рекомендуемая скидка</th><th>Рекомендуемое действие</th><th class="text-center">Ответственный</th><th></th></tr></thead>
        <tbody>${recommendations.map(r => {
          const klass = r[2] === "Критический" ? "critical" : r[2] === "Средний" ? "medium" : "soft";
          return `<tr><td><input type="checkbox"></td><td><div class="client-name">${r[0]}</div><div class="client-sub">${r[1]}</div></td><td class="text-center"><span class="badge ${klass}"><span class="pill-dot" style="background:currentColor"></span>${r[2]}</span></td><td><strong>${r[3]}</strong><div class="small-muted" style="max-width:150px">${r[4]}</div></td><td><div class="flex items-center gap-4"><strong style="color:#ef4444;font-size:18px">${r[5]}</strong><span class="badge slate mono">${r[6]} ${icon("copy")}</span></div></td><td><div class="action-stack"><button class="mini-action">${icon("plus")}Создать задачу</button><button class="mini-action white"><span>${icon("mail")}Отправить письмо</span>${icon("chevron-down")}</button></div></td><td><div class="flex items-center gap-3"><span class="avatar">${icon("user")}</span><div><div class="client-name" style="font-size:12px">${r[7]}</div><div class="client-sub">менеджер</div></div></div></td><td>${icon("more-vertical")}</td></tr>`;
        }).join("")}</tbody>
      </table></div>${pagination("1–20 из 57")}
    </section>`;
}

function filters(items, placeholder) {
  return `<div class="card filter-bar">
    ${items.map((f, i) => `<div class="filter-chip ${i === 0 ? "fill" : ""}">${i === 0 ? icon("filter") : ""}<span>${f}</span>${icon("chevron-down")}</div>`).join("")}
    <div class="search">${icon("search")}<input placeholder="${placeholder}"></div>
  </div>`;
}

function pagination(label) {
  return `<div class="pagination"><div class="flex items-center gap-4"><span class="small-muted">Показать по:</span><div class="page-size flex items-center gap-2">20 ${icon("chevron-down")}</div></div><div class="flex items-center gap-4"><span class="small-muted">${label}</span><div class="pager"><button>${icon("chevron-left")}</button><button class="active">1</button><button>2</button><button>3</button><button>${icon("chevron-right")}</button></div></div></div>`;
}

function riskView() {
  const rows = [
    ["Иванов И.П.","ООО «Иванов и Партнёры»","Критический",42,"#EF4444",30,42,"€1,200","Срочный купон","ticket"],
    ["Petrov LLC","Petrov LLC","Критический",38,"#EF4444",25,34,"€3,400","Задача менеджеру","users"],
    ["ООО «СтройМаркет»","ООО «СтройМаркет»","Критический",37,"#EF4444",28,38,"€2,800","Срочный купон","ticket"],
    ["Smith Co.","Smith & Partners","Средний",25,"#F59E0B",20,25,"€800","Напоминание","mail"],
    ["ИП Сидоров А.А.","ИП Сидоров","Средний",22,"#F59E0B",18,22,"€1,200","Напоминание","mail"],
    ["TechSolutions Ltd.","TechSolutions Ltd.","Низкий",15,"#10B981",14,16,"€500","Наблюдать","eye"],
    ["Global Trade Inc.","Global Trade Inc.","Низкий",12,"#10B981",12,13,"€300","Наблюдать","eye"],
  ];
  return `
    ${header()}
    <div class="view-title"><div class="title-icon bg-red">${icon("triangle-alert")}</div><div><h2>Клиенты в зоне риска</h2><p>Клиенты, которые могут перестать покупать в ближайшее время</p></div></div>
    <div class="grid metrics-4">
      ${metric("users","Всего в зоне риска","57","-3%",true,"bg-blue")}
      ${metric("triangle-alert","Критический риск","14","-1%",true,"bg-red")}
      ${metric("triangle-alert","Средний риск","31","+5%",false,"bg-amber")}
      ${metric("trending-up","Потенциальные потери","€18,420","+12%",false,"bg-emerald")}
    </div>
    <div class="grid main-grid">
      <section class="card panel span-9">
        ${filters(["Уровень риска: Все","Менеджер: Все","Период: 60 дней","Сегмент: Все","Фильтры"], "Поиск клиента...")}
        <div class="table-wrap"><table class="data-table" style="min-width:900px"><thead><tr><th>Клиент</th><th class="text-center">Уровень риска</th><th>Задержка</th><th class="text-center">Цикл (дней)</th><th class="text-right">Потенц. потерь</th><th class="text-center">Рекомендуемое действие</th><th class="text-right">Действия</th></tr></thead><tbody>
          ${rows.map(r => `<tr><td><div class="client-name">${r[0]}</div><div class="client-sub">${r[1]}</div></td><td class="text-center"><span class="pill-dot" style="background:${r[4]}"></span> <strong>${r[2]}</strong></td><td><div class="flex items-center gap-3"><strong style="color:${r[4]}">${r[3]}%</strong><div class="progress"><span style="width:${r[3]}%;background:${r[4]}"></span></div></div></td><td class="text-center"><strong>${r[5]} дней</strong><div class="small-muted">Факт: ${r[6]}</div></td><td class="text-right"><strong>${r[7]}</strong></td><td><button class="mini-action w100">${icon(r[9])}${r[8]}</button></td><td><div class="row-actions">${icon("ticket")}${icon("mail")}${icon("phone")}${icon("eye")}${icon("more-vertical")}</div></td></tr>`).join("")}
        </tbody></table></div>${pagination("")}
      </section>
      <aside class="span-3">
        <section class="card panel mb-6"><div class="panel-title"><h4>Как считается риск?</h4>${icon("info")}</div><p class="small-muted" style="font-size:12px;line-height:1.7">Риск рассчитывается автоматически на основе сравнения текущего интервала покупок с историческим циклом клиента.</p><div class="legend">${[["Критический риск","35% и выше","#EF4444"],["Средний риск","20% – 35%","#F59E0B"],["Низкий риск","ниже 20%","#10B981"]].map(x=>`<div class="legend-row"><span><b class="dot" style="background:${x[2]}"></b>${x[0]}</span><strong>${x[1]}</strong></div>`).join("")}</div></section>
        <section class="card panel mb-6"><div class="panel-title"><h4>Риск по времени</h4><div class="tiny-select">60 дней ${icon("chevron-down")}</div></div>${areaChart(riskTrendData,"#EF4444",false)}</section>
        <section class="card panel"><div class="panel-title"><h4>Потенциальные потери</h4></div><div class="big-number"><strong>€18,420</strong><span class="change negative">+12% к пр. мес.</span></div>${barChart(lossData)}</section>
      </aside>
    </div>
    <section class="card stat-strip"><div class="flex items-center gap-4"><div class="metric-icon bg-red">${icon("triangle-alert")}</div><div><p class="metric-title upper">Сегодня в зоне критического риска</p><strong class="metric-value small">14 <span style="font-size:14px">клиентов</span> · <span style="color:#ef4444">€7,400</span></strong></div></div><div class="flex items-center gap-4"><div class="metric-icon bg-indigo">${icon("users")}</div><div><p class="metric-title upper">Рекомендуемые действия</p><strong class="metric-value small">8 <span style="font-size:13px;color:#64748b">задач можно создать в один клик</span></strong></div></div><button class="primary-button">Создать задачи</button></section>`;
}

function couponsView() {
  const selected = couponRows[state.selectedCoupon];
  return `
    ${header()}
    <div class="view-title"><div class="title-icon bg-purple">${icon("ticket")}</div><div><h2>Купоны / Рекомендации</h2><p>Журнал всех автоматических рекомендаций системы</p></div></div>
    <div class="grid metrics-4">${metric("ticket","Всего купонов","312","+16%",true,"bg-indigo")}${metric("send-horizontal","Активных","48","+8%",true,"bg-emerald")}${metric("check-circle-2","Использовано","126","+24%",true,"bg-blue")}${metric("wallet","Выручка по купонам","€8,420","+18%",true,"bg-orange")}</div>
    <div class="grid main-grid">
      <div class="${state.selectedCoupon === null ? "span-12" : "span-8"}">
        ${filters(["Статус: Все","Этап: Все","Менеджер: Все","01.05 – 31.05","Фильтры"], "Поиск клиента...")}
        <section class="card" style="overflow:hidden"><div class="table-wrap"><table class="data-table" style="min-width:800px"><thead><tr><th>Клиент</th><th class="text-center">Этап</th><th class="text-center">Скидка</th><th>Код купона</th><th class="text-center">Статус</th><th>Менеджер</th><th>Дата</th><th class="text-center">Действия</th></tr></thead><tbody>
          ${couponRows.map((r,i)=>`<tr class="coupon-row ${state.selectedCoupon===i?"selected":""}" data-coupon="${i}"><td><div class="client-name">${r[0]}</div><div class="client-sub">${r[1]}</div></td><td class="text-center"><span class="badge ${r[3]}">${r[2]}</span></td><td class="text-center"><strong>${r[4]}</strong></td><td class="mono small-muted nowrap">${r[5]} ${icon("copy")}</td><td class="text-center"><span class="badge ${r[7]}">${r[6]}</span></td><td><div class="flex items-center gap-3"><span class="avatar">${icon("user")}</span><div class="client-name" style="font-size:11px">${r[8]}</div></div></td><td class="small-muted">${r[9]}</td><td><div class="row-actions">${icon("send")}${icon("rotate-ccw")}${icon("bar-chart-2")}${icon("x")}</div></td></tr>`).join("")}
        </tbody></table></div>${pagination("1–20 из 312")}</section>
        <div class="grid kpi-cards">${coloredKpi("percent","Конверсия купонов","29%","Купонов использовано","bg-amber")}${coloredKpi("bar-chart-2","Средняя скидка","8.2%","По всем купонам","bg-indigo")}${coloredKpi("wallet","Выручка по купонам","€8,420","За выбранный период","bg-emerald")}</div>
      </div>
      ${state.selectedCoupon !== null ? `<aside class="span-4">${couponDetail(selected)}</aside>` : ""}
    </div>`;
}

function coloredKpi(ic, title, value, sub, color) {
  return `<div class="colored-kpi ${color}"><div class="metric-icon" style="background:#fff">${icon(ic)}</div><div><p>${title}</p><strong>${value}</strong> <p>${sub}</p></div></div>`;
}

function couponDetail(r) {
  return `<section class="card detail-panel">
    <button class="icon-button close-detail" id="closeCoupon">${icon("x")}</button>
    <h4>Детали купона</h4>
    <p class="detail-label">Клиент:</p><div class="flex items-center gap-4 mb-6"><div class="metric-icon bg-sky">${icon("user")}</div><div><div class="client-name" style="font-size:18px">${r[0]}</div><div class="client-sub" style="font-size:13px">${r[1]}</div></div></div>
    <div class="detail-grid"><div><p class="small-muted">Задержка цикла</p><strong style="color:#ef4444">42%</strong></div><div><p class="small-muted">Ожидаемый цикл</p><strong>30 дней</strong></div><div><p class="small-muted">Фактический цикл</p><strong>42 дня</strong></div></div>
    <p class="detail-label">Купон:</p><div class="coupon-box mb-6"><div class="flex items-center" style="justify-content:space-between"><span class="coupon-code">${r[5]}</span>${icon("copy")}</div><div class="flex items-center mt-6" style="justify-content:space-between"><span class="flex items-center gap-3">${icon("percent")}Скидка:</span><strong style="font-size:24px;color:#ef4444">${r[4]}</strong></div></div>
    <p class="detail-label">Менеджер:</p><div class="filter-chip mb-6" style="justify-content:space-between"><span class="flex items-center gap-3"><span class="avatar">${icon("user")}</span>${r[8]}</span>${icon("chevron-down")}</div>
    <p class="detail-label">История:</p><div class="timeline">${[["Создан","10.05.2024 10:30","check-circle-2"],["Отправлен","10.05.2024 11:15","send-horizontal"],["Использован","-","clock"]].map(x=>`<div class="timeline-row"><span class="flex items-center gap-3">${icon(x[2])}<strong>${x[0]}</strong></span><span class="small-muted">${x[1]}</span></div>`).join("")}</div>
    <div class="flex gap-4 mt-6"><button class="primary-button w100">${icon("send")}Переотправить</button><button class="icon-button" style="width:56px;height:56px;color:#ef4444;border:2px solid #f1f5f9">${icon("trash-2")}</button></div>
    <div class="export-card"><span class="flex items-center gap-3">${icon("monitor-down")}Экспорт отчёта</span>${icon("arrow-up-right")}</div>
  </section>`;
}

function settingsView() {
  const section = (id, title, ic, body) => `<section id="${id}" class="card settings-section"><div class="section-head"><div>${icon(ic)}</div><h3>${title}</h3></div>${body}</section>`;
  return `<div class="settings-page">
    <div class="settings-head"><h2>Настройки системы</h2><button class="save-blue">Сохранить настройки</button></div>
    <div class="connection"><div class="flex items-center gap-4"><div class="metric-icon bg-sky">${icon("check-circle-2")}</div><strong>Подключение к Bitrix24: <span class="positive">Активно</span> <span class="small-muted">(crm.domain.bitrix24.ru)</span></strong></div><button class="filter-chip">Проверить подключение</button></div>
    ${section("analysis","1. Анализ заказов","layout-dashboard", setting("Минимум заказов для анализа","3")+setting("Минимальная сумма клиента (€)","0")+`<div class="note">${icon("rotate-ccw")}Клиенты ниже заданного порога игнорируются системой.</div>`)}
    ${section("aggressiveness","2. Агрессивность системы","settings", `<p class="small-muted" style="font-size:14px">Определяет, как часто система будет предлагать скидки клиентам.</p><div class="mode-grid">${[["Консервативный","Минимум рекомендаций. Только самые «горячие» клиенты.",false],["Обычный (рекомендуется)","Оптимальный баланс между количеством и результатом.",true],["Агрессивный","Максимум рекомендаций. Больше действий — больше возврата.",false]].map(m=>`<div class="mode ${m[2]?"active":""}"><span class="radio"></span><strong>${m[0]}</strong><p>${m[1]}</p></div>`).join("")}</div>`)}
    ${section("coupons","3. Купоны","ticket", `<div class="checkline"><input type="checkbox" checked>Включить купоны</div>${setting("Максимальная скидка","10%")}<div class="checkline"><span class="radio" style="border-color:#3b82f6;background:#3b82f6"></span><div><strong>Фиксированная</strong><div class="small-muted">Одна скидка для всех в рамках лимита.</div></div></div><div class="checkline" style="opacity:.6"><span class="radio"></span><div><strong>Прогрессивная</strong><div class="small-muted">Скидка может увеличиваться до максимального лимита.</div></div></div>`)}
    ${section("tasks","4. Назначение задач в Bitrix24","mail", `<div class="setting-row"><span>Если есть ответственный менеджер — использовать его</span><span class="badge soft">Включено</span></div><div class="setting-row"><span>Если нет — назначить fallback-менеджера</span><div class="filter-chip"><span class="avatar">${icon("user")}</span>Иван Петров ${icon("chevron-down")}</div></div>`)}
    ${section("spam","5. Защита от спама","shield-check", `<div class="setting-row"><span>Пауза между реактивациями (кулдаун)</span><span class="flex items-center gap-3"><span class="number-box">30</span><strong>дней</strong></span></div><div class="note">${icon("rotate-ccw")}Один клиент не будет получать рекомендации чаще, чем указано.</div>`)}
    ${section("exclusions","6. Исключения","ban", `<div class="checkline"><input type="checkbox" checked>Не трогать клиентов с заказом &lt; 7 дней</div><div class="checkline"><input type="checkbox" checked>Не трогать VIP клиентов (по тегу в CRM)</div><div class="note">${icon("rotate-ccw")}Исключенные клиенты не будут попадать в рекомендации.</div>`)}
    <div class="settings-head" style="margin-top:48px;padding-bottom:80px"><button class="primary-button" style="background:#1e40af">${icon("save")}Сохранить настройки</button><button class="filter-chip">${icon("rotate-ccw")}Сбросить к значениям по умолчанию</button></div>
  </div>`;
}

function setting(label, value) {
  return `<div class="setting-row"><span>${label} ${icon("info")}</span><span class="number-box">${value}<span>${icon("chevron-up")}${icon("chevron-down")}</span></span></div>`;
}

function soon(label) {
  return `${header()}<div class="soon"><h2>Модуль "${label}" скоро появится</h2></div>`;
}

function render() {
  document.getElementById("sidebar").innerHTML = sidebar();
  document.getElementById("sidebar").classList.toggle("open", state.sidebar);
  const views = {
    dashboard,
    recommendations: recommendationsView,
    risk_clients: riskView,
    coupons: couponsView,
    settings: settingsView,
    tasks: () => soon("Задачи"),
    reports: () => soon("Отчёты"),
  };
  document.getElementById("app").innerHTML = (views[state.view] || dashboard)();
  document.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click", () => setView(btn.dataset.view)));
  document.querySelectorAll("[data-coupon]").forEach(row => row.addEventListener("click", () => { state.selectedCoupon = Number(row.dataset.coupon); render(); }));
  document.getElementById("closeCoupon")?.addEventListener("click", e => { e.stopPropagation(); state.selectedCoupon = null; render(); });
  mountIcons();
}

document.getElementById("mobileToggle").addEventListener("click", () => toggleSidebar());
document.getElementById("overlay").addEventListener("click", () => toggleSidebar(false));
render();
