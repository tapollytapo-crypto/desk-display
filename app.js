var FUEL = [
  { n: 'Unleaded', c: '68.76', p: '65.86', nx: '68.95', k: '#7ee787' },
  { n: 'Premium',  c: '70.68', p: '67.78', nx: '70.87', k: '#ff7b72' },
  { n: 'Diesel',   c: '83.84', p: '82.54', nx: '80.24', k: '#ffa500' }
];
var PLACE_NAME = 'Tarlac City';
var NIGHT_START = 20;
var NIGHT_END = 6;
var BLACKOUT_START = 1;
var BLACKOUT_END = 17;
var manualMode = null;
var shiftStep = 0;

function htm(s) {
  return s.replace(/\[/g, String.fromCharCode(60)).replace(/\]/g, String.fromCharCode(62));
}

function shiftPixels() {
  var offsets = [[0, 0], [4, 2], [6, -2], [2, -4], [-4, -2], [-6, 2], [-2, 4]];
  shiftStep = (shiftStep + 1) % offsets.length;
  var pos = 'translate(' + offsets[shiftStep][0] + 'px, ' + offsets[shiftStep][1] + 'px)';
  document.body.style.webkitTransform = pos;
  document.body.style.transform = pos;
}

function applyDisplayState() {
  var hr = new Date().getHours();
  var isBlackout = (BLACKOUT_START < BLACKOUT_END) ? (hr >= BLACKOUT_START && hr < BLACKOUT_END) : (hr >= BLACKOUT_START || hr < BLACKOUT_END);
  var isNight = (hr >= NIGHT_START || hr < NIGHT_END);
  var state = isBlackout ? 'blackout' : (isNight ? 'night' : 'day');
  if (manualMode !== null) state = manualMode;
  document.body.className = (state === 'night') ? 'night-mode' : '';
  document.body.style.opacity = (state === 'blackout') ? '0' : '';
}

document.body.onclick = function() {
  if (document.body.style.opacity === '0') {
    manualMode = 'night';
    applyDisplayState();
  }
};

document.getElementById('time').onclick = function(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  manualMode = (document.body.className !== 'night-mode') ? 'night' : 'day';
  applyDisplayState();
};

function renderTraffic() {
  var hr = new Date().getHours();
  var rush = (hr >= 7 && hr <= 9) || (hr >= 16 && hr <= 19);
  var mapUrl = 'https://www.google' + '.com' + '/maps/@15.4841,120.5701,16z/data=!5m1!1e1';
  document.getElementById('traffic-bar').innerHTML = htm(
    '[div class="trf-left"][span class="trf-dot" style="background:' + (rush ? '#ff7b72' : '#ffa500') + '"][/span]' +
    '[span class="trf-title"]Agana Bridge:[/span]' +
    '[span class="trf-note"]' + (rush ? 'Heavy rush-hour buildup' : 'Moderate flow') + '[/span][/div]' +
    '[a class="trf-btn" href="' + mapUrl + '" target="_blank"]Live Map[/a]'
  );
}

function renderFuel() {
  var ch = '[span class="fuel-tag fuel-tag-curr"]Current[/span]';
  var ph = '[span class="fuel-tag"]Last Week[/span]';
  var nh = '[span class="fuel-tag"]Next Week Est.[/span]';
  for (var i = 0; i < FUEL.length; i++) {
    var f = FUEL[i];
    var currVal = parseFloat(f.c);
    var prevVal = parseFloat(f.p);
    var nextVal = parseFloat(f.nx);
    var wkColor = currVal > prevVal ? '#ff7b72' : (currVal < prevVal ? '#7ee787' : '#ffffff');
    var nextColor = nextVal > currVal ? '#ff7b72' : (nextVal < currVal ? '#7ee787' : '#aaa');
    var svg = '[svg viewBox="0 0 24 24" fill="none" stroke="' + f.k + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"][path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/][path d="M1 22h16"/][path d="M15 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3"/][rect x="6" y="7" width="6" height="4"/][/svg]';
    ch += '[div class="fuel-item"]' + svg + f.n + ' [span class="fuel-price" style="color:' + wkColor + ';"]&#8369;' + f.c + '[/span][/div]';
    ph += '[div class="fuel-item"]' + f.n + ' [span class="fuel-price" style="color:' + wkColor + ';"]&#8369;' + f.p + '[/span][/div]';
    nh += '[div class="fuel-item"]' + f.n + ' [span class="fuel-price" style="color:' + nextColor + ';"]&#8369;' + f.nx + '[/span][/div]';
  }
  document.getElementById('fuel-section').innerHTML = htm(
    '[div class="fuel-row fuel-curr"]' + ch + '[/div]' +
    '[div class="fuel-row fuel-sub"]' + ph + '[/div]' +
    '[div class="fuel-row fuel-sub"]' + nh + '[/div]'
  );
}

function updateClock() {
  var d = new Date(), h = d.getHours(), m = d.getMinutes(), s = d.getSeconds(), ap = h >= 12 ? 'PM' : 'AM';
  var vis = (s % 2 === 0) ? 'visible' : 'hidden';
  document.getElementById('time').innerHTML = htm(((h % 12) || 12) + '[span style="visibility:' + vis + ';"]' + ':' + '[/span]' + (m < 10 ? '0' + m : m) + ' ' + ap);
  var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var mos = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  document.getElementById('date').innerHTML = days[d.getDay()] + ', ' + mos[d.getMonth()] + ' ' + d.getDate();
  if (m === 0 && s === 0) { manualMode = null; applyDisplayState(); }
}

function fmtTime(s, sh) {
  var p = s.split('T')[1].split(':'), h = parseInt(p[0], 10), ap = h >= 12 ? 'PM' : 'AM';
  return sh ? (((h % 12) || 12) + ' ' + ap) : (((h % 12) || 12) + ':' + p[1] + ' ' + ap);
}

function icon(c, day) {
  var o = 'viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  if (c <= 1) return day ? '[svg ' + o + ' stroke="#FFD700"][circle cx="12" cy="12" r="5"/][path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/][/svg]' : '[svg ' + o + ' stroke="#F4F6F0"][path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/][/svg]';
  if (c <= 48) return '[svg ' + o + ' stroke="#B0C4DE"][path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/][/svg]';
  if (c <= 82) return '[svg ' + o + ' stroke="#4DB8FF"][path d="M16 13v8M8 13v8M12 15v8M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/][/svg]';
  return '[svg ' + o + ' stroke="#FFA500"][path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/][polyline points="13 11 9 17 15 17 11 23"/][/svg]';
}

function updateWeather() {
  var x = new XMLHttpRequest();
  var u = 'https://api.open-meteo' + '.com' + '/v1/forecast?latitude=15.48&longitude=120.59&current=temperature_2m,weather_code,is_day&hourly=temperature_2m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=6';
  x.open('GET', u, true);
  x.onreadystatechange = function() {
    if (x.readyState === 4 && x.status === 200) {
      var d = JSON.parse(x.responseText), o = 'viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
      document.getElementById('weather').innerHTML = htm(
        icon(d.current.weather_code, d.current.is_day) +
        '[span]' + Math.round(d.current.temperature_2m) + '&deg;C[/span]' +
        '[span class="green-div"]/[/span]' +
        '[span class="place-txt"]' + PLACE_NAME + '[/span]'
      );
      document.getElementById('sun-box').innerHTML = htm(
        '[div class="stat-line"][svg ' + o + ' stroke="#FFA500"][path d="M17 18a5 5 0 0 0-10 0M12 2v7M4.22 10.22l1.42 1.42M1 18h2M21 18h2M18.36 11.64l1.42-1.42M23 22H1"/][polyline points="8 6 12 2 16 6"/][/svg][span]' + fmtTime(d.daily.sunrise[0]) + '[/span][/div]' +
        '[div class="stat-line"][svg ' + o + ' stroke="#FF6B6B"][path d="M17 18a5 5 0 0 0-10 0M12 9V2M4.22 10.22l1.42 1.42M1 18h2M21 18h2M18.36 11.64l1.42-1.42M23 22H1"/][polyline points="16 5 12 9 8 5"/][/svg][span]' + fmtTime(d.daily.sunset[0]) + '[/span][/div]'
      );
      var maxI = 0, minI = 0, ht = d.hourly.temperature_2m;
      for (var j = 1; j < 24; j++) { if (ht[j] > ht[maxI]) maxI = j; if (ht[j] < ht[minI]) minI = j; }
      document.getElementById('hi-lo').innerHTML = htm(
        '[div class="stat-line"]High [span class="hi-val"]' + Math.round(d.daily.temperature_2m_max[0]) + '&deg;[/span][span class="t-note"](' + fmtTime(d.hourly.time[maxI], true) + ')[/span][/div]' +
        '[div class="stat-line"]Low [span class="lo-val"]' + Math.round(d.daily.temperature_2m_min[0]) + '&deg;[/span][span class="t-note"](' + fmtTime(d.hourly.time[minI], true) + ')[/span][/div]'
      );
      var sd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], h = '';
      for (var i = 1; i <= 5; i++) {
        var dp = d.daily.time[i].split('-'), dt = new Date(dp[0], dp[1] - 1, dp[2]);
        h += '[div class="day-card"][div class="day-name"]' + sd[dt.getDay()] + '[/div]' + icon(d.daily.weather_code[i], 1) + '[div class="day-temps"]' + Math.round(d.daily.temperature_2m_max[i]) + '&deg; [span class="day-low"]/ ' + Math.round(d.daily.temperature_2m_min[i]) + '&deg;[/span][/div][/div]';
      }
      document.getElementById('forecast').innerHTML = htm(h);
    }
  };
  x.send();
}

applyDisplayState();
renderTraffic();
renderFuel();
updateClock();
updateWeather();
setInterval(updateClock, 1000);
setInterval(updateWeather, 900000);
setInterval(renderTraffic, 900000);
setInterval(shiftPixels, 180000);
