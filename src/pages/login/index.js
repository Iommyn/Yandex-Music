import { navigate } from '../../shared/lib/navigation.js';
import { createLink } from '../../shared/ui/index.js';
import { ROUTES } from '../../shared/config/routes.js';
import { createLoginForm } from '../../features/auth/index.js';
import { createHeader } from '../../widgets/header/index.js';
import { createPromo } from '../../widgets/promo/index.js';
import { createAuthCard } from '../../widgets/auth-card/index.js';

export const createLoginPage = () => {
  const layout = document.createElement('div');
  layout.classList.add('layout');

  const main = document.createElement('main');
  main.classList.add('split');
  main.append(
    createPromo(),
    createAuthCard({
      title: 'Вход',
      lead: 'Рады видеть снова',
      form: createLoginForm({ onSuccess: (user) => navigate(user.tastes.length ? ROUTES.home : ROUTES.taste) }),
      footerText: 'Нет аккаунта',
      footerLink: createLink({ to: ROUTES.register, text: 'Зарегистрироваться →' }),
    }),
  );

  layout.append(createHeader({ active: 'login' }), main);
  return layout;
};
