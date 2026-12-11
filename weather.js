var gpsLat = 15.48, gpsLon = 120.59, gpsCity = 'Tarlac';

function fmtT(s, sh) {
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

function fetchPlaceName(lat, lon, done) {
  var x = new XMLHttpRequest();
  x.open('GET', 'https://nominatim.openstreetmap' + '.org' + '/reverse?format=json&lat=' + lat + '&lon=' + lon + '&zoom=12', true);
  x.onreadystatechange = function() {
    if (x.readyState === 4) {
      if (x.status === 200) {
        var r = JSON.parse(x.responseText), a = r.address || {};
        var raw = a.city || a.town || a.municipality || a.suburb || 'Tarlac';
        gpsCity = raw.replace(/\s+City$/i, '');
      }
      done();
    }
  };
  x.send();
}

function fetchForecast(lat, lon) {
  var x = new XMLHttpRequest();
  x.open('GET', 'https://api.open-meteo' + '.com' + '/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,is_day&hourly=temperature_2m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=6', true);
  x.onreadystatechange = function() {
    if (x.readyState === 4 && x.status === 200) {
      var d = JSON.parse(x.responseText), o = 'viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
      var hum = Math.round(d.current.relative_humidity_2m), feels = Math.round(d.current.apparent_temperature);
      document.getElementById('weather').innerHTML = htm('[div class="w-top"]' + icon(d.current.weather_code, d.current.is_day) + '[span]' + Math.round(d.current.temperature_2m) + '&deg;C[/span][/div][div class="w-hum"][svg ' + o + ' stroke="#64d2ff"][path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/][/svg][span]' + hum + '%[/span][/div]');
      document.getElementById('w-pg-title').innerHTML = gpsCity + ' Weather Details';
      var maxI = 0, minI = 0, ht = d.hourly.temperature_2m;
      for (var j = 1; j < 24; j++) { if (ht[j] > ht[maxI]) maxI = j; if (ht[j] < ht[minI]) minI = j; }
      var sunCard = '[div class="wd-card"][div class="wd-lbl"]Sun Schedule[/div][div class="wd-val"][svg ' + o + ' stroke="#FFA500"][path d="M17 18a5 5 0 0 0-10 0M12 2v7M4.22 10.22l1.42 1.42M1 18h2M21 18h2M18.36 11.64l1.42-1.42M23 22H1"/][polyline points="8 6 12 2 16 6"/][/svg][span]Sunrise: ' + fmtT(d.daily.sunrise[0]) + '[/span][/div][div class="wd-val"][svg ' + o + ' stroke="#FF6B6B"][path d="M17 18a5 5 0 0 0-10 0M12 9V2M4.22 10.22l1.42 1.42M1 18h2M21 18h2M18.36 11.64l1.42-1.42M23 22H1"/][polyline points="16 5 12 9 8 5"/][/svg][span]Sunset: ' + fmtT(d.daily.sunset[0]) + '[/span][/div][/div]';
      var tempCard = '[div class="wd-card"][div class="wd-lbl"]Temperature Range[/div][div class="wd-val"]High: [span class="hi-val"]' + Math.round(d.daily.temperature_2m_max[0]) + '&deg;C[/span][span class="t-note"](' + fmtT(d.hourly.time[maxI], true) + ')[/span][/div][div class="wd-val"]Low: [span class="lo-val"]' + Math.round(d.daily.temperature_2m_min[0]) + '&deg;C[/span][span class="t-note"](' + fmtT(d.hourly.time[minI], true) + ')[/span][/div][/div]';
      var atmCard = '[div class="wd-card" style="width:100%;"][div class="wd-lbl"]Comfort &amp; Moisture[/div][div class="wd-val"][svg ' + o + ' stroke="#64d2ff"][path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/][/svg][span]Humidity: ' + hum + '% &bull; Feels Like: ' + feels + '&deg;C[/span][/div][/div]';
      document.getElementById('weather-detail-body').innerHTML = htm('[div class="wd-grid"]' + sunCard + tempCard + '[/div]' + atmCard);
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

function updateWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(pos) {
      gpsLat = pos.coords.latitude.toFixed(4);
      gpsLon = pos.coords.longitude.toFixed(4);
      fetchPlaceName(gpsLat, gpsLon, function() { fetchForecast(gpsLat, gpsLon); });
    }, function() {
      fetchForecast(gpsLat, gpsLon);
    }, { timeout: 8000 });
  } else {
    fetchForecast(gpsLat, gpsLon);
  }
}
