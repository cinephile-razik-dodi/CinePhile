import { getMovie } from './api.js';
import { createCard } from './card.js';
import { trendingIds } from './trending.js';

const MOVIES_PER_PAGE = 4;

const list = document.querySelector('#movies');
const status = document.querySelector('#status');
const button = document.querySelector('#load-more');

let shown = 0;

async function loadMovies() {
  button.disabled = true;
  status.textContent = 'Chargement...';

  try {
    const ids = trendingIds.slice(shown, shown + MOVIES_PER_PAGE);
    const movies = await Promise.all(ids.map((id) => getMovie(id)));

    list.append(...movies.map((movie) => createCard(movie)));
    shown += ids.length;
    button.hidden = shown >= trendingIds.length;
    status.textContent = '';
  } catch {
    status.textContent = 'Impossible de charger les films.';
  }

  button.disabled = false;
}

button.addEventListener('click', loadMovies);
loadMovies();