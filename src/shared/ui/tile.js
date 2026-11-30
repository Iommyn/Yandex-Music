import { createIcon } from './icon.js';

const createText = (tag, className, text) => {
  const element = document.createElement(tag);
  element.classList.add(className);
  element.textContent = text;
  return element;
};

export const createTile = ({ icon, title, text = '', tone = 'surface', badge = '', size = 'm', tag = 'div' }) => {
  const tile = document.createElement(tag);
  tile.classList.add('tile', `tile--${tone}`, `tile--${size}`);

  const top = document.createElement('div');
  top.classList.add('tile__top');
  if (icon) top.append(createIcon(icon));
  if (badge) top.append(createText('span', 'tile__badge', badge));

  const bottom = document.createElement('div');
  bottom.classList.add('tile__bottom');
  bottom.append(createText('p', 'tile__title', title));
  if (text) bottom.append(createText('p', 'tile__text', text));

  tile.append(top, bottom);
  return tile;
};

export const createChip = (text) => createText('span', 'chip', text);
