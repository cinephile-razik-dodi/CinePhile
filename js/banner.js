import { getMovie } from './api.js';
import { createPoster } from './card.js';
import { trendingIds } from './trending.js';

export const BANNER_SIZE = 5;
const SWIPE_DISTANCE = 50;

const banner = document.querySelector('#banner');
const backdrop = document.querySelector('#banner-backdrop');
const slide = document.querySelector('#banner-slide');
const dots = document.querySelector('#banner-dots');

let movies = [];
let current = 0;
let startX = null;
let swiped = false;

function showSlide() {
  const movie = movies[current];

  const background = createPoster(movie);
  background.alt = '';
  backdrop.replaceChildren(background);

  const title = document.createElement('h2');
  title.lang = 'en';
  title.textContent = movie.Title;

  const plot = document.createElement('p');
  plot.lang = 'en';
  plot.textContent = movie.Plot;

  const link = document.createElement('a');
  link.href = `movie.html?id=${movie.imdbID}`;
  link.textContent = 'En savoir plus';
  link.setAttribute('aria-label', `En savoir plus sur ${movie.Title}`);

  const text = document.createElement('div');
  text.className = 'banner-text';
  text.append(title, plot, link);

  slide.replaceChildren(createPoster(movie), text);

  [...dots.children].forEach((dot, index) => {
    dot.setAttribute('aria-current', index === current ? 'true' : 'false');
  });
}

function goTo(index) {
  current = index;
  showSlide();
}

function move(step) {
  goTo((current + step + movies.length) % movies.length);
}

function createDots() {
  movies.forEach((movie, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'banner-dot';
    dot.setAttribute('aria-label', `Film ${index + 1} : ${movie.Title}`);
    dot.addEventListener('click', () => goTo(index));
    dots.append(dot);
  });
}

function startSwipe(event) {
  startX = event.clientX;
  swiped = false;
}

function endSwipe(event) {
  if (startX === null) return;

  const distance = event.clientX - startX;
  startX = null;

  if (Math.abs(distance) < SWIPE_DISTANCE) return;

  swiped = true;
  move(distance < 0 ? 1 : -1);
}

function blockClickAfterSwipe(event) {
  if (swiped) {
    event.preventDefault();
    event.stopPropagation();
    swiped = false;
  }
}


export async function initBanner() {
  try {
    const ids = trendingIds.slice(0, BANNER_SIZE);
    movies = await Promise.all(ids.map((id) => getMovie(id)));

    createDots();
    showSlide();
    banner.hidden = false;

    banner.addEventListener('pointerdown', startSwipe);
    banner.addEventListener('pointerup', endSwipe);
    banner.addEventListener('click', blockClickAfterSwipe, true);
    banner.addEventListener('dragstart', (event) => event.preventDefault());
  } catch {
    banner.hidden = true;
  }
}
