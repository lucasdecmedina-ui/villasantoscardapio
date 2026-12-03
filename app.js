const categories = [
  {id: 'dia', label: 'Pratos do dia', description: 'Os pratos do dia são servidos até as 16h.'},
  {id: 'executivos', label: 'Executivos', description: 'Pratos para uma ou duas pessoas.'},
  {id: 'porcoes', label: 'Porções'},
  {id: 'lacarte', label: 'À la carte'},
  {id: 'complementos', label: 'Leves e complementos'},
  {id: 'bebidas', label: 'Bebidas'},
  {id: 'drinks', label: 'Drinks e destilados', description: 'Algumas doses aparecem com valores diferentes nas duas cartas do PDF. Confirme o preço com o atendimento.'},
  {id: 'sobremesas', label: 'Sobremesas'},
];

const currency = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL'});
const items = new Map(groups.flatMap(group => group.items.map(item => [item.id, {...item, group: group.title, category: group.category}])));
const dailyGroups = groups.filter(group => group.category === 'dia');
const weekdays = ['domingo', 'segunda-feira', ...dailyGroups.map(group => group.title.toLowerCase())];
const currentDay = new Intl.DateTimeFormat('pt-BR', {weekday: 'long', timeZone: 'America/Sao_Paulo'}).format(new Date()).toLowerCase();
const todayIndex = weekdays.indexOf(currentDay) - 2;
const storageKey = 'villa-santos-order-v1';
const whatsapp = 'https://wa.me/5513992092086';

const nav = document.querySelector('#categories');
const content = document.querySelector('#menu-content');
const search = document.querySelector('#search');
const clearSearch = document.querySelector('#clear-search');
const announcement = document.querySelector('#menu-announcement');
const orderDialog = document.querySelector('#order-dialog');
const optionDialog = document.querySelector('#option-dialog');
const openOrder = document.querySelector('#open-order');
const toast = document.querySelector('#toast');

let activeCategory = categories.some(category => category.id === location.hash.slice(1)) ? location.hash.slice(1) : 'dia';
let activeDay = todayIndex >= 0 ? todayIndex : 0;
let toastTimer;
const order = restoreOrder();

function restoreOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return new Map(saved.filter(([key, quantity]) => {
      const [id, index] = key.split(':');
      return items.get(id)?.options[index] && Number.isInteger(quantity) && quantity > 0 && quantity <= 99;
    }));
  } catch {
    return new Map();
  }
}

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
  const bottom = element('div', 'dish-bottom');
  const prices = element('div', 'prices');
  for (const option of item.options) {
    const price = element('div', 'price');
    if (option.label) price.append(element('small', '', option.label));
    price.append(element('strong', '', currency.format(option.price)));
    prices.append(price);
  }

  if (item.options.length === 0) {
    const link = element('a', 'consult-price', 'Consultar preço');
    link.href = `${whatsapp}?text=${encodeURIComponent(`Olá, Villa Santos! Qual é o valor de ${item.name} (${items.get(item.id).group})?`)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    prices.append(link);
  } else {
    const add = button('add-button', '', () => item.options.length === 1 ? changeQuantity(`${item.id}:0`, 1) : chooseOption(item));
    add.setAttribute('aria-label', `Adicionar ${item.name}`);
    add.append(icon('plus'));
    bottom.append(add);
  }
  bottom.prepend(prices);
  article.append(copy, bottom);
  return article;
}

function chooseOption(item) {
  document.querySelector('#option-title').textContent = item.name;
  const description = document.querySelector('#option-description');
  description.textContent = item.description || '';
  description.hidden = !item.description;
  const list = document.querySelector('#option-list');
  list.replaceChildren();
  item.options.forEach((option, index) => {
    const control = button('option', '', () => {
      optionDialog.close();
      changeQuantity(`${item.id}:${index}`, 1);
    });
    control.append(element('span', '', option.label), element('strong', '', currency.format(option.price)), icon('plus'));
    list.append(control);
  });
  optionDialog.showModal();
}

function changeQuantity(key, amount) {
  const quantity = Math.min(99, (order.get(key) || 0) + amount);
  if (quantity <= 0) order.delete(key);
  else order.set(key, quantity);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...order]));
  } catch {
    // The current order remains available in memory.
  }
  renderOrder();
  if (amount > 0 && !orderDialog.open) {
    clearTimeout(toastTimer);
    toast.hidden = false;
    toast.textContent = quantity === 99 ? 'Limite de 99 unidades por item.' : 'Adicionado ao pedido';
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2300);
  }
}

function renderOrder() {
  const list = document.querySelector('#order-items');
  const footer = document.querySelector('#order-footer');
  const countLabel = document.querySelector('#order-count');
  const focusedControl = document.activeElement?.dataset.orderFocus;
  let restoreFocus;
  let quantityTotal = 0;
  let subtotal = 0;
  const message = [];
  list.replaceChildren();

  for (const [key, quantity] of order) {
    const [id, index] = key.split(':');
    const item = items.get(id);
    const option = item.options[index];
    const category = item.category === 'dia' ? item.group : categories.find(entry => entry.id === item.category).label;
    const lineTotal = Math.round(option.price * 100) * quantity;
    const row = element('article', 'order-row');
    const head = element('div', 'order-row-heading');
    head.append(element('h3', '', item.name), element('strong', '', currency.format(lineTotal / 100)));
    const tags = [category, option.label].filter(Boolean).join(' · ');
    const quantityControl = element('div', 'quantity');
    for (const [amount, action, symbol] of [[-1, 'Diminuir', 'minus'], [1, 'Aumentar', 'plus']]) {
      if (amount === 1) quantityControl.append(element('span', '', quantity));
      const control = button('icon-button', '', () => changeQuantity(key, amount));
      control.append(icon(symbol));
      control.setAttribute('aria-label', `${action} quantidade de ${item.name}`);
      control.dataset.orderFocus = `${key}:${amount}`;
      if (focusedControl === control.dataset.orderFocus) restoreFocus = control;
      quantityControl.append(control);
    }
    row.append(head, element('p', '', tags), quantityControl);
    list.append(row);
    quantityTotal += quantity;
    subtotal += lineTotal;
    message.push(`${quantity}× ${item.name} (${tags}) — ${currency.format(lineTotal / 100)}`);
  }

  countLabel.textContent = quantityTotal;
  countLabel.hidden = quantityTotal === 0;
  footer.hidden = quantityTotal === 0;
  if (quantityTotal) {
    const total = currency.format(subtotal / 100);
    document.querySelector('#order-total').textContent = total;
    const text = `Olá, Villa Santos! Gostaria de confirmar a disponibilidade e os valores deste pedido:\n\n${message.join('\n')}\n\nSubtotal do cardápio: ${total}`;
    document.querySelector('#order-whatsapp').href = `${whatsapp}?text=${encodeURIComponent(text)}`;
  } else {
    list.append(element('p', 'empty', 'Seu pedido está vazio. Adicione pratos ou bebidas pelo cardápio.'));
  }
  if (focusedControl) (restoreFocus || list.querySelector('button') || orderDialog.querySelector('[data-close]')).focus();
}

search.addEventListener('input', renderMenu);
clearSearch.addEventListener('click', () => {
  search.value = '';
  renderMenu();
  search.focus();
});
openOrder.addEventListener('click', () => {
  renderOrder();
  orderDialog.showModal();
});
for (const dialog of [optionDialog, orderDialog]) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
}

renderMenu();
renderOrder();
