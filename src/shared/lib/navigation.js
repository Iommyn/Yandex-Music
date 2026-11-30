export const NAVIGATE_EVENT = 'app:navigate';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const toHref = (path) => `${BASE}${path}`;

export const currentPath = () => {
  const { pathname } = window.location;
  const path = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return path || '/';
};

export const navigate = (path, { replace = false } = {}) => {
  if (replace) {
    window.history.replaceState(null, '', toHref(path));
  } else {
    window.history.pushState(null, '', toHref(path));
  }
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
};
