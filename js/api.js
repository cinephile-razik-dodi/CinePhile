import { API_KEY } from './config.js';

const API_URL = 'https://www.omdbapi.com/';

async function fetchOmdb(params) {
  const query = new URLSearchParams({ apikey: API_KEY, ...params });
  const response = await fetch(`${API_URL}?${query}`);

  if (!response.ok) {
    throw new Error(`Erreur OMDb : ${response.status}`);
  }

  return response.json();
}

export function searchMovies(title, page = 1) {
  return fetchOmdb({ s: title, type: 'movie', page });
}

export function getMovie(id, plot = 'short') {
  return fetchOmdb({ i: id, plot });
}