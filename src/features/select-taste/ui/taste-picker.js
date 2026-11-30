import { createButton, createIcon, createTile } from '../../../shared/ui/index.js';
import { MAX_TASTES, TASTES, tastesSchema } from '../../../entities/taste/index.js';
import { usersStore } from '../../../entities/user/index.js';

export const saveTastes = (email, tastes) => {
  const parsed = tastesSchema.safeParse(tastes);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };
  usersStore.getState().setTastes(email, parsed.data);
  return { ok: true };
};

export const createTastePicker = ({ user, onSaved }) => {
  let selected = [...user.tastes];

  const root = document.createElement('div');
  root.classList.add('taste-picker');

  const grid = document.createElement('div');
  grid.classList.add('taste-picker__grid');

  const actions = document.createElement('div');
  actions.classList.add('taste-picker__actions');

  const counter = document.createElement('p');
  counter.classList.add('taste-picker__counter');
  counter.setAttribute('aria-live', 'polite');

  const submit = createButton({ text: 'Продолжить →' });

  const tiles = TASTES.map((taste) => {
    const tile = createTile({ tag: 'button', icon: taste.icon, title: taste.title, text: taste.mood, size: 'l' });
    tile.type = 'button';
    tile.setAttribute('aria-pressed', 'false');
    tile.append(createIcon('check', 'tile__check'));
    grid.append(tile);
    return { id: taste.id, tile };
  });

  const render = () => {
    tiles.forEach(({ id, tile }) => {
      const isSelected = selected.includes(id);
      tile.classList.toggle('tile--selected', isSelected);
      tile.setAttribute('aria-pressed', String(isSelected));
      tile.disabled = !isSelected && selected.length >= MAX_TASTES;
    });
    counter.textContent = `Выбрано ${selected.length} из ${MAX_TASTES}`;
    submit.disabled = selected.length === 0;
  };

  tiles.forEach(({ id, tile }) => {
    tile.addEventListener('click', () => {
      selected = selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id];
      render();
    });
  });

  submit.addEventListener('click', () => {
    const result = saveTastes(user.email, selected);
    if (result.ok) {
      onSaved(selected);
      return;
    }
    counter.textContent = result.error;
  });

  actions.append(submit, counter);
  root.append(grid, actions);
  render();
  return root;
};
