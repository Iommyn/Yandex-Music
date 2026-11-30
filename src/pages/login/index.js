import { navigate } from '../../shared/lib/navigation.js';
import { createExternalLink, createLink } from '../../shared/ui/index.js';
import { HEXLET_LOGIN_URL, ROUTES } from '../../shared/config/routes.js';
import { createLoginForm } from '../../features/auth/index.js';
import { createHeader } from '../../widgets/header/index.js';
import { createPromo } from '../../widgets/promo/index.js';
import { createAuthCard } from '../../widgets/auth-card/index.js';

const createHexletLogin = () => {
  const link = createExternalLink({ href: HEXLET_LOGIN_URL, content: 'Вход в экосистему Хекслета', className: 'button' });
  link.classList.add('button--secondary', 'button--block');
  return link;
};

export const createLoginPage = () => {
  const layout = document.createElement('div');
  layout.classList.add('layout');

  const main = document.createElement('main');
  main.classList.add('split');
  main.append(
    createPromo(),
    createAuthCard({
      title: 'Вход в приложение музыки Хекслета',
      lead: 'Рады видеть снова',
      form: createLoginForm({ onSuccess: (user) => navigate(user.tastes.length ? ROUTES.home : ROUTES.taste) }),
      actions: [createHexletLogin()],
      footerText: 'Нет аккаунта',
      footerLink: createLink({ to: ROUTES.register, text: 'Зарегистрироваться' }),
    }),
  );

  layout.append(createHeader({ active: 'login' }), main);
  return layout;
};
