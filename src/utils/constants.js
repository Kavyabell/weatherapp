export const UNITS = {
  m: { temp: '°C', speed: 'km/h', precip: 'mm', pressure: 'mb', visibility: 'km' },
  f: { temp: '°F', speed: 'mph', precip: 'in', pressure: 'mb', visibility: 'mi' },
  s: { temp: 'K', speed: 'km/h', precip: 'mm', pressure: 'mb', visibility: 'km' },
};

export const NAV_ITEMS = [
  { path: '/', label: 'Current', icon: 'Sun' },
  { path: '/forecast', label: 'Forecast', icon: 'Calendar' },
  { path: '/historical', label: 'Historical', icon: 'History' },
  { path: '/marine', label: 'Marine', icon: 'Waves' },
];
