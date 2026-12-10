var FUEL_HISTORY = [
  { date: 'Dec 15, 2026', tag: 'Est.',    type: 'est',  u: '68.95', p: '70.87', d: '80.24' },
  { date: 'Dec 8, 2026',  tag: 'Current', type: 'curr', u: '68.76', p: '70.68', d: '83.84' },
  { date: 'Dec 1, 2026',  tag: '',        type: 'past', u: '65.86', p: '67.78', d: '82.54' },
  { date: 'Nov 24, 2026', tag: '',        type: 'past', u: '66.06', p: '67.98', d: '82.74' },
  { date: 'Nov 17, 2026', tag: '',        type: 'past', u: '64.86', p: '66.78', d: '81.24' },
  { date: 'Nov 10, 2026', tag: '',        type: 'past', u: '64.36', p: '66.28', d: '80.04' }
];
var PLACE_NAME = 'Tarlac City', NIGHT_START = 20, NIGHT_END = 6, BLACKOUT_START = 1, BLACKOUT_END = 17;
var manualMode = null, shiftStep = 0, returnTimer = null;

function htm(s) { return s.replace(/\[/g, String.fromCharCode(60)).replace(/\]/g, String.fromCharCode(62)); }

function showPage(name) {
  clearTimeout(returnTimer);
  if (name === 'fuel') {
    document.getElementById('page-main').className = 'page hidden';
    document.getElementById('page-fuel').className = 'page';
    returnTimer = setTimeout(function() { showPage('main'); }, 120000);
  } else {
    document.getElementById('page-fuel').className = 'page hidden';
    document.getElementById('page-main').className = 'page';
  }
}

document.getElementById('btn-to-fuel').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('fuel'); };
document.getElementById('btn-to-main').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('main'); };

function shiftPixels() {
  var o = [[0,0],[4,2],[6,-2],[2,-4],[-4,-2],[-6,2],[-2,4]];
  shiftStep = (shiftStep + 1) % o.length;
  var p = 'translate(' + o[shiftStep][0] + 'px,' + o[shiftStep][1] + 'px)';
  document.body.style.webkitTransform = p; document.body.style.transform = p;
}

function applyDisplayState() {
  var hr = new Date().getHours();
  var isB = (BLACKOUT_START < BLACKOUT_END) ? (hr >= BLACKOUT_START && hr < BLACKOUT_END) : (hr >= BLACKOUT_START || hr < BLACKOUT_END);
  var isN = (hr >= NIGHT_START || hr < NIGHT_END);
  var st = manualMode !== null ? manualMode : (isB ? 'blackout' : (isN ? 'night' : 'day'));
  document.body.className = (st === 'night') ? 'night-mode' : '';
  document.body.style.opacity = (st === 'blackout') ? '0' : '';
}

document.body.onclick = function() { if (document.body.style.opacity === '0') { manualMode = 'night'; applyDisplayState(); } };
document.getElementById('time').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); manualMode = (document.body.className !== 'night-mode') ? 'night' : 'day'; applyDisplayState(); };

function renderTraffic() {
  var hr = new Date().getHours(), rush = (hr >= 7 && hr <= 9) || (hr >= 16 && hr <= 19);
  var url = 'https://www.google' + '.com' + '/maps/@15.4841,120.5701,16z/data=!5m1!1e1';
  document.getElementById('traffic-bar').innerHTML = htm('[div class="trf-left"][span class="trf-dot" style="background:' + (rush ? '#ff7b72' : '#ffa500') + '"][/span][span class="trf-title"]Agana Bridge:[/span][span class="trf-note"]' + (rush ? 'Heavy rush-hour buildup' : 'Moderate flow') + '[/span][/div][a class="trf-btn" href="' + url + '" target="_blank"]Live Map[/a]');
}

function pumpSvg(c) { return '[svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"][path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/][path d="M1 22h16"/][path d="M15 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3"/][rect x="6" y="7" width="6" height="4"/][/svg]'; }

function fmtFuelCell(vStr, pStr) {
  var v = parseFloat(vStr), p = pStr ? parseFloat(pStr) : v, diff = v - p;
  var col = diff > 0.001 ? '#ff7b72' : (diff < -0.001 ? '#7ee787' : '#ffffff');
  var chg = (pStr && Math.abs(diff) > 0.001) ? '[span class="ft-chg" style="color:' + col + ';"](' + (diff > 0 ? '+' : '') + diff.toFixed(2) + ')[/span]' : '';
  return '[div class="ft-col" style="color:' + col + ';"]&#8369;' + vStr + chg + '[/div]';
}

function renderFuel() {
  var h = '[div class="ft-row ft-head"][div class="ft-date"]Date[/div][div class="ft-col"]' + pumpSvg('#7ee787') + 'Unleaded[/div][div class="ft-col"]' + pumpSvg('#ff7b72') + 'Premium[/div][div class="ft-col"]' + pumpSvg('#ffa500') + 'Diesel[/div][/div]';
  for (var i = 0; i < FUEL_HISTORY.length; i++) {
    var r = FUEL_HISTORY[i], prev = (i + 1 < FUEL_HISTORY.length) ? FUEL_HISTORY[i + 1] : null;
    var cls = 'ft-row' + (r.type === 'curr' ? ' ft-curr' : (r.type === 'est' ? ' ft-est' : ''));
    var bdg = r.tag ? '[span class="ft-badge' + (r.type === 'curr' ? ' ft-badge-curr' : '') + '"]' + r.tag + '[/span]' : '';
    h += '[div class="' + cls + '"][div class="ft-date"]' + r.date + bdg + '[/div]' + fmtFuelCell(r.u, prev ? prev.u : null) + fmtFuelCell(r.p, prev ? prev.p : null) + fmtFuelCell(r.d, prev ? prev.d : null) + '[/div]';
  }
  document.getElementById('fuel-table').innerHTML = htm(h);
}

function updateClock() {
  var d = new Date(), h = d.getHours(), m = d.getMinutes(), s = d.getSeconds(), ap = h >= 12 ? 'PM' : 'AM';
  document.getElementById('time').innerHTML = ((h % 12) || 12) + ':' + (m < 10 ? '0' + m : m) + ' ' + ap;
  var days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], mos = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('date').innerHTML = days[d.getDay()] + ', ' + mos[d.getMonth()] + ' ' + d.getDate();
  if (m === 0 && s === 0) { manualMode = null; applyDisplayState(); }
}

function fmtTime(s, sh) {
  var p = s.split('T')[1].split(':'), h = parseInt(p[0], 10), ap = h >= 12 ? 'PM' : 'AM';
  return sh ? (((h % 12) || 12) + ' ' + ap) : (((h % 12) || 12) + ':' + p[1] + ' ' + ap);
}

function icon(c, day) {
  var o = 'viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  if (c <= 1) return day ? '[svg class="anim-sun" ' + o + ' stroke="#FFD700"][circle cx="12" cy="12" r="5"/][path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/][/svg]' : '[svg class="anim-float" ' + o + ' stroke="#F4F6F0"][path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/][/svg]';
  if (c <= 48) return '[svg class="anim-float" ' + o + ' stroke="#B0C4DE"][path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/][/svg]';
  if (c <= 82) return '[svg class="anim-float" ' + o + ' stroke="#4DB8FF"][path d="M16 13v8M8 13v8M12 15v8M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/][/svg]';
  return '[svg class="anim-pulse" ' + o + ' stroke="#FFA500"][path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/][polyline points="13 11 9 17 15 17 11 23"/][/svg]';
}

function updateWeather() {
  var x = new XMLHttpRequest();
  x.open('GET', 'https://api.open-meteo' + '.com' + '/v1/forecast?latitude=15.48&longitude=120.59&current=temperature_2m,weather_code,is_day&hourly=temperature_2m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=6', true);
  x.onreadystatechange = function() {
    if (x.readyState === 4 && x.status === 200) {
      var d = JSON.parse(x.responseText), o = 'viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
      document.getElementById('weather').innerHTML = htm(icon(d.current.weather_code, d.current.is_day) + '[span]' + Math.round(d.current.temperature_2m) + '&deg;C[/span][span class="green-div"]/[/span][span class="place-txt"]' + PLACE_NAME + '[/span]');
      document.getElementById('sun-box').innerHTML = htm('[div class="stat-line"][svg ' + o + ' stroke="#FFA500"][path d="M17 18a5 5 0 0 0-10 0M12 2v7M4.22 10.22l1.42 1.42M1 18h2M21 18h2M18.36 11.64l1.42-1.42M23 22H1"/][polyline points="8 6 12 2 16 6"/][/svg][span]' + fmtTime(d.daily.sunrise[0]) + '[/span][/div][div class="stat-line"][svg ' + o + ' stroke="#FF6B6B"][path d="M17 18a5 5 0 0 0-10 0M12 9V2M4.22 10.22l1.42 1.42M1 18h2M21 18h2M18.36 11.64l1.42-1.42M23 22H1"/][polyline points="16 5 12 9 8 5"/][/svg][span]' + fmtTime(d.daily.sunset[0]) + '[/span][/div]');
      var maxI = 0, minI = 0, ht = d.hourly.temperature_2m;
      for (var j = 1; j < 24; j++) { if (ht[j] > ht[maxI]) maxI = j; if (ht[j] < ht[minI]) minI = j; }
      document.getElementById('hi-lo').innerHTML = htm('[div class="stat-line"]High [span class="hi-val"]' + Math.round(d.daily.temperature_2m_max[0]) + '&deg;[/span][span class="t-note"](' + fmtTime(d.hourly.time[maxI], true) + ')[/span][/div][div class="stat-line"]Low [span class="lo-val"]' + Math.round(d.daily.temperature_2m_min[0]) + '&deg;[/span][span class="t-note"](' + fmtTime(d.hourly.time[minI], true) + ')[/span][/div]');
      var sd = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], h = '';
      for (var i = 1; i <= 5; i++) {
        var dp = d.daily.time[i].split('-'), dt = new Date(dp[0], dp[1] - 1, dp[2]);
        h += '[div class="day-card"][div class="day-name"]' + sd[dt.getDay()] + '[/div]' + icon(d.daily.weather_code[i], 1) + '[div class="day-temps"]' + Math.round(d.daily.temperature_2m_max[i]) + '&deg; [span class="day-low"]/ ' + Math.round(d.daily.temperature_2m_min[i]) + '&deg;[/span][/div][/div]';
      }
      document.getElementById('forecast').innerHTML = htm(h);
    }
  };
  x.send();
}

applyDisplayState(); renderTraffic(); renderFuel(); updateClock(); updateWeather();
setInterval(updateClock, 1000); setInterval(updateWeather, 900000); setInterval(renderTraffic, 900000); setInterval(shiftPixels, 180000);
