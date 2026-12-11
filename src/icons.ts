import { svg, type SVGTemplateResult } from 'lit';

// Icone a tratto disegnate a mano (24×24), colorate con currentColor.
export const PATHS = {
  home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z',
  plug: 'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  sliders: 'M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4M16 4v4M8 10v4M14 16v4',
  light: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
  tv: 'M3 5h18v12H3zM8 21h8M12 17v4',
  wash: 'M4 3h16v18H4zM4 8h16M12 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  door: 'M6 21V3h12v18M3 21h18M14.5 12h.01',
  window: 'M4 3h16v18H4zM12 3v18M4 12h16',
  cam: 'M3 7h12v10H3zM15 10l6-3v10l-6-3',
  garage: 'M3 21V9l9-6 9 6v12M7 21v-8h10v8M7 17h10',
  thermo: 'M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  drop: 'M12 3c3.5 4.2 6 7.6 6 10.5a6 6 0 0 1-12 0C6 10.6 8.5 7.2 12 3z',
  fan: 'M12 12a3 3 0 1 0 0-.01M12 9c0-4 1-6 3-6s3 3 0 6M15 12c4 0 6 1 6 3s-3 3-6 0M12 15c0 4-1 6-3 6s-3-3 0-6M9 12c-4 0-6-1-6-3s3-3 6 0',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  sensor: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 12l4-3',
  play: 'M7 4l13 8-13 8z',
  sun: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M6 6 4.6 4.6M19.4 19.4 18 18M6 18l-1.4 1.4M19.4 4.6 18 6M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
  cloud: 'M7 18h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 18z',
  partly: 'M8 3v1.5M3.5 8H2M4.3 4.3l1 1M11.7 4.3l-1 1M5.2 10.4A3.5 3.5 0 1 1 11 7M9 20h9a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 9 20z',
  rain: 'M7 15h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3',
  storm: 'M7 15h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15zM12 16l-2 4h4l-2 3',
  snow: 'M7 15h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15zM9 19h.01M12 21h.01M15 19h.01',
  fog: 'M4 10h16M6 14h12M8 18h8',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  minus: 'M5 12h14',
  plus: 'M12 5v14M5 12h14',
  check: 'M5 12l5 5L20 7',
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  stop: 'M7 7h10v10H7z',
  tablet: 'M4 4h16v16H4zM11 17h2',
  ereader: 'M6 3h12v18H6zM9 7h6M9 10h6M9 13h4',
  refresh: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
} as const;

export type IconName = keyof typeof PATHS;

export function icon(name: IconName, size = 22): SVGTemplateResult {
  return svg`<svg aria-hidden="true" width=${size} height=${size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${PATHS[name]}></path></svg>`;
}

const WEATHER: Record<string, IconName> = {
  'clear-night': 'moon',
  sunny: 'sun',
  partlycloudy: 'partly',
  cloudy: 'cloud',
  fog: 'fog',
  rainy: 'rain',
  pouring: 'rain',
  lightning: 'storm',
  'lightning-rainy': 'storm',
  snowy: 'snow',
  'snowy-rainy': 'snow',
  hail: 'snow',
  windy: 'fog',
  'windy-variant': 'fog',
  exceptional: 'cloud',
};

export function weatherIcon(condition?: string): IconName {
  return (condition && WEATHER[condition]) || 'cloud';
}
