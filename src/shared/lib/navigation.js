export const NAVIGATE_EVENT = 'app:navigate';

export const navigate = (path, { replace = false } = {}) => {
  if (replace) {
    window.history.replaceState(null, '', path);
  } else {
    window.history.pushState(null, '', path);
  }
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
};
