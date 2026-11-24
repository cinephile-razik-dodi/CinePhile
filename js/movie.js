import { getMovie } from './api.js';
import { translateGenres } from './genres.js';
import { createPoster } from './card.js';

const id = new URLSearchParams(window.location.search).get('id');

const status = document.querySelector('#status');
const article = document.querySelector('#movie');

function setText(selector, value) {
  const element = document.querySelector(selector);
  element.textContent = value === 'N/A' ? 'Non disponible' : value;
}

function formatDate(date) {
  if (!date || date === 'N/A') return 'N/A';
  return new Date(date).toLocaleDateString('fr-FR');
}

function showRatings(ratings) {
  const list = document.querySelector('#ratings');

  if (ratings.length === 0) {
    const item = document.createElement('li');
    item.textContent = 'Aucune note pour le moment';
    list.append(item);
    return;
  }

  ratings.forEach((rating) => {
    const item = document.createElement('li');
    item.textContent = `${rating.Source} : ${rating.Value}`;
    list.append(item);
  });
}

function showMovie(movie) {
  document.title = `CinéVillage - ${movie.Title}`;
  document.querySelector('#poster').append(createPoster(movie));

  setText('#title', movie.Title);
  setText('#plot', movie.Plot);
  setText('#genre', translateGenres(movie.Genre));
  setText('#released', formatDate(movie.Released));
  setText('#dvd', formatDate(movie.DVD));
  setText('#director', movie.Director);
  setText('#actors', movie.Actors);
  setText('#runtime', movie.Runtime);
  setText('#awards', movie.Awards);
  showRatings(movie.Ratings);

  article.hidden = false;
}

function setBackLink() {
  if (document.referrer.startsWith(window.location.origin)) {
    document.querySelector('#back').href = document.referrer;
  }
}

function showError(message) {
  const title = document.createElement('h1');
  title.textContent = message;
  status.replaceChildren(title);
}

async function loadMovie() {
  status.textContent = 'Chargement...';

  try {
    const movie = await getMovie(id, 'full');

    if (movie.Response === 'False') {
      showError('Film introuvable');
      return;
    }

    showMovie(movie);
    status.textContent = '';
  } catch {
    showError('Impossible de charger le film');
  }
}

setBackLink();

loadMovie();