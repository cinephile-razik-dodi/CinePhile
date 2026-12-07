import { getMovie } from './api.js';
import { createCard } from './card.js';
import { trendingIds } from './trending.js';
import { BANNER_SIZE, initBanner } from './banner.js';

const MOVIES_PER_PAGE = 4;
const otherIds = trendingIds.slice(BANNER_SIZE);

const list = document.querySelector('#movies');
const status = document.querySelector('#status');
const button = document.querySelector('#load-more');

let shown = 0;

async function loadMovies() {
  button.disabled = true;
  status.textContent = 'Chargement...';

  try {
    const ids = otherIds.slice(shown, shown + MOVIES_PER_PAGE);
    const movies = await Promise.all(ids.map((id) => getMovie(id)));

    list.append(...movies.map((movie) => createCard(movie)));
    shown += ids.length;
    button.hidden = shown >= otherIds.length;
    status.textContent = '';
  } catch {
    status.textContent = 'Impossible de charger les films.';
  }

  button.disabled = false;
}

button.addEventListener('click', loadMovies);
loadMovies();
initBanner();
