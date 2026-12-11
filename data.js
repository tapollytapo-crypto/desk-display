var FUEL_HISTORY = [
  { date: 'Dec 15, 2026', tag: 'Est.',    type: 'est',  u: '68.95', p: '70.87', d: '80.24' },
  { date: 'Dec 8, 2026',  tag: 'Current', type: 'curr', u: '68.76', p: '70.68', d: '83.84' },
  { date: 'Dec 1, 2026',  tag: '',        type: 'past', u: '65.86', p: '67.78', d: '82.54' },
  { date: 'Nov 24, 2026', tag: '',        type: 'past', u: '66.06', p: '67.98', d: '82.74' },
  { date: 'Nov 17, 2026', tag: '',        type: 'past', u: '64.86', p: '66.78', d: '81.24' },
  { date: 'Nov 10, 2026', tag: '',        type: 'past', u: '64.36', p: '66.28', d: '80.04' }
];

var EXPRESS_ALERTS = [
  { tag: 'NLEX', col: '#ff7b72', msg: 'Heavy volume near Balintawak, Bocaue & Sta. Ines exit during peak hours.' },
  { tag: 'SCTEX', col: '#ffa500', msg: 'Watch for intermittent shoulder maintenance & speed checks along Clark–Tarlac stretch.' },
  { tag: 'Easytrip', col: '#4db8ff', msg: 'Ensure sufficient RFID balance before entering Tarlac / Luisita & Tipo toll plazas.' }
];

var MRT_ALERTS = [
  { tag: 'Schedule', col: '#7ee787', msg: 'First train departs North Ave at 4:30 AM & Taft Ave at 5:05 AM; last train at 10:30 PM.' },
  { tag: 'Rush Hour', col: '#ff7b72', msg: 'Heavy platform queues expected 7:00–9:30 AM & 5:00–8:00 PM at North Ave, Cubao, Ayala & Taft.' },
  { tag: 'Fare / Pay', col: '#ffd700', msg: 'Beep card, GCash QR, and contactless bank cards accepted at all 13 MRT-3 station turnstiles.' }
];

var PLACE = 'Tarlac City';
var NIGHT_S = 20;
var NIGHT_E = 6;
var BLK_S = 1;
var BLK_E = 5;

