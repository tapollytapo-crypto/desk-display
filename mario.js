var DOG_PICS = [
  'dog1.png',
  'dog2.png',
  'dog3.png',
  'dog4.png'
];

var curDog = Math.floor(Math.random() * DOG_PICS.length);

function renderMario(forceNext) {
  if (forceNext) curDog = (curDog + 1) % DOG_PICS.length;
  document.getElementById('mario-stage').innerHTML = htm(
    '[img class="mario-sprite dog-pic" src="' + DOG_PICS[curDog] + '"/]'
  );
}

document.getElementById('mario-stage').onclick = function(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  renderMario(true);
};
