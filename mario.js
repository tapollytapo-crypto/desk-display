var MARIO_CAST = [
  {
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
  },
  {
    pal: { R:'#ff3b30', W:'#ffffff', S:'#ffcc99', E:'#111111' },
    grid: [
      '...RRRRRR...',
      '..RRWWRWRR..',
      '.RRWWWWRWRR.',
      'RRWWWWWRRRRR',
      'RRWWWWRRWWRR',
      'RRRRRRRRWWRR',
      '.RRRRRRRRRR.',
      '..SSSSSSSS..',
      '..SESSSSES..',
      '..SESSSSES..',
      '...SSSSSS...',
      '....SSSS....'
    ]
  },
  {
    pal: { G:'#34c759', W:'#ffffff', S:'#ffcc99', E:'#111111' },
    grid: [
      '...GGGGGG...',
      '..GGWWGWGG..',
      '.GGWWWWGWGG.',
      'GGWWWWWGGGGG',
      'GGWWWWGGWWGG',
      'GGGGGGGGWWGG',
      '.GGGGGGGGGG.',
      '..SSSSSSSS..',
      '..SESSSSES..',
      '..SESSSSES..',
      '...SSSSSS...',
      '....SSSS....'
    ]
  },
  {
    pal: { H:'#a0522d', S:'#ffcc99', E:'#111111', W:'#ffffff' },
    grid: [
      '....HHHH....',
      '...HHHHHH...',
      '..HHHHHHHH..',
      '.HHEHHHHHEH.',
      'HHWEHHHHHEWH',
      'HHWEHHHHHEWH',
      'HHHHHHHHHHHH',
      '.HHHHHHHHHH.',
      '...SSSSSS...',
      '..SSSSSSSS..',
      '.EEE....EEE.',
      'EEEE....EEEE'
    ]
  },
  {
    pal: { Y:'#ffd700', O:'#d97706', W:'#ffffff', B:'#5c3317' },
    grid: [
      '.YYYYYYYYYY.',
      'YBOYYYYYYOBY',
      'YYYYWWWWYYYY',
      'YYYWWYYWWYYY',
      'YYYYYYYWWYYY',
      'YYYYYWWWYYYY',
      'YYYYYWWYYYYY',
      'YYYYYYYYYYYY',
      'YYYYYWWYYYYY',
      'YYYYYWWYYYYY',
      'YBOYYYYYYOBY',
      '.YYYYYYYYYY.'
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
  document.getElementById('mario-stage').innerHTML = htm('[svg class="mario-sprite" viewBox="0 0 12 12" style="shape-rendering:crispEdges;"]' + rects + '[/svg]');
}

document.getElementById('mario-stage').onclick = function(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  renderMario(true);
};
