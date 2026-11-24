const GENRES = {
  Adventure: 'Aventure',
  Biography: 'Biographie',
  Comedy: 'Comédie',
  Crime: 'Policier',
  Documentary: 'Documentaire',
  Drama: 'Drame',
  Family: 'Famille',
  Fantasy: 'Fantastique',
  'Film-Noir': 'Film noir',
  History: 'Histoire',
  Horror: 'Horreur',
  Music: 'Musique',
  Musical: 'Comédie musicale',
  Mystery: 'Mystère',
  'Sci-Fi': 'Science-fiction',
  Short: 'Court métrage',
  War: 'Guerre',
};

export function translateGenres(genres) {
  return genres
    .split(', ')
    .map((genre) => GENRES[genre] ?? genre)
    .join(', ');
}