import { findPair, ingredients, sources, unassessedPair } from './ingredients.mjs';

const reviewControls = document.querySelector('.review-controls');
const reviewCards = [...document.querySelectorAll('.full-review')];
if (reviewControls && reviewCards.length > 1) {
  const buttons = [...reviewControls.querySelectorAll('[data-filter]')];
  const query = document.querySelector('#review-search');
  const count = document.querySelector('#review-count');
  const empty = document.querySelector('#no-reviews');
  let activeFilter = 'All';

  function updateReviews() {
    const search = query.value.trim().toLowerCase();
    let visible = 0;
    for (const card of reviewCards) {
      const inCategory = activeFilter === 'All' || card.dataset.category === activeFilter;
      card.hidden = !inCategory || !card.dataset.search.toLowerCase().includes(search);
      if (!card.hidden) visible += 1;
    }
    count.textContent = `${visible} ${visible === 1 ? 'review' : 'reviews'}`;
    empty.hidden = visible > 0;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      for (const item of buttons) item.setAttribute('aria-pressed', String(button === item));
      updateReviews();
    });
  }
  query.addEventListener('input', updateReviews);
  reviewControls.hidden = false;
  count.hidden = false;
  updateReviews();
}

const matchForm = document.querySelector('#match-form');
if (matchForm) {
  const first = document.querySelector('#first-ingredient');
  const second = document.querySelector('#second-ingredient');
  const result = document.querySelector('#match-result');

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (content) node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function guidanceItem(label, value, className) {
    const item = element('div', '', className);
    item.append(element('dt', label), element('dd', value));
    return item;
  }

  function updateResult() {
    if (first.value === second.value) {
      result.dataset.tone = 'neutral';
      result.replaceChildren(element('h2', 'Choose two different ingredients'), element('p', 'Change either selection and check the pair again.'));
      second.focus();
      return;
    }

    const pair = findPair(first.value, second.value);
    const [status, timing, advice, references, skinNote] = pair;
    const selected = [ingredients[first.value], ingredients[second.value]];
    result.dataset.tone = status === 'Can use together' ? 'together' : status === 'Use in separate routines' ? 'separate' : 'neutral';
    const heading = element('h2', status, 'pair-status');
    const names = element('p', selected.map(item => item.name).join(' + '), 'pair-names');
    const guidance = element('dl', '', 'pair-guidance');
    const whenToUse = guidanceItem('When to use', timing);
    const times = timing.match(/\b(?:morning|daytime|during the day|daily sun protection|evenings?|nights?)\b/gi) ?? [];
    const icons = [...new Set(times.map(time => /evening|night/i.test(time) ? '🌙' : '☀️'))];
    if (icons.length) {
      const marker = element('span', icons.join(' '), 'pair-timing-icons');
      marker.setAttribute('aria-hidden', 'true');
      whenToUse.querySelector('dd').prepend(marker, ' ');
    }
    guidance.append(guidanceItem('How to use', advice), whenToUse);
    if (skinNote) guidance.append(guidanceItem('Skin notes', skinNote, 'pair-skin-note'));
    const matchingProducts = new Map();

    for (const item of selected) {
      for (const [name, id, note] of item.products) {
        if (!matchingProducts.has(id)) matchingProducts.set(id, { name, notes: new Map() });
        matchingProducts.get(id).notes.set(item.name, note);
      }
    }

    const examples = element('div', '', 'pair-products');
    if (matchingProducts.size) {
      const list = element('ul', '', 'product-links');
      for (const [id, { name, notes }] of matchingProducts) {
        const item = element('li');
        const link = element('a', name);
        link.href = `reviews.html#${id}`;
        const productNotes = [...notes].map(([ingredient, note]) => notes.size > 1 ? `${ingredient}: ${note}` : note);
        item.append(link, element('small', productNotes.join(' · ')));
        list.append(item);
      }
      examples.append(element('h3', 'From my beauty shelf'), list);
    }

    const links = element('details', '', 'pair-sources');
    const list = element('ul');
    for (const key of references) {
      const [label, url, note] = sources[key];
      const item = element('li');
      const link = element('a', label);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.append(link);
      if (note) item.append(element('p', note, 'pair-source-note'));
      list.append(item);
    }
    links.append(element('summary', pair === unassessedPair ? 'General skincare guidance' : 'Sources for this pair'), list);
    result.replaceChildren(heading, names, guidance, examples, links);
  }

  matchForm.addEventListener('submit', event => {
    event.preventDefault();
    updateResult();
  });

  first.value = 'vitamin';
  second.value = 'spf';
  updateResult();
}

const feedbackBoard = document.querySelector('.feedback-board');
const feedbackDialog = document.querySelector('#feedback-dialog');
if (feedbackBoard && typeof feedbackDialog?.showModal === 'function') {
  const title = feedbackDialog.querySelector('h3');
  const view = feedbackDialog.querySelector('.feedback-view');
  const image = view.querySelector('img');
  const zoom = feedbackDialog.querySelector('#feedback-zoom');
  let activeNote;

  for (const note of feedbackBoard.querySelectorAll('.feedback-note')) {
    note.setAttribute('aria-haspopup', 'dialog');
    note.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      event.preventDefault();
      activeNote = note;
      title.textContent = note.querySelector('.feedback-note-name').textContent;
      image.alt = note.dataset.imageAlt;
      image.width = Number(note.dataset.imageWidth);
      image.height = Number(note.dataset.imageHeight);
      image.src = note.href;

      view.classList.remove('is-zoomed');
      zoom.textContent = 'Zoom in';
      feedbackDialog.showModal();
      view.scrollTo(0, 0);
    });
  }

  zoom.addEventListener('click', () => {
    const enlarged = view.classList.toggle('is-zoomed');
    zoom.textContent = enlarged ? 'Zoom out' : 'Zoom in';
  });

  feedbackDialog.addEventListener('close', () => {
    activeNote?.focus({preventScroll: true});
    activeNote = undefined;
  });
}
