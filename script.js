// ── CUSTOM CURSOR ──
const cursor = document.createElement('div');
cursor.className = 'cursor';
const cursorFollow = document.createElement('div');
cursorFollow.className = 'cursor-follow';
document.body.appendChild(cursor);
document.body.appendChild(cursorFollow);

let mouseX = 0, mouseY = 0;
let followX = 0, followY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateCursor() {
  followX += (mouseX - followX) * 0.08;
  followY += (mouseY - followY) * 0.08;
  cursorFollow.style.left = followX + 'px';
  cursorFollow.style.top = followY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// ── ROOM DATA ──
const rooms = [
  { icon:'🛋️', label:'Living Room', img:'living.jpg', desc:'Where Comfort Meets Elegance' },
  { icon:'🍳', label:'Kitchen',     img:'kitchen.jpg', desc:'A Chef\'s Sanctuary' },
  { icon:'🛏️', label:'Bedroom',    img:'bedroom.jpg', desc:'Rest in Pure Silence' },
  { icon:'🍽️', label:'Dining',     img:'dining.jpg',  desc:'Gather in Grand Ceremony' },
  { icon:'🏊', label:'Pool',        img:'living.jpg',  desc:'Dive into Luxury' },
  { icon:'🌿', label:'Garden',      img:'dining.jpg',  desc:'Nature Meets Design' },
];

// ── ROOM OVERLAY ──
const overlay = document.createElement('div');
overlay.id = 'room-overlay';
overlay.innerHTML = `
  <div id="room-overlay-bg"></div>
  <button id="back-btn">← Back</button>
  <div id="room-info">
    <p id="room-label-text"></p>
    <h2 id="room-desc-text"></h2>
    <div id="room-scroll-hint">Scroll to explore</div>
  </div>
`;
document.body.appendChild(overlay);

// ── FLOATING CARDS ──
const hero = document.querySelector('.hero');

rooms.forEach((room, i) => {
  const card = document.createElement('div');
  card.className = 'feature-card';
  card.innerHTML = `<span class="card-icon">${room.icon}</span><span class="card-label">${room.label}</span>`;

  const angle = (i / rooms.length) * 360;
  const x = 50 + Math.cos((angle * Math.PI) / 180) * 32;
  const y = 50 + Math.sin((angle * Math.PI) / 180) * 32;

  card.style.cssText = `
    position:absolute;
    left:${x}%;
    top:${y}%;
    z-index:3;
    transform:translate(-50%,-50%);
    cursor:pointer;
    pointer-events:auto;
  `;

  const style = document.createElement('style');
  const yOff = 8 + Math.random() * 10;
  style.innerHTML = `
    @keyframes float${i} {
      0%,100%{transform:translate(-50%,-50%) translateY(0) rotate(${-2+i*0.5}deg);}
      50%{transform:translate(-50%,-50%) translateY(-${yOff}px) rotate(${2+i*0.5}deg);}
    }
    .card-${i} { animation: float${i} ${3+i*0.4}s ease-in-out infinite; animation-delay:${i*0.2}s; }
  `;
  document.head.appendChild(style);
  card.classList.add(`card-${i}`);

  card.addEventListener('click', () => openRoom(room));
  hero.appendChild(card);
});

// ── OPEN ROOM ──
function openRoom(room) {
  const bg = document.getElementById('room-overlay-bg');
  bg.style.backgroundImage = `url('${room.img}')`;
  document.getElementById('room-label-text').textContent = room.icon + '  ' + room.label;
  document.getElementById('room-desc-text').textContent = room.desc;
  overlay.classList.add('active');
}

// ── CLOSE ROOM ──
function closeRoom() {
  overlay.classList.remove('active');
}

// ── BACK BUTTON ──
document.getElementById('back-btn').addEventListener('click', closeRoom);

// ── SWIPE RIGHT TO GO BACK (trackpad & touch) ──
let startX = 0;
let startY = 0;

document.addEventListener('mousedown', e => { startX = e.clientX; startY = e.clientY; });
document.addEventListener('mouseup', e => {
  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  if (dx > 120 && Math.abs(dy) < 80 && overlay.classList.contains('active')) {
    closeRoom();
  }
});

document.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
});
document.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;
  if (dx > 80 && Math.abs(dy) < 60 && overlay.classList.contains('active')) {
    closeRoom();
  }
});

// ── PANEL ANIMATIONS ──
const panels = document.querySelectorAll('.panel');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.25 });
panels.forEach(panel => observer.observe(panel));

// ── VIDEO SCRUBBING ──
const video = document.getElementById('hero-video');
if (video) {
  video.pause();
  video.currentTime = 0;
  window.addEventListener('scroll', () => {
    const p = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    video.currentTime = p * (video.duration || 30);
    document.getElementById('nav').style.opacity = window.scrollY > 80 ? '0' : '1';
  }, { passive: true });
}