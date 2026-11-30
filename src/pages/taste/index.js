import { navigate } from '../../shared/lib/navigation.js';
import { ROUTES } from '../../shared/config/routes.js';
import { TRACKS_PER_TASTE } from '../../entities/taste/index.js';
import { createTastePicker } from '../../features/select-taste/index.js';
import { createHeader } from '../../widgets/header/index.js';

export const createTastePage = ({ user }) => {
  const layout = document.createElement('div');
  layout.classList.add('layout');

  const main = document.createElement('main');
  main.classList.add('page');

  const title = document.createElement('h1');
  title.classList.add('title');
  title.append('Что звучит у вас', document.createElement('br'), 'за работой');

  const lead = document.createElement('p');
  lead.classList.add('lead');
  lead.textContent = `Выберите до трёх вкусов, по каждому подберём ${TRACKS_PER_TASTE} трека`;

  main.append(title, lead, createTastePicker({ user, onSaved: () => navigate(ROUTES.home) }));
  layout.append(createHeader({ user }), main);
  return layout;
};
