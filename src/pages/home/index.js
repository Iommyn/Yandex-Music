import { createChip, createExternalLink, createLink, createTile } from '../../shared/ui/index.js';
import { HEXLET_LOGIN_URL, ROUTES } from '../../shared/config/routes.js';
import { findTaste, TRACKS_PER_TASTE } from '../../entities/taste/index.js';
import { createHeader } from '../../widgets/header/index.js';

const tracksLabel = (count) => {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return `${count} треков`;
  if (last === 1) return `${count} трек`;
  if (last >= 2 && last <= 4) return `${count} трека`;
  return `${count} треков`;
};

export const createHomePage = ({ user }) => {
  const tastes = user.tastes.map(findTaste).filter(Boolean);

  const layout = document.createElement('div');
  layout.classList.add('layout');

  const main = document.createElement('main');
  main.classList.add('page');

  const title = document.createElement('h1');
  title.classList.add('title');
  title.textContent = `Привет, ${user.name}`;

  const overline = document.createElement('p');
  overline.classList.add('overline');
  overline.textContent = 'Ваш вкус';

  const chips = document.createElement('div');
  chips.classList.add('chips');
  tastes.forEach((taste) => chips.append(createChip(taste.title)));
  chips.append(createLink({ to: ROUTES.taste, text: 'Изменить' }));

  const tiles = document.createElement('div');
  tiles.classList.add('home__tiles');
  tiles.append(
    createTile({
      icon: 'play',
      title: 'Плеер',
      text: `${tracksLabel(tastes.length * TRACKS_PER_TASTE)} под ваш вкус`,
      badge: 'Скоро',
      size: 'wide',
    }),
    createTile({ icon: 'chart', title: 'Статистика', text: 'Что вы слушали за неделю', badge: 'Скоро', size: 'wide' }),
    createExternalLink({
      href: HEXLET_LOGIN_URL,
      className: 'tile-link',
      content: createTile({
        icon: 'grid',
        title: 'Вход в экосистему Хекслета',
        text: 'Курсы, проекты и сообщество',
        tone: 'primary',
        size: 'wide',
      }),
    }),
  );

  main.append(title, overline, chips, tiles);
  layout.append(createHeader({ user, active: 'home' }), main);
  return layout;
};
