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

function renderMrt() {
  var d = new Date(), hr = d.getHours(), min = d.getMinutes(), tDec = hr + min / 60;
  var closed = (tDec < 4.5 || tDec >= 22.5), peak = ((tDec >= 7 && tDec < 9.5) || (tDec >= 17 && tDec < 20));
  var stCol = closed ? '#888' : (peak ? '#ff7b72' : '#7ee787'), stLbl = closed ? 'Closed (Maintenance)' : (peak ? 'Normal Ops • Heavy Rush Queues' : 'Normal Ops • Light / Moderate');
  var trkCls = closed ? '' : (peak ? 'trf-mod' : 'trf-fast');
  var mUrl = 'https://www.google' + '.com' + '/maps/search/MRT+3+stations/@14.5869,121.0564,12z';
  var cards = '[div class="ex-cards"][div class="ex-card"][div class="ex-top"][span class="ex-name"]Line Status[/span][a class="trf-btn" href="' + mUrl + '" target="_blank"]Stations Map[/a][/div][div class="ex-route"]13 Stations &bull; ~3.5–4 min headway[/div][div class="ex-flow"]' + (closed ? '' : '[div class="trf-track ' + trkCls + '"][span class="trf-car"][/span][span class="trf-car trf-c2"][/span][/div]') + '[span class="trf-note" style="color:' + stCol + ';"]' + stLbl + '[/span][/div][/div][div class="ex-card"][div class="ex-top"][span class="ex-name"]Operating Hours[/span][span style="color:#ffd700;font-weight:700;font-size:1.8vw;"]&#8369;13 – &#8369;28[/span][/div][div class="ex-route"]North Ave: 4:30 AM – 10:30 PM[/div][div class="ex-route" style="margin-bottom:0;color:#bbb;"]Taft Ave: 5:05 AM – 11:11 PM[/div][/div][/div]';
  var al = '[div class="ex-alerts"][div class="ex-al-hdr"]MRT-3 Advisories &amp; Commuter Updates[/div]';
  for (var i = 0; i < MRT_ALERTS.length; i++) al += '[div class="ex-al-item" style="border-left-color:' + MRT_ALERTS[i].col + ';"][span class="ex-al-tag" style="color:' + MRT_ALERTS[i].col + ';"]' + MRT_ALERTS[i].tag + ':[/span][span]' + MRT_ALERTS[i].msg + '[/span][/div]';
  document.getElementById('mrt-body').innerHTML = htm(cards + al + '[/div]');
}
