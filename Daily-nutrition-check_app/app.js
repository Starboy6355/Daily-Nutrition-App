// LOCAL_FOODS comes from data/foods.js, loaded as a plain script before this one.

// ---------- storage helpers ----------
const KEYS = {
  days: 'nlog:days',
  customFoods: 'nlog:customFoods',
  goals: 'nlog:goals',
  apiKey: 'nlog:apiKey',
  theme: 'nlog:theme',
};

// ---------- theme (apply immediately, before render, to avoid flash) ----------
const savedTheme = localStorage.getItem(KEYS.theme) || 'light';
document.body.classList.toggle('dark', savedTheme === 'dark');

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function saveJSON(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

let days = loadJSON(KEYS.days, {});
let customFoods = loadJSON(KEYS.customFoods, []);
let goals = loadJSON(KEYS.goals, {});
let apiKey = localStorage.getItem(KEYS.apiKey) || '';

const TODAY = todayStr();
if (!days[TODAY]) days[TODAY] = [];

let selectedFood = null; // { name, source, per100g }

// ---------- DOM refs ----------
const $ = (id) => document.getElementById(id);

$('todayDate').textContent = new Date().toLocaleDateString(undefined, {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
});

// ---------- settings panel ----------
// ---------- settings drawer ----------
function openSettings() {
  $('settingsPanel').classList.add('open');
  $('settingsOverlay').classList.add('open');
}
function closeSettings() {
  $('settingsPanel').classList.remove('open');
  $('settingsOverlay').classList.remove('open');
}
$('settingsBtn').addEventListener('click', openSettings);
$('closeSettingsBtn').addEventListener('click', closeSettings);
$('settingsOverlay').addEventListener('click', closeSettings);
$('apiKeyInput').value = apiKey;
$('saveKeyBtn').addEventListener('click', () => {
  apiKey = $('apiKeyInput').value.trim();
  localStorage.setItem(KEYS.apiKey, apiKey);
  alert('Saved. USDA search will use this key from now on.');
});
$('clearDataBtn').addEventListener('click', () => {
  if (!confirm('This deletes your entire log, custom foods, and goals from this browser. Continue?')) return;
  localStorage.removeItem(KEYS.days);
  localStorage.removeItem(KEYS.customFoods);
  localStorage.removeItem(KEYS.goals);
  localStorage.removeItem(KEYS.apiKey);
  location.reload();
});
function setActiveThemeButton() {
  const isDark = document.body.classList.contains('dark');
  $('themeLightBtn').classList.toggle('active', !isDark);
  $('themeDarkBtn').classList.toggle('active', isDark);
}
$('themeLightBtn').addEventListener('click', () => {
  document.body.classList.remove('dark');
  localStorage.setItem(KEYS.theme, 'light');
  setActiveThemeButton();
});
$('themeDarkBtn').addEventListener('click', () => {
  document.body.classList.add('dark');
  localStorage.setItem(KEYS.theme, 'dark');
  setActiveThemeButton();
});
setActiveThemeButton();

$('goalCal').value = goals.cal || '';
$('goalProtein').value = goals.protein || '';
$('goalFiber').value = goals.fiber || '';
$('saveGoalsBtn').addEventListener('click', () => {
  goals = {
    cal: Number($('goalCal').value) || 0,
    protein: Number($('goalProtein').value) || 0,
    fiber: Number($('goalFiber').value) || 0,
  };
  saveJSON(KEYS.goals, goals);
  renderTotals();
  alert('Goals saved. These are your own numbers — nothing here is a recommendation.');
});

// ---------- search ----------
const searchInput = $('searchInput');
const searchResults = $('searchResults');

function allLocalFoods() {
  return [
    ...LOCAL_FOODS.map(f => ({ ...f, source: 'local' })),
    ...customFoods.map(f => ({ ...f, source: 'custom' })),
  ];
}

function renderResults(items) {
  if (!items.length) {
    searchResults.innerHTML = `<div class="result-item"><span class="muted small">No matches. Try a different word, or add it as a custom food below.</span></div>`;
    searchResults.classList.remove('hidden');
    return;
  }
  searchResults.innerHTML = items.map((f, i) => `
    <div class="result-item" data-idx="${i}">
      <div>
        <div class="result-name">${escapeHTML(f.name)}</div>
        <div class="result-meta">${f.per100g.cal} kcal / 100g · ${escapeHTML(f.category || '')}</div>
      </div>
      <span class="tag ${f.source}">${f.source}</span>
    </div>
  `).join('');
  searchResults.classList.remove('hidden');
  searchResults.querySelectorAll('.result-item').forEach((el) => {
    const idx = Number(el.dataset.idx);
    if (!Number.isNaN(idx)) el.addEventListener('click', () => selectFood(items[idx]));
  });
}

let lastLocalMatches = [];

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) { searchResults.classList.add('hidden'); return; }
  lastLocalMatches = allLocalFoods().filter(f => f.name.toLowerCase().includes(q)).slice(0, 25);
  renderResults(lastLocalMatches);
});

$('usdaSearchBtn').addEventListener('click', async () => {
  const q = searchInput.value.trim();
  if (!q) { alert('Type a food name first.'); return; }
  if (!apiKey) {
    alert('Add a free USDA API key in Settings first (api.data.gov/signup), or keep using the built-in list.');
    return;
  }
  $('usdaSearchBtn').textContent = 'Searching…';
  try {
    const usdaMatches = await searchUSDA(q, apiKey);
    renderResults([...lastLocalMatches, ...usdaMatches]);
  } catch (err) {
    alert('USDA search failed: ' + err.message);
  } finally {
    $('usdaSearchBtn').textContent = 'Search USDA too';
  }
});

async function searchUSDA(query, key) {
  const url = `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${encodeURIComponent(key)}&query=${encodeURIComponent(query)}&pageSize=10`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const NUTRIENT_MAP = { '208': 'cal', '203': 'protein', '205': 'carbs', '204': 'fat', '291': 'fiber', '301': 'calcium', '303': 'iron', '320': 'vitA', '401': 'vitC' };
  return (data.foods || []).map((food) => {
    const per100g = { cal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, calcium: 0, iron: 0, vitA: 0, vitC: 0 };
    (food.foodNutrients || []).forEach((n) => {
      const key = NUTRIENT_MAP[String(n.nutrientNumber)];
      if (key) per100g[key] = n.value || 0;
    });
    return { name: food.description, category: food.dataType || 'USDA', source: 'usda', per100g };
  });
}

// Only offer generic fallback units that actually make sense for a food's category,
// and only when the food has no specific serving of its own defined (to avoid
// confusing near-duplicates like "1 roti = 40g" next to a generic "Piece = 50g").
function categoryGenericUnits(food) {
  const cat = (food.category || '').toLowerCase();
  const byLabel = (re) => GENERIC_UNITS.filter(u => re.test(u.label));
  if (cat.includes('beverage')) return byLabel(/cup|glass/i);
  if (cat.includes('fruit')) return byLabel(/piece/i);
  if (cat.includes('vegetable') || cat.includes('legume') || cat.includes('curry')) return byLabel(/bowl|katori/i);
  if (cat.includes('snack') || cat.includes('sweet')) return byLabel(/piece/i);
  if (cat.includes('grain')) return byLabel(/piece|slice/i);
  if (cat.includes('dairy')) return byLabel(/glass|katori/i);
  if (cat.includes('non-veg') || cat.includes('protein')) return byLabel(/piece|bowl/i);
  return byLabel(/bowl|cup/i); // sensible default for anything uncategorized (e.g. USDA results)
}

function populateUnitSelect(food) {
  const select = $('unitSelect');
  const opts = [{ label: 'Grams (g)', value: 'g' }];
  if (food.servings && food.servings.length) {
    // This food has its own real-world serving(s) — use only those, no generic guesses.
    food.servings.forEach(s => opts.push({ label: s.label, value: String(s.grams) }));
  } else {
    categoryGenericUnits(food).forEach(g => opts.push({ label: g.label, value: String(g.grams) }));
  }
  select.innerHTML = opts.map(o => `<option value="${o.value}">${escapeHTML(o.label)}</option>`).join('');
  select.value = 'g';
}

function toggleUnitInputs() {
  const isGrams = $('unitSelect').value === 'g';
  $('gramsInputWrap').classList.toggle('hidden', !isGrams);
  $('countInputWrap').classList.toggle('hidden', isGrams);
  if (!isGrams) updateCountPreview();
}

function updateCountPreview() {
  const gramsPerUnit = Number($('unitSelect').value) || 0;
  const count = Number($('countInput').value) || 0;
  $('countPreview').textContent = `= ${Math.round(count * gramsPerUnit)} g`;
}

$('unitSelect').addEventListener('change', toggleUnitInputs);
$('countInput').addEventListener('input', updateCountPreview);

function selectFood(food) {
  selectedFood = food;
  $('selectedFoodName').textContent = food.name;
  const tag = $('selectedFoodSource');
  tag.textContent = food.source;
  tag.className = 'tag ' + food.source;
  $('addFoodForm').classList.remove('hidden');
  $('qtyInput').value = 100;
  $('countInput').value = 1;
  populateUnitSelect(food);
  toggleUnitInputs();
}

$('cancelAddBtn').addEventListener('click', () => {
  selectedFood = null;
  $('addFoodForm').classList.add('hidden');
});

document.querySelectorAll('.chip').forEach((btn) => {
  btn.addEventListener('click', () => { $('qtyInput').value = btn.dataset.g; });
});

$('addEntryBtn').addEventListener('click', () => {
  if (!selectedFood) return;
  const unitVal = $('unitSelect').value;
  let grams, displayQty;
  if (unitVal === 'g') {
    grams = Number($('qtyInput').value);
    if (!grams || grams <= 0) { alert('Enter a quantity in grams.'); return; }
    displayQty = `${grams} g`;
  } else {
    const count = Number($('countInput').value);
    const gramsPerUnit = Number(unitVal);
    if (!count || count <= 0) { alert('Enter how many.'); return; }
    grams = count * gramsPerUnit;
    const unitLabel = $('unitSelect').selectedOptions[0].textContent.replace(/\s*\(~?\d+g\)/, '');
    displayQty = `${count} × ${unitLabel} (${Math.round(grams)} g)`;
  }
  const entry = {
    id: Date.now() + Math.random().toString(36).slice(2, 6),
    name: selectedFood.name,
    source: selectedFood.source,
    qtyG: grams,
    displayQty,
    per100g: selectedFood.per100g,
  };
  days[TODAY].push(entry);
  saveJSON(KEYS.days, days);
  selectedFood = null;
  $('addFoodForm').classList.add('hidden');
  searchInput.value = '';
  searchResults.classList.add('hidden');
  renderLog();
  renderTotals();
  renderHistory();
});

// ---------- custom foods ----------
$('saveCustomFoodBtn').addEventListener('click', () => {
  const name = $('cfName').value.trim();
  if (!name) { alert('Give the food a name.'); return; }
  const num = (id) => Number($(id).value) || 0;
  const servingLabel = $('cfServingLabel').value.trim();
  const servingGrams = num('cfServingGrams');
  const food = {
    name,
    category: 'Custom',
    per100g: {
      cal: num('cfCal'), protein: num('cfProtein'), carbs: num('cfCarbs'), fat: num('cfFat'),
      fiber: num('cfFiber'), calcium: 0, iron: 0, vitA: 0, vitC: 0,
    },
  };
  if (servingLabel && servingGrams > 0) food.servings = [{ label: servingLabel, grams: servingGrams }];
  customFoods.push(food);
  saveJSON(KEYS.customFoods, customFoods);
  ['cfName','cfCal','cfProtein','cfCarbs','cfFat','cfFiber','cfServingLabel','cfServingGrams'].forEach(id => $(id).value = '');
  alert(`"${food.name}" saved. Search for it any time now.`);
});

// ---------- log rendering ----------
function scaledNutrients(entry) {
  const factor = entry.qtyG / 100;
  const out = {};
  Object.entries(entry.per100g).forEach(([k, v]) => { out[k] = v * factor; });
  return out;
}

function renderLog() {
  const entries = days[TODAY] || [];
  const list = $('logList');
  if (!entries.length) {
    list.innerHTML = `<p class="muted small" id="emptyLogMsg">Nothing logged yet today — search above to add your first item.</p>`;
    return;
  }
  list.innerHTML = entries.map((e) => {
    const n = scaledNutrients(e);
    return `
      <div class="log-item" data-id="${e.id}">
        <div class="log-item-main">
          <span class="log-item-name">${escapeHTML(e.name)} <span class="tag ${e.source}">${e.source}</span></span>
          <span class="log-item-meta">${escapeHTML(e.displayQty || `${e.qtyG} g`)} · ${n.cal.toFixed(0)} kcal · ${n.protein.toFixed(1)}g protein · ${n.fat.toFixed(1)}g fat · ${n.fiber.toFixed(1)}g fiber</span>
        </div>
        <button class="remove-btn" data-id="${e.id}" title="Remove">×</button>
      </div>
    `;
  }).join('');
  list.querySelectorAll('.remove-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      days[TODAY] = days[TODAY].filter(e => e.id !== btn.dataset.id);
      saveJSON(KEYS.days, days);
      renderLog();
      renderTotals();
      renderHistory();
    });
  });
}

function sumEntries(entries) {
  const totals = { cal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, calcium: 0, iron: 0, vitA: 0, vitC: 0 };
  entries.forEach((e) => {
    const n = scaledNutrients(e);
    Object.keys(totals).forEach(k => totals[k] += n[k] || 0);
  });
  return totals;
}

// ---------- totals / plate ring ----------
function renderTotals() {
  const totals = sumEntries(days[TODAY] || []);
  const neutralCap = goals.cal > 0 ? goals.cal : 3000;
  const ratio = Math.min(totals.cal / neutralCap, 1);
  const circumference = 2 * Math.PI * 86;
  const ring = $('calRing');
  ring.style.strokeDasharray = `${circumference * ratio} ${circumference}`;
  $('calNumber').textContent = Math.round(totals.cal);

  const macroDefs = [
    { key: 'protein', label: 'Protein', unit: 'g', goalKey: 'protein' },
    { key: 'carbs', label: 'Carbs', unit: 'g' },
    { key: 'fat', label: 'Fat', unit: 'g' },
    { key: 'fiber', label: 'Fiber', unit: 'g', goalKey: 'fiber' },
  ];
  const macroMax = Math.max(...macroDefs.map(m => totals[m.key]), 1);
  $('macroBars').innerHTML = macroDefs.map((m) => {
    const val = totals[m.key];
    const goal = m.goalKey ? goals[m.goalKey] : 0;
    const pct = goal > 0 ? Math.min((val / goal) * 100, 100) : Math.min((val / macroMax) * 100, 100);
    const over = goal > 0 && val > goal;
    const goalText = goal > 0 ? ` / ${goal}${m.unit} goal` : '';
    return `
      <div class="bar-row">
        <div class="bar-label"><span>${m.label}</span><span class="val">${val.toFixed(1)}${m.unit}${goalText}</span></div>
        <div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join('');
}

// ---------- history ----------
function renderHistory() {
  const dates = Object.keys(days).filter(d => (days[d] || []).length > 0).sort().reverse().slice(0, 30);
  const list = $('historyList');
  if (!dates.length) {
    list.innerHTML = `<p class="muted small">No history yet — once you log a few days, they'll show up here.</p>`;
    return;
  }
  const calByDate = dates.map(d => ({ d, cal: sumEntries(days[d]).cal }));
  const maxCal = Math.max(...calByDate.map(x => x.cal), 1);
  list.innerHTML = calByDate.map(({ d, cal }) => {
    const pct = Math.min((cal / maxCal) * 100, 100);
    const label = d === TODAY ? 'Today' : new Date(d + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return `
      <div class="history-row">
        <span class="history-date">${label}</span>
        <div class="history-track"><div class="history-fill" style="width:${pct}%"></div></div>
        <span class="history-val">${Math.round(cal)} kcal</span>
      </div>
    `;
  }).join('');
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------- init ----------
renderLog();
renderTotals();
renderHistory();
