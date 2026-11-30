import { createTile } from '../../shared/ui/index.js';
import { TASTES, TRACKS_PER_TASTE } from '../../entities/taste/index.js';

export const createPromo = () => {
  const section = document.createElement('section');
  section.classList.add('promo');

  const title = document.createElement('h1');
  title.classList.add('title');
  title.append('Музыка', document.createElement('br'), 'для технарей');

  const lead = document.createElement('p');
  lead.classList.add('lead');
  lead.textContent = '15 треков под фокус, статистика прослушиваний и вход в экосистему Хекслета';

  const tiles = document.createElement('div');
  tiles.classList.add('promo__tiles');
  tiles.append(
    createTile({ icon: 'note', title: `${TASTES.length * TRACKS_PER_TASTE} треков`, size: 's' }),
    createTile({ icon: 'layers', title: `${TASTES.length} вкусов`, size: 's' }),
    createTile({ icon: 'chart', title: 'Статистика →', tone: 'primary', size: 's' }),
  );

  section.append(title, lead, tiles);
  return section;
};
