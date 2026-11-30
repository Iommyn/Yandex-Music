import { ROUTES } from '../shared/config/routes.js';
import { navigate, NAVIGATE_EVENT } from '../shared/lib/navigation.js';
import { getCurrentUser } from '../features/auth/index.js';
import { createLoginPage } from '../pages/login/index.js';
import { createRegisterPage } from '../pages/register/index.js';
import { createTastePage } from '../pages/taste/index.js';
import { createHomePage } from '../pages/home/index.js';

const guestOnly = (user) => (user ? (user.tastes.length ? ROUTES.home : ROUTES.taste) : null);
const signedIn = (user) => (user ? null : ROUTES.login);
const withTaste = (user) => signedIn(user) ?? (user.tastes.length ? null : ROUTES.taste);

const routes = {
  [ROUTES.login]: { createPage: createLoginPage, guard: guestOnly, title: 'Вход' },
  [ROUTES.register]: { createPage: createRegisterPage, guard: guestOnly, title: 'Регистрация' },
  [ROUTES.taste]: { createPage: createTastePage, guard: signedIn, title: 'Выбор вкуса' },
  [ROUTES.home]: { createPage: createHomePage, guard: withTaste, title: 'Главная' },
};

export const createRouter = (root) => {
  const render = () => {
    const route = routes[window.location.pathname];
    if (!route) {
      navigate(ROUTES.home, { replace: true });
      return;
    }

    const user = getCurrentUser();
    const redirect = route.guard(user);
    if (redirect && redirect !== window.location.pathname) {
      navigate(redirect, { replace: true });
      return;
    }

    document.title = `${route.title} — Музыка для технарей`;
    root.replaceChildren(route.createPage({ user }));
    window.scrollTo(0, 0);
  };

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-link]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    if (link.getAttribute('href') !== window.location.pathname) navigate(link.getAttribute('href'));
  });
  window.addEventListener('popstate', render);
  window.addEventListener(NAVIGATE_EVENT, render);

  return { start: render };
};
