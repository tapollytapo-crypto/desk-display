var manMode = null, manTrf = null, step = 0, retTimer = null;

function htm(s) { return s.replace(/\[/g, String.fromCharCode(60)).replace(/\]/g, String.fromCharCode(62)); }

function showPage(name) {
  clearTimeout(retTimer);
  var pages = ['main', 'weather', 'fuel', 'express', 'mrt'];
  for (var i = 0; i < pages.length; i++) {
    var el = document.getElementById('page-' + pages[i]);
    if (el) el.className = (pages[i] === name) ? 'page' : 'page hidden';
  }
  if (name === 'mrt' && typeof renderMrt === 'function') renderMrt();
  if (name === 'express' && typeof renderExpress === 'function') renderExpress();
  if (name === 'fuel' && typeof renderFuel === 'function') renderFuel();
  if (name !== 'main') retTimer = setTimeout(function() { showPage('main'); }, 120000);
}

document.getElementById('weather').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('weather'); };
document.getElementById('btn-w-back').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('main'); };
document.getElementById('btn-to-fuel').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('fuel'); };
document.getElementById('btn-to-express').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('express'); };
document.getElementById('btn-to-mrt').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('mrt'); };
document.getElementById('btn-fuel-back').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('main'); };
document.getElementById('btn-exp-back').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('main'); };
document.getElementById('btn-mrt-back').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('main'); };

function shiftPixels() {
  var o = [[0,0],[4,2],[6,-2],[2,-4],[-4,-2],[-6,2],[-2,4]];
  step = (step + 1) % o.length;
  var p = 'translate(' + o[step][0] + 'px,' + o[step][1] + 'px)';
  document.body.style.webkitTransform = p; document.body.style.transform = p;
}

function applyDisplayState() {
  var hr = new Date().getHours();
  var isB = (BLK_S < BLK_E) ? (hr >= BLK_S && hr < BLK_E) : (hr >= BLK_S || hr < BLK_E);
  var st = manMode !== null ? manMode : (isB ? 'blackout' : ((hr >= NIGHT_S || hr < NIGHT_E) ? 'night' : 'day'));
  document.body.className = (st === 'night') ? 'night-mode' : '';
  document.body.style.opacity = (st === 'blackout') ? '0' : '';
}

document.body.onclick = function() { if (document.body.style.opacity === '0') { manMode = 'night'; applyDisplayState(); } };
document.getElementById('time').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); manMode = (document.body.className !== 'night-mode') ? 'night' : 'day'; applyDisplayState(); };

function pumpSvg(c) { return '[svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"][path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/][path d="M1 22h16"/][path d="M15 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3"/][rect x="6" y="7" width="6" height="4"/][/svg]'; }

function fmtCell(vS, pS) {
  var v = parseFloat(vS), p = pS ? parseFloat(pS) : v, d = v - p, col = d > 0.001 ? '#ff7b72' : (d < -0.001 ? '#7ee787' : '#ffffff');
  return '[div class="ft-col" style="color:' + col + ';"]&#8369;' + vS + ((pS && Math.abs(d) > 0.001) ? '[span class="ft-chg" style="color:' + col + ';"](' + (d > 0 ? '+' : '') + d.toFixed(2) + ')[/span]' : '') + '[/div]';
}

function getActiveFuelList() {
  var list = JSON.parse(JSON.stringify(FUEL_HISTORY)), now = new Date(), mos = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  if (list.length > 1 && list[0].type === 'est') {
    var estDate = new Date(list[0].date + ' 06:00:00');
    if (now >= estDate) {
      list[0].tag = 'Current'; list[0].type = 'curr'; list[1].tag = ''; list[1].type = 'past';
      var nxt = new Date(estDate.getTime() + 7 * 86400000);
      list.unshift({ date: mos[nxt.getMonth()] + ' ' + nxt.getDate() + ', ' + nxt.getFullYear(), tag: 'Est.', type: 'est', u: list[0].u, p: list[0].p, d: list[0].d });
      list.pop();
    }
  }
  return list;
}

function renderFuel() {
  var list = getActiveFuelList(), h = '[div class="ft-row ft-head"][div class="ft-date"]Date[/div][div class="ft-col"]' + pumpSvg('#7ee787') + 'Unleaded[/div][div class="ft-col"]' + pumpSvg('#ff7b72') + 'Premium[/div][div class="ft-col"]' + pumpSvg('#ffa500') + 'Diesel[/div][/div]';
  for (var i = 0; i < list.length; i++) {
    var r = list[i], prev = list[i + 1] || null;
    h += '[div class="ft-row' + (r.type === 'curr' ? ' ft-curr' : (r.type === 'est' ? ' ft-est' : '')) + '"][div class="ft-date"]' + r.date + (r.tag ? '[span class="ft-badge' + (r.type === 'curr' ? ' ft-badge-curr' : '') + '"]' + r.tag + '[/span]' : '') + '[/div]' + fmtCell(r.u, prev ? prev.u : null) + fmtCell(r.p, prev ? prev.p : null) + fmtCell(r.d, prev ? prev.d : null) + '[/div]';
  }
  document.getElementById('fuel-table').innerHTML = htm(h);
}

function updateClock() {
  var d = new Date(), h = d.getHours(), m = d.getMinutes(), s = d.getSeconds();
  document.getElementById('time').innerHTML = ((h % 12) || 12) + ':' + (m < 10 ? '0' + m : m);
  document.getElementById('day-txt').innerHTML = ['SUN','MON','TUE','WED','THU','FRI','SAT'][d.getDay()];
  document.getElementById('date-txt').innerHTML = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()] + ' ' + d.getDate();
  var city = (typeof gpsCity !== 'undefined') ? gpsCity : 'Tarlac';
  var greet = (h < 12) ? 'Good Morning ' : ((h < 18) ? 'Good Afternoon ' : 'Good Evening ');
  document.getElementById('greet-card').innerHTML = greet + city;
  if (m === 0 && s === 0) { manMode = null; manTrf = null; applyDisplayState(); renderTraffic(); renderExpress(); renderMrt(); renderFuel(); }
}

applyDisplayState(); renderTraffic(); renderExpress(); renderMrt(); renderFuel(); updateClock(); updateWeather();
setInterval(updateClock, 1000); setInterval(updateWeather, 900000); setInterval(renderTraffic, 900000); setInterval(shiftPixels, 180000);
