import { navigate } from '../../shared/lib/navigation.js';
import { createLink } from '../../shared/ui/index.js';
import { ROUTES } from '../../shared/config/routes.js';
import { createRegisterForm } from '../../features/auth/index.js';
import { createHeader } from '../../widgets/header/index.js';
import { createPromo } from '../../widgets/promo/index.js';
import { createAuthCard } from '../../widgets/auth-card/index.js';

export const createRegisterPage = () => {
  const layout = document.createElement('div');
  layout.classList.add('layout');

  const main = document.createElement('main');
  main.classList.add('split');
  main.append(
    createPromo(),
    createAuthCard({
      title: 'Регистрация',
      lead: 'Сохраним ваш вкус и статистику',
      form: createRegisterForm({ onSuccess: () => navigate(ROUTES.taste) }),
      footerText: 'Уже есть аккаунт',
      footerLink: createLink({ to: ROUTES.login, text: 'Войти →' }),
    }),
  );

  layout.append(createHeader({ active: 'register' }), main);
  return layout;
};
