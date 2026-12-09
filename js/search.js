//Recherche dynamique des films via l'API OMDb

import { searchMovies } from './api.js';
import { createCard } from './card.js';

const DELAY = 400;

const input = document.querySelector('#search-input');
const list = document.querySelector('#movies');
const status = document.querySelector('#status');
const button = document.querySelector('#load-more');

let query = '';
let page = 1;
let timer;
let lastRequest = 0;

function showError(error) {
  button.hidden = true;
  status.textContent =
    error === 'Too many results.'
      ? 'Trop de résultats, précisez le titre.'
      : 'Aucun film trouvé.';
}

function showResults(data) {
  list.append(...data.Search.map((movie) => createCard(movie)));
  page++;
  button.hidden = list.children.length >= Number(data.totalResults);
  status.textContent = `Résultats trouvés : ${data.totalResults}`;
}

async function loadResults() {
  lastRequest++;
  const request = lastRequest;

  button.disabled = true;
  status.textContent = 'Recherche en cours...';

  try {
    const data = await searchMovies(query, page);
    if (request !== lastRequest) return;

    if (data.Response === 'False') {
      showError(data.Error);
    } else {
      showResults(data);
    }
  } catch {
    if (request !== lastRequest) return;
    status.textContent = 'La recherche ne fonctionne pas pour le moment.';
  }

  button.disabled = false;
}

function saveQuery() {
  const url = query === '' ? 'search.html' : `search.html?q=${encodeURIComponent(query)}`;
  history.replaceState(null, '', url);
}

function startSearch() {
  query = input.value.trim();
  page = 1;
  lastRequest++;
  list.replaceChildren();
  button.hidden = true;
  status.textContent = '';
  saveQuery();

  if (query !== '') {
    loadResults();
  }
}

input.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(startSearch, DELAY);
});

button.addEventListener('click', loadResults);

input.value = new URLSearchParams(window.location.search).get('q') ?? '';
startSearch();
