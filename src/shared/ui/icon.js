const SVG_NS = 'http://www.w3.org/2000/svg';

const PATHS = {
  note: '<path d="M8 18V5l12-2v13"/><circle cx="5" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5-10-5Z"/><path d="M2 13l10 5 10-5"/>',
  chart: '<path d="M4 20V11M10 20V4M16 20v-6M2 20h20"/>',
  play: '<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4V8Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  coffee: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3v3M12 3v3"/>',
  sunset: '<path d="M5 15a7 7 0 0 1 14 0"/><path d="M2 15h20M4 19h16M7 23h10"/><path d="M12 2v3M4.2 5.2l2 2M19.8 5.2l-2 2"/>',
  wave: '<path d="M2 12c2.5-4 5-4 7.5 0s5 4 7.5 0 3.5-3 5-2"/><path d="M2 17c2.5-4 5-4 7.5 0s5 4 7.5 0 3.5-3 5-2" opacity="0.5"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  check: '<path d="M6 12l4 4 8-8"/>',
};

const SVG_ATTRIBUTES = {
  viewBox: '0 0 24 24',
  width: '24',
  height: '24',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '1.6',
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
};

export const createIcon = (name, className = 'icon') => {
  const wrapper = document.createElement('span');
  wrapper.classList.add(className);
  wrapper.setAttribute('aria-hidden', 'true');

  const svg = document.createElementNS(SVG_NS, 'svg');
  Object.entries(SVG_ATTRIBUTES).forEach(([attribute, value]) => svg.setAttribute(attribute, value));
  svg.innerHTML = PATHS[name] ?? '';

  wrapper.append(svg);
  return wrapper;
};
