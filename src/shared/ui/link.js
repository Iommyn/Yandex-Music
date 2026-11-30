import { toHref } from '../lib/navigation.js';

export const createLink = ({ to, text, className = 'link', active = false }) => {
  const link = document.createElement('a');
  link.href = toHref(to);
  link.classList.add(className);
  if (active) link.classList.add(`${className}--active`);
  link.dataset.link = to;
  link.textContent = text;
  return link;
};

export const createExternalLink = ({ href, content, className = 'link' }) => {
  const link = document.createElement('a');
  link.href = href;
  link.classList.add(className);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.append(content);
  return link;
};
