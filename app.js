const categories = [
  {id: 'dia', label: 'Pratos do dia', description: 'Os pratos do dia são servidos até as 16h.'},
  {id: 'executivos', label: 'Executivos', description: 'Pratos para uma ou duas pessoas.'},
  {id: 'porcoes', label: 'Porções'},
  {id: 'lacarte', label: 'À la carte'},
  {id: 'complementos', label: 'Leves e complementos'},
  {id: 'bebidas', label: 'Bebidas'},
  {id: 'drinks', label: 'Drinks e destilados', description: 'Confirme com o garçom os valores que variam entre as cartas de bebidas e drinks.'},
  {id: 'sobremesas', label: 'Sobremesas'},
];

const currency = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL'});
const dailyGroups = groups.filter(group => group.category === 'dia');
const weekdays = ['domingo', 'segunda-feira', ...dailyGroups.map(group => group.title.toLowerCase())];
const currentDay = new Intl.DateTimeFormat('pt-BR', {weekday: 'long', timeZone: 'America/Sao_Paulo'}).format(new Date()).toLowerCase();
const todayIndex = weekdays.indexOf(currentDay) - 2;
const nav = document.querySelector('#categories');
const content = document.querySelector('#menu-content');
const search = document.querySelector('#search');
const clearSearch = document.querySelector('#clear-search');
const announcement = document.querySelector('#menu-announcement');

let activeCategory = categories.some(category => category.id === location.hash.slice(1)) ? location.hash.slice(1) : 'dia';
let activeDay = todayIndex >= 0 ? todayIndex : 0;

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value != null) node.textContent = value;
  return node;
}

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', `#i-${name}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.append(use);
  return svg;
}

function button(className, value, handler) {
  const control = element('button', className, value);
  control.type = 'button';
  control.addEventListener('click', handler);
  return control;
}

function normalize(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/\bcontra\s+file\b/g, 'contrafile').trim();
}

function activateCategory(id) {
  search.value = '';
  activeCategory = id;
  history.replaceState(null, '', `#${id}`);
  renderMenu();
  const anchor = document.querySelector('#cardapio');
  if (window.scrollY > anchor.offsetTop + 160) anchor.scrollIntoView();
}

for (const category of categories) {
  const control = button('category', category.label, () => activateCategory(category.id));
  control.dataset.category = category.id;
  nav.append(control);
}

function renderMenu() {
  const query = normalize(search.value);
  const category = categories.find(entry => entry.id === activeCategory);
  for (const control of nav.children) {
    control.setAttribute('aria-pressed', String(!query && control.dataset.category === activeCategory));
  }
  clearSearch.hidden = search.value.length === 0;
  content.replaceChildren();
  if (query) {
    const tokens = query.split(/\s+/);
    const matches = groups.flatMap(group => {
      const rows = group.items.filter(item => {
        const name = normalize([item.name, item.description, group.title, categories.find(entry => entry.id === group.category).label].join(' '));
        return tokens.every(token => name.includes(token));
      });
      return rows.length ? [{...group, items: rows}] : [];
    });
    const count = matches.reduce((total, group) => total + group.items.length, 0);
    const label = `${count} ${count === 1 ? 'resultado' : 'resultados'}`;
    announcement.textContent = label;
    content.append(element('h3', 'results-title', label));
    if (!count) content.append(element('p', 'empty', 'Nenhum prato ou bebida encontrado. Tente outro termo.'));
    for (const match of matches) content.append(renderGroup(match, true));
    return;
  }

  announcement.textContent = category.label;
  if (category.description) {
    const note = element('p', 'category-note');
    if (category.id === 'dia') note.append(icon('clock'));
    note.append(document.createTextNode(category.description));
    content.append(note);
  }
  if (category.id === 'dia') {
    const days = element('div', 'days');
    days.setAttribute('role', 'group');
    days.setAttribute('aria-label', 'Dia da semana');
    dailyGroups.forEach((group, index) => {
      const control = button('day', group.title.replace('-feira', ''), () => {
        activeDay = index;
        renderMenu();
        content.querySelectorAll('.day')[index].focus();
      });
      control.setAttribute('aria-pressed', String(index === activeDay));
      days.append(control);
    });
    content.append(days, renderGroup(dailyGroups[activeDay]));
    return;
  }
  for (const group of groups.filter(entry => entry.category === category.id)) content.append(renderGroup(group));
}

function renderGroup(group, showCategory = false) {
  const section = element('section', 'menu-group');
  const heading = element('div', 'group-heading');
  if (showCategory) heading.append(element('p', 'eyebrow', categories.find(entry => entry.id === group.category).label));
  heading.append(element('h3', '', group.title));
  if (group.note) heading.append(element('p', 'group-note', group.note));
  const grid = element('div', 'dish-grid');
  for (const item of group.items) grid.append(renderItem(item));
  section.append(heading, grid);
  return section;
}

function renderItem(item) {
  const article = element('article', 'dish');
  const copy = element('div', 'dish-copy');
  copy.append(element('h4', '', item.name));
  if (item.description) copy.append(element('p', '', item.description));
  const prices = element('div', 'prices');
  for (const option of item.options) {
    const price = element('div', 'price');
    if (option.label) price.append(element('small', '', option.label));
    price.append(element('strong', '', currency.format(option.price)));
    prices.append(price);
  }

  if (!item.options.length) prices.append(element('span', 'consult-price', 'Consulte o garçom'));
  article.append(copy, prices);
  return article;
}

search.addEventListener('input', renderMenu);
clearSearch.addEventListener('click', () => {
  search.value = '';
  renderMenu();
  search.focus();
});

renderMenu();
