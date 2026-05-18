const themes = [
  { bg: 'linear-gradient(135deg, #0a0a1a, #1a1a2e)', hex: '#0a0a1a', name: 'Dark Space', dot: '#6c63ff' },
  { bg: 'linear-gradient(135deg, #1a0533, #3b0764)', hex: '#3b0764', name: 'Deep Violet', dot: '#9b5de5' },
  { bg: 'linear-gradient(135deg, #0c1445, #1e3a8a)', hex: '#1e3a8a', name: 'Midnight Blue', dot: '#60a5fa' },
  { bg: 'linear-gradient(135deg, #064e3b, #065f46)', hex: '#064e3b', name: 'Forest Green', dot: '#4ade80' },
  { bg: 'linear-gradient(135deg, #7f1d1d, #991b1b)', hex: '#991b1b', name: 'Deep Red', dot: '#f87171' },
  { bg: 'linear-gradient(135deg, #78350f, #92400e)', hex: '#92400e', name: 'Warm Amber', dot: '#fbbf24' },
  { bg: 'linear-gradient(135deg, #831843, #9d174d)', hex: '#9d174d', name: 'Rose Wine', dot: '#fb7185' },
  { bg: 'linear-gradient(135deg, #134e4a, #115e59)', hex: '#115e59', name: 'Ocean Teal', dot: '#2dd4bf' },
];

let current = 0;
let clicks = 0;

const body = document.getElementById('page-body');
const hexEl = document.getElementById('color-hex');
const nameEl = document.getElementById('color-name');
const countEl = document.getElementById('click-count');
const palette = document.getElementById('palette');

// Build palette dots
themes.forEach((t, i) => {
  const dot = document.createElement('div');
  dot.className = 'palette-dot' + (i === 0 ? ' active' : '');
  dot.style.background = t.dot;
  dot.title = t.name;
  dot.addEventListener('click', () => applyTheme(i));
  palette.appendChild(dot);
});

function applyTheme(index) {
  current = index;
  const theme = themes[index];
  body.style.background = theme.bg;
  hexEl.textContent = theme.hex;
  nameEl.textContent = theme.name;
  document.querySelectorAll('.palette-dot').forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
}

function changeBg() {
  clicks++;
  countEl.textContent = clicks;
  current = (current + 1) % themes.length;
  applyTheme(current);
  // Animate button
  const btn = document.getElementById('change-bg-btn');
  btn.style.transform = 'scale(0.95)';
  setTimeout(() => { btn.style.transform = ''; }, 150);
}
