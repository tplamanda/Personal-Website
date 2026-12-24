/* Price Tracker demo: compare prices across shops and log new ones.
   Everything is kept in memory, so reloading the page starts again. */
"use strict";

const byId = (id) => document.getElementById(id);
/* Select value for "type your own" */
const NEW = "__new";

const escapeHtml = (value) =>
  String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const yen = (amount) => `¥${amount.toLocaleString("ja-JP")}`;
const effectivePrice = (record) => (record.sale > 0 ? record.sale : record.orig);

function isoDate(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
const today = () => isoDate(new Date());

function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return isoDate(date);
}

function icon(name, size = 18) {
  const paths = (ICONS[name] || ICONS.Pantry)
    .split("|")
    .map((d) => `<path d="${d}"/>`)
    .join("");
  return `<svg class="ic" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
}

/* ---------- Data ---------- */

/* Turns a sample entry into a record; the last history entry is the current price. */
function record(item, store, brand, size, history) {
  const [days, orig, sale] = history[history.length - 1];
  return {
    item,
    store,
    brand,
    size,
    orig,
    sale: sale || 0,
    date: daysAgo(days),
    hist: history.map(([d, o, s]) => ({ date: daysAgo(d), orig: o, sale: s || 0 })),
  };
}

let data;
let currentSection = null;
let currentCategory = "All";

/* Records, plus any shops, brands and products the visitor adds */
function loadSampleData() {
  const samples = sampleRecords();
  data = Object.fromEntries(
    Object.keys(SECTIONS).map((key) => [key, { recs: samples[key], stores: [], brands: {}, items: {} }]),
  );
}

const sectionData = () => data[currentSection];
const sectionInfo = () => SECTIONS[currentSection];
const allItems = () => ({ ...sectionInfo().items, ...sectionData().items });
const brandsFor = (item) => [...(allItems()[item] || [null, []])[1], ...(sectionData().brands[item] || [])];
const allStores = () => [...sectionInfo().stores, ...sectionData().stores];

/* ---------- Screens ---------- */

function showHome() {
  currentSection = null;
  byId("section").hidden = true;
  byId("home").hidden = false;
  byId("title").innerHTML = `${icon("Logo", 24)}Price Tracker`;
  byId("home").innerHTML = Object.entries(SECTIONS)
    .map(([key, section]) => {
      const count = data[key].recs.length;
      return `<button class="tile" data-section="${key}">${icon(section.icon, 30)}<div><b>${section.name}</b><small>${section.description}</small></div><span>${count} ${count === 1 ? "price" : "prices"}</span></button>`;
    })
    .join("");
}

function openSection(key) {
  currentSection = key;
  currentCategory = "All";
  byId("home").hidden = true;
  byId("section").hidden = false;
  byId("title").innerHTML = `${icon(sectionInfo().icon, 24)}${sectionInfo().name}`;
  byId("search").value = "";
  showMessage("");
  byId("new-item-name").placeholder = `e.g. ${sectionInfo().placeholder}`;
  byId("new-item-category").innerHTML = sectionInfo()
    .categories.map((category) => `<option>${category}</option>`)
    .join("");
  fillItemList();
  showTab(1);
}

function showTab(tab) {
  byId("compare-view").hidden = tab !== 1;
  byId("log-view").hidden = tab !== 2;
  byId("tab-compare").className = tab === 1 ? "on" : "";
  byId("tab-log").className = tab === 2 ? "on" : "";
  if (tab === 1) renderPrices();
}

/* ---------- Log price form ---------- */

function selectOptions(values, addLabel, placeholder) {
  const options = values.map((value) => `<option>${escapeHtml(value)}</option>`).join("");
  return `<option value="">${placeholder}</option>${options}<option value="${NEW}">${addLabel}</option>`;
}

function fillItemList(selected) {
  const items = allItems();
  const groups = sectionInfo()
    .categories.map((category) => {
      const names = Object.keys(items).filter((name) => items[name][0] === category);
      if (!names.length) return "";
      const options = names.map((name) => `<option>${escapeHtml(name)}</option>`).join("");
      return `<optgroup label="${category}">${options}</optgroup>`;
    })
    .join("");
  byId("item").innerHTML =
    `<option value="">Select item</option>${groups}<option value="${NEW}">+ Other item</option>`;
  if (selected) byId("item").value = selected;
  onItemChange();
}

function onItemChange() {
  const item = byId("item").value;
  byId("new-item").hidden = item !== NEW;
  byId("brand").innerHTML = selectOptions(
    item === NEW ? [] : brandsFor(item),
    "+ Add brand manually",
    "Select brand",
  );
  byId("store").innerHTML = selectOptions(allStores(), "+ Add store manually", "Select store");
  toggleCustomInput("store", "new-store");
  toggleCustomInput("brand", "new-brand");
}

function toggleCustomInput(selectId, inputId) {
  byId(inputId).hidden = byId(selectId).value !== NEW;
}

/* The chosen option, or what was typed for a new one */
function selectedValue(selectId, inputId) {
  const value = byId(selectId).value;
  return (value === NEW ? byId(inputId).value : value).trim();
}

function showMessage(text) {
  byId("message").textContent = text;
}

/* Adds a record, or updates the one with the same item, shop and brand. */
function savePrice() {
  let item = byId("item").value;
  if (!item) return showMessage("Choose an item");
  if (item === NEW) {
    item = byId("new-item-name").value.trim();
    if (!item) return showMessage("Enter an item name");
    if (!allItems()[item]) sectionData().items[item] = [byId("new-item-category").value, []];
  }

  const store = selectedValue("store", "new-store");
  const brand = selectedValue("brand", "new-brand");
  const orig = Number(byId("original-price").value);
  const sale = Number(byId("sale-price").value) || 0;
  const size = byId("size").value.trim();
  if (!store || !brand) return showMessage("Choose or enter a store and brand");
  if (!orig) return showMessage("Enter the original price");

  if (!allStores().includes(store)) sectionData().stores.push(store);
  if (!brandsFor(item).includes(brand)) (sectionData().brands[item] ||= []).push(brand);

  const date = byId("date").value || today();
  const existing = sectionData().recs.find((r) => r.item === item && r.store === store && r.brand === brand);
  if (!existing) {
    sectionData().recs.push({ item, store, brand, orig, sale, size, date, hist: [{ date, orig, sale }] });
    showMessage("Added");
  } else {
    const oldPrice = effectivePrice(existing);
    if (existing.orig !== orig || existing.sale !== sale) {
      existing.hist.push({ date, orig, sale });
      showMessage(`Price updated: ${yen(oldPrice)} → ${yen(sale > 0 ? sale : orig)}`);
    } else {
      showMessage("Same price, date refreshed");
    }
    Object.assign(existing, { orig, sale, size: size || existing.size, date });
  }

  ["new-item-name", "new-store", "new-brand", "original-price", "sale-price", "size"].forEach((id) => {
    byId(id).value = "";
  });
  byId("date").value = today();
  fillItemList();
}

/* Opens the form filled in with an existing record */
function editRecord(index) {
  const existing = sectionData().recs[index];
  showTab(2);
  fillItemList(existing.item);
  byId("store").value = existing.store;
  toggleCustomInput("store", "new-store");
  byId("brand").value = existing.brand;
  toggleCustomInput("brand", "new-brand");
  byId("original-price").value = existing.orig;
  byId("sale-price").value = existing.sale || "";
  byId("size").value = existing.size || "";
  showMessage("Edit the price and save to log a change");
  window.scrollTo(0, 0);
}

/* The first tap asks for confirmation, the second deletes */
function deleteRecord(index, button) {
  if (button.dataset.confirm) {
    sectionData().recs.splice(index, 1);
    renderPrices();
  } else {
    button.dataset.confirm = "yes";
    button.textContent = "Tap again to delete";
  }
}

/* ---------- Compare list ---------- */

function priceTrend({ hist }) {
  if (hist.length < 2) return "";
  const change = effectivePrice(hist[hist.length - 1]) - effectivePrice(hist[hist.length - 2]);
  if (!change) return "";
  return ` <span class="${change < 0 ? "dn" : "up"}">${change < 0 ? "▼" : "▲"}${yen(Math.abs(change))}</span>`;
}

function historyLine({ date, orig, sale }) {
  const price = sale > 0 ? `<s>${yen(orig)}</s> ${yen(sale)} (sale)` : yen(orig);
  return `<div class="h"><span>${date}</span><span>${price}</span></div>`;
}

function priceRow({ record: r, index }, cheapest, isBest) {
  const difference = effectivePrice(r) - cheapest;
  return `<div class="row" data-history="${index}">
      <div><b>${escapeHtml(r.store)}</b>${isBest ? '<span class="best">Cheapest</span>' : ""}<small>${escapeHtml(r.brand)}${r.size ? ` · ${escapeHtml(r.size)}` : ""}</small></div>
      <div class="pr">${r.sale > 0 ? `<s>${yen(r.orig)}</s> ` : ""}<b>${yen(effectivePrice(r))}</b>${priceTrend(r)}<small>${difference ? `+${yen(difference)} · ` : ""}${r.date}</small></div>
    </div>
    <div class="hist" id="history-${index}" hidden>
      <b>Price history</b>${r.hist.slice().reverse().map(historyLine).join("")}
      <div class="a"><button data-edit="${index}">Update price</button><button data-delete="${index}">Delete</button></div>
    </div>`;
}

function itemCard(name, category, rows) {
  rows.sort((a, b) => effectivePrice(a.record) - effectivePrice(b.record));
  const cheapest = effectivePrice(rows[0].record);
  const body = rows.map((row, i) => priceRow(row, cheapest, i === 0 && rows.length > 1)).join("");
  return `<div class="card"><div class="top"><b>${icon(category, 20)}${escapeHtml(name)}</b><span>${escapeHtml(category)}</span></div>${body}</div>`;
}

function renderCategories(categories) {
  byId("categories").innerHTML = ["All", ...categories]
    .map((category) => {
      const active = category === currentCategory ? "on" : "";
      const picture = category === "All" ? "" : icon(category, 15);
      return `<button class="chip ${active}" data-category="${escapeHtml(category)}">${picture}${escapeHtml(category)}</button>`;
    })
    .join("");
}

function renderPrices() {
  const query = byId("search").value.toLowerCase();
  const items = allItems();
  const records = sectionData().recs;

  const categories = [...new Set(records.map((r) => items[r.item][0]))];
  if (currentCategory !== "All" && !categories.includes(currentCategory)) currentCategory = "All";
  renderCategories(categories);

  const groups = {};
  records.forEach((r, index) => {
    if (query && !r.item.toLowerCase().includes(query)) return;
    if (currentCategory !== "All" && items[r.item][0] !== currentCategory) return;
    (groups[r.item] ||= []).push({ record: r, index });
  });

  const names = Object.keys(groups).sort();
  byId("list").innerHTML = names.length
    ? names.map((name) => itemCard(name, items[name][0], groups[name])).join("")
    : '<div class="empty">No prices yet. Open "Log price" to add your first item.</div>';
}

/* ---------- Calendar ---------- */

/* The month on show; null until the calendar is opened */
let month = null;

function openCalendar() {
  if (!month) {
    const [year, monthNumber] = (byId("date").value || today()).split("-").map(Number);
    month = { year, index: monthNumber - 1 };
  }
  drawCalendar();
}

function changeMonth(step) {
  const date = new Date(month.year, month.index + step, 1);
  month = { year: date.getFullYear(), index: date.getMonth() };
  drawCalendar();
}

function pickDate(value) {
  byId("date").value = value;
  byId("calendar").hidden = true;
  month = null;
}

function drawCalendar() {
  const { year, index } = month;
  const pad = (n) => String(n).padStart(2, "0");
  const firstWeekday = new Date(year, index, 1).getDay();
  const dayCount = new Date(year, index + 1, 0).getDate();
  const selected = byId("date").value;
  const weekdays = [..."SMTWTFS"].map((day) => `<small>${day}</small>`).join("");
  const days = Array.from({ length: dayCount }, (_, i) => {
    const value = `${year}-${pad(index + 1)}-${pad(i + 1)}`;
    return `<button class="${value === selected ? "on" : ""}" data-date="${value}">${i + 1}</button>`;
  }).join("");

  byId("calendar").innerHTML =
    `<div class="ch"><button data-month="-1">‹</button><b>${year}/${pad(index + 1)}</b><button data-month="1">›</button></div>
    <div class="cg">${weekdays}${"<i></i>".repeat(firstWeekday)}${days}</div>`;
  byId("calendar").hidden = false;
}

/* ---------- Events ---------- */

/* Buttons that are redrawn often are handled here, by their data- attribute */
const CLICK_ACTIONS = {
  section: (value) => openSection(value),
  home: () => showHome(),
  tab: (value) => showTab(Number(value)),
  category: (value) => {
    currentCategory = value;
    renderPrices();
  },
  history: (value) => {
    const panel = byId(`history-${value}`);
    panel.hidden = !panel.hidden;
  },
  edit: (value) => editRecord(Number(value)),
  delete: (value, button) => deleteRecord(Number(value), button),
  month: (value) => changeMonth(Number(value)),
  date: (value) => pickDate(value),
};

byId("app").addEventListener("click", (event) => {
  for (const [name, action] of Object.entries(CLICK_ACTIONS)) {
    const target = event.target.closest(`[data-${name}]`);
    if (target) return action(target.dataset[name], target);
  }
});

byId("reset").addEventListener("click", (event) => {
  event.preventDefault();
  loadSampleData();
  showHome();
});
byId("search").addEventListener("input", renderPrices);
byId("item").addEventListener("change", onItemChange);
byId("store").addEventListener("change", () => toggleCustomInput("store", "new-store"));
byId("brand").addEventListener("change", () => toggleCustomInput("brand", "new-brand"));
byId("date").addEventListener("click", openCalendar);
byId("save").addEventListener("click", savePrice);

byId("date").value = today();
loadSampleData();
showHome();
