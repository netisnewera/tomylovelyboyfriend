/* --- ЛОГИКА КВЕСТА 1 --- */
let noClicks = 0;
const offsets = [
  { x: -40, y: -35 },
  { x: 35, y: 30 },
  { x: -70, y: 25 },
  { x: 20, y: -40 }
];

function handleNoClick() {
  noClicks++;
  const btnNo = document.getElementById('btnNo');
  const arena = document.getElementById('arena');

  if (noClicks < 5) {
    const pos = offsets[noClicks - 1];
    btnNo.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
  } else if (noClicks === 5) {
    btnNo.style.transform = 'translate(0, 0)';
    arena.style.flexDirection = 'row-reverse';
  } else {
    goQuest2();
  }
}

function goQuest2() {
  document.getElementById('quest1').classList.add('hidden');
  document.getElementById('quest2').classList.remove('hidden');
  startDeflateTimer();
}

/* --- ЛОГИКА КВЕСТА 2 --- */
let heartSize = 25;
let deflateInterval = null;

function updateHeartUI() {
  const scale = 0.25 + (heartSize / 100) * 1.15;
  document.getElementById('heartSvg').style.transform = `scale(${scale})`;
  document.getElementById('heartProgress').style.width = `${heartSize}%`;
}

function startDeflateTimer() {
  updateHeartUI();
  deflateInterval = setInterval(() => {
    if (heartSize > 15) {
      heartSize -= 6;
      if (heartSize < 15) heartSize = 15;
      updateHeartUI();
    }
  }, 1000);
}

function pumpHeart() {
  heartSize += 14;
  if (heartSize >= 100) {
    heartSize = 100;
    updateHeartUI();
    clearInterval(deflateInterval);
    setTimeout(() => {
      document.getElementById('quest2').classList.add('hidden');
      document.getElementById('quest3').classList.remove('hidden');
    }, 450);
  } else {
    updateHeartUI();
  }
}

/* --- ЛОГИКА КВЕСТА 3 --- */
let flightProgress = 0;
const flightCoords = [
  { left: '16px', bottom: '22px' },
  { left: '75px', bottom: '55px' },
  { left: '145px', bottom: '90px' },
  { left: '215px', bottom: '115px' },
  { left: '145px', bottom: '90px' },
  { left: '75px', bottom: '55px' },
  { left: '16px', bottom: '22px' }
];

function flyStep() {
  flightProgress++;
  const couple = document.getElementById('couple');
  const btn = document.getElementById('flyBtn');
  const text = document.getElementById('spaceText');

  if (flightProgress <= 6) {
    couple.style.left = flightCoords[flightProgress].left;
    couple.style.bottom = flightCoords[flightProgress].bottom;
  }

  if (flightProgress === 3) {
    text.innerHTML = 'Долетели до Луны! 🌕<br>Теперь летим обратно на Землю!';
    btn.innerText = 'Лететь обратно! 🌍';
  } else if (flightProgress === 6) {
    btn.disabled = true;
    btn.innerText = 'Приземлились! ❤️';
    setTimeout(() => {
      document.getElementById('quest3').classList.add('hidden');
      document.getElementById('finalWin').classList.remove('hidden');
    }, 700);
  }
}
