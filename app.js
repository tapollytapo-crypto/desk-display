var manMode = null, manTrf = null, step = 0, retTimer = null;

function htm(s) { return s.replace(/\[/g, String.fromCharCode(60)).replace(/\]/g, String.fromCharCode(62)); }

function showPage(name) {
  clearTimeout(retTimer);
  document.getElementById('page-main').className = (name === 'main') ? 'page' : 'page hidden';
  document.getElementById('page-fuel').className = (name === 'fuel') ? 'page' : 'page hidden';
  document.getElementById('page-express').className = (name === 'express') ? 'page' : 'page hidden';
  if (name !== 'main') retTimer = setTimeout(function() { showPage('main'); }, 120000);
}

document.getElementById('btn-to-fuel').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('fuel'); };
document.getElementById('btn-to-express').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('express'); };
document.getElementById('btn-fuel-back').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('main'); };
document.getElementById('btn-exp-back').onclick = function(e) { if (e && e.stopPropagation) e.stopPropagation(); showPage('main'); };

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

function getTrf() {
  if (manTrf !== null) return manTrf;
  var hr = new Date().getHours();
  if ((hr >= 7 && hr < 9) || (hr >= 16 && hr < 19)) return 'slow';
  if ((hr >= 9 && hr < 10) || (hr >= 19 && hr < 20)) return 'mod';
  return 'fast';
}

function trfCfg(st) {
  return st === 'slow' ? { cls: 'trf-slow', col: '#ff7b72', lbl: 'Slow Flow' } : (st === 'mod' ? { cls: 'trf-mod', col: '#ffa500', lbl: 'Moderate Flow' } : { cls: 'trf-fast', col: '#7ee787', lbl: 'Fast Flow' });
}

function renderTraffic() {
  var cfg = trfCfg(getTrf());
  document.getElementById('traffic-bar').innerHTML = htm('[div class="trf-left"][span class="trf-title"]Agana Bridge:[/span][div class="trf-track ' + cfg.cls + '"][span class="trf-car"][/span][span class="trf-car trf-c2"][/span][/div][span class="trf-note" style="color:' + cfg.col + ';"]' + cfg.lbl + '[/span][/div][a class="trf-btn" href="https://www.google' + '.com' + '/maps/@15.4841,120.5701,16z/data=!5m1!1e1" target="_blank"]Live Map[/a]');
}

document.getElementById('traffic-bar').onclick = function(e) {
  if ((e && e.target && e.target.tagName === 'A') || !e) return;
  if (e.stopPropagation) e.stopPropagation();
  var c = getTrf(); manTrf = (c === 'fast') ? 'mod' : (c === 'mod' ? 'slow' : 'fast'); renderTraffic();
};

function renderExpress() {
  var hr = new Date().getHours(), day = new Date().getDay();
  var nSt = ((hr >= 6 && hr < 10) || (hr >= 16 && hr < 21)) ? 'slow' : ((hr >= 10 && hr < 16) ? 'mod' : 'fast');
  var sSt = ((day === 5 && hr >= 15) || (day === 0 && hr >= 15) || (hr >= 7 && hr < 9)) ? 'mod' : 'fast';
  var nc = trfCfg(nSt), sc = trfCfg(sSt), g = 'https://www.google' + '.com' + '/maps/@';
  var cards = '[div class="ex-cards"][div class="ex-card"][div class="ex-top"][span class="ex-name"]NLEX[/span][a class="trf-btn" href="' + g + '14.9500,120.7500,11z/data=!5m1!1e1" target="_blank"]Live Map[/a][/div][div class="ex-route"]Balintawak &harr; Sta. Ines (Mabalacat)[/div][div class="ex-flow"][div class="trf-track ' + nc.cls + '"][span class="trf-car"][/span][span class="trf-car trf-c2"][/span][/div][span class="trf-note" style="color:' + nc.col + ';"]' + nc.lbl + '[/span][/div][/div][div class="ex-card"][div class="ex-top"][span class="ex-name"]SCTEX[/span][a class="trf-btn" href="' + g + '15.3200,120.5800,11z/data=!5m1!1e1" target="_blank"]Live Map[/a][/div][div class="ex-route"]Tipo &harr; Clark &harr; Tarlac / La Paz[/div][div class="ex-flow"][div class="trf-track ' + sc.cls + '"][span class="trf-car"][/span][span class="trf-car trf-c2"][/span][/div][span class="trf-note" style="color:' + sc.col + ';"]' + sc.lbl + '[/span][/div][/div][/div]';
  var al = '[div class="ex-alerts"][div class="ex-al-hdr"]Active Advisories &amp; Alerts[/div]';
  for (var i = 0; i < EXPRESS_ALERTS.length; i++) al += '[div class="ex-al-item" style="border-left-color:' + EXPRESS_ALERTS[i].col + ';"][span class="ex-al-tag" style="color:' + EXPRESS_ALERTS[i].col + ';"]' + EXPRESS_ALERTS[i].tag + ':[/span][span]' + EXPRESS_ALERTS[i].msg + '[/span][/div]';
  document.getElementById('express-body').innerHTML = htm(cards + al + '[/div]');
}

function pumpSvg(c) { return '[svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"][path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/][path d="M1 22h16"/][path d="M15 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3"/][rect x="6" y="7" width="6" height="4"/][/svg]'; }

function fmtCell(vS, pS) {
  var v = parseFloat(vS), p = pS ? parseFloat(pS) : v, d = v - p, col = d > 0.001 ? '#ff7b72' : (d < -0.001 ? '#7ee787' : '#ffffff');
  return '[div class="ft-col" style="color:' + col + ';"]&#8369;' + vS + ((pS && Math.abs(d) > 0.001) ? '[span class="ft-chg" style="color:' + col + ';"](' + (d > 0 ? '+' : '') + d.toFixed(2) + ')[/span]' : '') + '[/div]';
}

function renderFuel() {
  var h = '[div class="ft-row ft-head"][div class="ft-date"]Date[/div][div class="ft-col"]' + pumpSvg('#7ee787') + 'Unleaded[/div][div class="ft-col"]' + pumpSvg('#ff7b72') + 'Premium[/div][div class="ft-col"]' + pumpSvg('#ffa500') + 'Diesel[/div][/div]';
  for (var i = 0; i < FUEL_HISTORY.length; i++) {
    var r = FUEL_HISTORY[i], prev = FUEL_HISTORY[i + 1] || null;
    h += '[div class="ft-row' + (r.type === 'curr' ? ' ft-curr' : (r.type === 'est' ? ' ft-est' : '')) + '"][div class="ft-date"]' + r.date + (r.tag ? '[span class="ft-badge' + (r.type === 'curr' ? ' ft-badge-curr' : '') + '"]' + r.tag + '[/span]' : '') + '[/div]' + fmtCell(r.u, prev ? prev.u : null) + fmtCell(r.p, prev ? prev.p : null) + fmtCell(r.d, prev ? prev.d : null) + '[/div]';
  }
  document.getElementById('fuel-table').innerHTML = htm(h);
}

function updateClock() {
  var d = new Date(), h = d.getHours(), m = d.getMinutes(), s = d.getSeconds();
  document.getElementById('time').innerHTML = ((h % 12) || 12) + ':' + (m < 10 ? '0' + m : m);
  document.getElementById('day-txt').innerHTML = ['SUN','MON','TUE','WED','THU','FRI','SAT'][d.getDay()];
  document.getElementById('date-txt').innerHTML = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()] + ' ' + d.getDate();
  if (m === 0 && s === 0) { manMode = null; manTrf = null; applyDisplayState(); renderTraffic(); renderExpress(); renderMario(true); }
}

applyDisplayState(); renderTraffic(); renderExpress(); renderFuel(); renderMario(false); updateClock(); updateWeather();
setInterval(updateClock, 1000); setInterval(updateWeather, 900000); setInterval(renderTraffic, 900000); setInterval(shiftPixels, 180000);
