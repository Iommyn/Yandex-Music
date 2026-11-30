import { navigate, toHref } from '../../shared/lib/navigation.js';
import { createExternalLink, createLink } from '../../shared/ui/index.js';
import { HEXLET_URL, ROUTES } from '../../shared/config/routes.js';
import { logout } from '../../features/auth/index.js';

const createBrand = () => {
  const brand = document.createElement('a');
  brand.href = toHref(ROUTES.home);
  brand.dataset.link = ROUTES.home;
  brand.classList.add('brand');

  const title = document.createElement('span');
  title.classList.add('brand__title');
  title.textContent = 'Музыка для технарей';

  const author = document.createElement('span');
  author.classList.add('brand__author');
  author.textContent = 'Проект Задорожних';

  brand.append(title, author);
  return brand;
};

const createNav = () => {
  const nav = document.createElement('nav');
  nav.classList.add('nav');
  return nav;
};

const createSoonItem = (text) => {
  const item = document.createElement('span');
  item.classList.add('nav__item', 'nav__item--soon');
  item.title = 'Скоро';
  item.textContent = text;
  return item;
};

const createGuestNav = (active) => {
  const nav = createNav();
  nav.append(
    createLink({ to: ROUTES.register, text: 'Регистрация', className: 'nav__item', active: active === 'register' }),
    createLink({ to: ROUTES.login, text: 'Вход', className: 'nav__item', active: active === 'login' }),
  );
  return nav;
};

const createUserNav = (active) => {
  const nav = createNav();
  nav.append(
    createLink({ to: ROUTES.home, text: 'Главная', className: 'nav__item', active: active === 'home' }),
    createSoonItem('Плеер'),
    createSoonItem('Статистика'),
    createExternalLink({ href: HEXLET_URL, content: 'Экосистема', className: 'nav__item' }),
  );
  return nav;
};

const createUserBar = (user) => {
  const bar = document.createElement('div');
  bar.classList.add('user');

  const avatar = document.createElement('span');
  avatar.classList.add('user__avatar');
  avatar.setAttribute('aria-hidden', 'true');
  avatar.textContent = user.name.slice(0, 1).toUpperCase();

  const name = document.createElement('span');
  name.classList.add('user__name');
  name.textContent = user.name;

  const logoutButton = document.createElement('button');
  logoutButton.type = 'button';
  logoutButton.classList.add('user__logout');
  logoutButton.textContent = 'Выйти';
  logoutButton.addEventListener('click', () => {
    logout();
    navigate(ROUTES.login);
  });

  bar.append(avatar, name, logoutButton);
  return bar;
};

export const createHeader = ({ user = null, active = '' } = {}) => {
  const header = document.createElement('header');
  header.classList.add('header');

  const left = document.createElement('div');
  left.classList.add('header__left');
  left.append(createBrand());
  if (user) left.append(createUserNav(active));

  header.append(left, user ? createUserBar(user) : createGuestNav(active));
  return header;
};
