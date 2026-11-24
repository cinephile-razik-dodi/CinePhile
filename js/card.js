const NO_POSTER = 'images/no-poster.svg';

export function createPoster(movie) {
  const poster = document.createElement('img');
  poster.src = movie.Poster === 'N/A' ? NO_POSTER : movie.Poster;
  poster.alt = `Affiche de ${movie.Title}`;
  poster.addEventListener('error', () => (poster.src = NO_POSTER), { once: true });
  return poster;
}

export function createCard(movie) {
  const card = document.createElement('li');
  card.className = 'card';
  const name = `${movie.Title} (${movie.Year})`;

  const title = document.createElement('h2');
  title.lang = 'en';
  title.textContent = name;
  card.append(createPoster(movie), title);

  if (movie.Plot && movie.Plot !== 'N/A') {
    const plot = document.createElement('p');
    plot.lang = 'en';
    plot.textContent = movie.Plot;
    card.append(plot);
  }

  const link = document.createElement('a');
  link.href = `movie.html?id=${movie.imdbID}`;
  link.textContent = 'En savoir plus';
  link.setAttribute('aria-label', `En savoir plus sur ${name}`);
  card.append(link);

  return card;
}