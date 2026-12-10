var MARIO_CAST = [
  {
    name: 'Mario',
    pal: { R:'#ff3b30', S:'#ffcc99', H:'#6b3e26', B:'#2b7de9', Y:'#ffd700' },
    grid: [
      '...RRRRR....',
      '..RRRRRRRR..',
      '..HHHSSHS...',
      '.HSHSSSSHS..',
      '.HSHHSSSSHH.',
      '.HHSSSSHHH..',
      '...SSSSSS...',
      '..RRBRRRBR..',
      '.RRRBBBBRRR.',
      '.SSRYBBYRSS.',
      '...BBBBBB...',
      '..HH....HH..'
    ]
  },
  {
    name: 'Luigi',
    pal: { G:'#34c759', S:'#ffcc99', H:'#5c3317', B:'#2b7de9', Y:'#ffd700' },
    grid: [
      '...GGGGG....',
      '..GGGGGGGG..',
      '..HHHSSHS...',
      '.HSHSSSSHS..',
      '.HSHHSSSSHH.',
      '.HHSSSSHHH..',
      '...SSSSSS...',
      '..GGBGGGBG..',
      '.GGGBBBBGGG.',
      '.SSGYBBYGSS.',
      '...BBBBBB...',
      '..HH....HH..'
    ]
  },
  {
    name: 'Toad',
    pal: { W:'#ffffff', R:'#ff3b30', S:'#ffcc99', B:'#2b7de9', E:'#111111' },
    grid: [
      '...WWWWWW...',
      '.WWRRWWWWRW.',
      'WWRRRRWWWRRW',
      'WWWRRWWWWWWW',
      '.WWWWWWWWWW.',
      '..SSSSSSSS..',
      '..SESSSSES..',
      '...SSSSSS...',
      '..BWWWWWWB..',
      '.SSWWWWWWSS.',
      '...BBBBBB...',
      '..SS....SS..'
    ]
  },
  {
    name: 'Super Star',
    pal: { Y:'#ffd700', O:'#ff9f0a', E:'#111111' },
    grid: [
      '.....YY.....',
      '.....YY.....',
      '....YYYY....',
      'YYYYYYYYYYYY',
      '.YYYYYYYYYY.',
      '..YYEYYEYY..',
      '..YYEYYEYY..',
      '..YYYYYYYY..',
      '.YYYYOOYYYY.',
      '.YYY....YYY.',
      'YY........YY',
      '............'
    ]
  }
];

var curMario = Math.floor(Math.random() * MARIO_CAST.length);

function renderMario(forceNext) {
  if (forceNext) curMario = (curMario + 1) % MARIO_CAST.length;
  var ch = MARIO_CAST[curMario], rects = '';
  for (var y = 0; y < ch.grid.length; y++) {
    var row = ch.grid[y];
    for (var x = 0; x < row.length; x++) {
      var col = ch.pal[row.charAt(x)];
      if (col) rects += '[rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + col + '"/]';
    }
  }
  document.getElementById('mario-stage').innerHTML = htm(
    '[svg class="mario-sprite" viewBox="0 0 12 12"]' + rects + '[/svg]' +
    '[span class="mario-lbl"]' + ch.name + '[/span]'
  );
}

document.getElementById('mario-stage').onclick = function(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  renderMario(true);
};
