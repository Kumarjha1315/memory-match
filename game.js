/* ═══════════════════════════════════════════════════════════════
   MEMORY MATCH — Game Engine
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ══════════════════════════════════════════════════════════════
// THEME REGISTRY — 20 themes with primary/secondary/glow/icons
// ══════════════════════════════════════════════════════════════
const THEMES = [
  {
    id: 'space',
    name: '🌌 Space',
    primary:   '#8B5CF6',
    secondary: '#0F172A',
    glow:      'rgba(139,92,246,0.35)',
    crest:     '🌌',
    icons: ['🚀','🪐','👨‍🚀','⭐','🔭','🌙','☄️','🛸','🌠','🌟']
  },
  {
    id: 'ocean',
    name: '🌊 Ocean',
    primary:   '#06B6D4',
    secondary: '#0C4A6E',
    glow:      'rgba(6,182,212,0.35)',
    crest:     '🌊',
    icons: ['🪼','🐋','⚓','🪸','🤿','🐟','🦑','🐬','🐙','🦀']
  },
  {
    id: 'fantasy',
    name: '🐉 Fantasy',
    primary:   '#A855F7',
    secondary: '#4C1D95',
    glow:      'rgba(168,85,247,0.35)',
    crest:     '🔮',
    icons: ['🐉','🧪','🧙','⚔️','🛡️','🔮','🦄','🏰','👑','✨']
  },
  {
    id: 'animals',
    name: '🦁 Animals',
    primary:   '#10B981',
    secondary: '#064E3B',
    glow:      'rgba(16,185,129,0.35)',
    crest:     '🐾',
    icons: ['🦁','🐼','🦊','🦉','🐨','🐯','🦋','🦒','🐘','🦓']
  },
  {
    id: 'cyberpunk',
    name: '🤖 Cyberpunk',
    primary:   '#F43F5E',
    secondary: '#18181B',
    glow:      'rgba(244,63,94,0.35)',
    crest:     '⚡',
    icons: ['🤖','🕶️','💾','⚡','🔋','📡','🎮','💻','🦾','🔌']
  },
  {
    id: 'food',
    name: '🍕 Food & Snacks',
    primary:   '#F59E0B',
    secondary: '#78350F',
    glow:      'rgba(245,158,11,0.35)',
    crest:     '🍽️',
    icons: ['🍕','🍩','🌮','🍣','🍔','🧁','🍦','🥨','🍫','🧀']
  },
  {
    id: 'nature',
    name: '🌲 Nature & Forest',
    primary:   '#22C55E',
    secondary: '#14532D',
    glow:      'rgba(34,197,94,0.35)',
    crest:     '🍀',
    icons: ['🌲','🍄','🌰','🍃','🌿','🦔','🦎','🐿️','🌸','🍀']
  },
  {
    id: 'retro80s',
    name: '🕹️ Retro 80s',
    primary:   '#EC4899',
    secondary: '#312E81',
    glow:      'rgba(236,72,153,0.35)',
    crest:     '🕹️',
    icons: ['📼','🕹️','📻','👾','🎸','🎀','💿','🎆','🏆','🎪']
  },
  {
    id: 'sports',
    name: '🏆 Sports',
    primary:   '#F97316',
    secondary: '#15803D',
    glow:      'rgba(249,115,22,0.35)',
    crest:     '🏅',
    icons: ['🏀','⚽','🎾','🏆','🏈','⚾','🥊','🏊','🚴','🏋️']
  },
  {
    id: 'travel',
    name: '✈️ Travel & Landmarks',
    primary:   '#3B82F6',
    secondary: '#1E3A8A',
    glow:      'rgba(59,130,246,0.35)',
    crest:     '🗺️',
    icons: ['🗼','🏛️','🗽','✈️','🗺️','🌍','🏝️','🛳️','🏔️','🎡']
  },
  {
    id: 'egyptian',
    name: '🏺 Egyptian',
    primary:   '#EAB308',
    secondary: '#713F12',
    glow:      'rgba(234,179,8,0.35)',
    crest:     '𓂀',
    icons: ['🏺','🐍','🦂','💎','🔱','👁️','🪬','⚱️','🌾','🐈']
  },
  {
    id: 'medieval',
    name: '⚔️ Medieval',
    primary:   '#64748B',
    secondary: '#881337',
    glow:      'rgba(100,116,139,0.35)',
    crest:     '⚜️',
    icons: ['⚔️','🏰','🛡️','🏹','🔥','👑','⚜️','🪖','🐴','🎠']
  },
  {
    id: 'music',
    name: '🎵 Music',
    primary:   '#FBBF24',
    secondary: '#27272A',
    glow:      'rgba(251,191,36,0.35)',
    crest:     '🎵',
    icons: ['🎸','🎷','💿','🎼','🥁','🎻','🎺','🪗','🎹','🎵']
  },
  {
    id: 'prehistoric',
    name: '🦕 Prehistoric',
    primary:   '#84CC16',
    secondary: '#365314',
    glow:      'rgba(132,204,22,0.35)',
    crest:     '🦴',
    icons: ['🦕','🦖','🌋','🦴','🐾','🪨','🧬','⛏️','🌿','🦣']
  },
  {
    id: 'superheroes',
    name: '🦸 Superheroes',
    primary:   '#EF4444',
    secondary: '#1E40AF',
    glow:      'rgba(239,68,68,0.35)',
    crest:     '⚡',
    icons: ['🦸','🦹','⚡','🌟','💥','🎭','🔱','👊','🛡️','🦋']
  },
  {
    id: 'weather',
    name: '🌈 Weather',
    primary:   '#38BDF8',
    secondary: '#334155',
    glow:      'rgba(56,189,248,0.35)',
    crest:     '🌤️',
    icons: ['⚡','🌈','❄️','☀️','🌪️','🌧️','🌊','⛄','☁️','🌤️']
  },
  {
    id: 'vehicles',
    name: '🏎️ Vehicles',
    primary:   '#DC2626',
    secondary: '#111827',
    glow:      'rgba(220,38,38,0.35)',
    crest:     '🚦',
    icons: ['🏎️','🚁','🚂','⛵','🛻','🏍️','🚒','🛥️','🚜','🚀']
  },
  {
    id: 'artstudio',
    name: '🎨 Art Studio',
    primary:   '#C084FC',
    secondary: '#4A044E',
    glow:      'rgba(192,132,252,0.35)',
    crest:     '🎨',
    icons: ['🎨','🖌️','🖼️','✏️','🎭','📐','🖍️','🪡','🎪','🏺']
  },
  {
    id: 'spooky',
    name: '👻 Spooky / Halloween',
    primary:   '#F97316',
    secondary: '#18181B',
    glow:      'rgba(249,115,22,0.35)',
    crest:     '🎃',
    icons: ['👻','🎃','🦇','💀','🕷️','🌙','🧟','⚰️','🔮','🕯️']
  },
  {
    id: 'jungle',
    name: '🦜 Jungle Canopy',
    primary:   '#15803D',
    secondary: '#022C22',
    glow:      'rgba(21,128,61,0.35)',
    crest:     '🌴',
    icons: ['🦜','🐯','🐒','🦎','🦋','🌺','🐊','🦁','🍌','🦧']
  }
];

// ══════════════════════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════════════════════
let gameState      = 'idle';  // idle | playing | paused | victory
let currentThemeId = 'space';
let currentCardCount = 16;

let flippedCards   = [];
let locked         = false;   // blocks clicks during mismatch delay

let timerInterval  = null;
let startTimestamp = null;    // Date.now() when timer resumed
let elapsed        = 0;       // total ms accumulated (survives pauses)

let moves          = 0;
let pairsLeft      = 0;
let totalPairs     = 0;

let isMuted        = false;
let audioCtx       = null;

// ══════════════════════════════════════════════════════════════
// DOM REFS
// ══════════════════════════════════════════════════════════════
const $ = id => document.getElementById(id);

const dom = {
  timerDisplay:  $('timer-display'),
  movesDisplay:  $('moves-display'),
  pairsDisplay:  $('pairs-display'),
  bestDisplay:   $('best-display'),
  themeSelect:   $('theme-select'),
  btnStart:      $('btn-start'),
  btnPause:      $('btn-pause'),
  btnReset:      $('btn-reset'),
  btnMute:       $('btn-mute'),
  muteIcon:      $('mute-icon'),
  gameGrid:      $('game-grid'),
  pauseOverlay:  $('pause-overlay'),
  modalBackdrop: $('modal-backdrop'),
  victoryEmoji:  $('victory-emoji'),
  victoryTime:   $('victory-time'),
  victoryMoves:  $('victory-moves'),
  victoryPairs:  $('victory-pairs'),
  victoryNewBest:$('victory-new-best'),
  stars:         ['star-1','star-2','star-3'].map($),
  btnPlayAgain:  $('btn-play-again'),
  confettiCanvas:$('confetti-canvas'),
  ambientGlow:   $('ambient-glow'),
  size14:        $('size-14'),
  size16:        $('size-16'),
  size20:        $('size-20'),
};

// ══════════════════════════════════════════════════════════════
// AUDIO — Web Audio API (lazy context, no external files)
// ══════════════════════════════════════════════════════════════
function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playTone({ type = 'sine', freq = 440, freq2 = null, volume = 0.28,
                    duration = 0.12, delay = 0 } = {}) {
  if (isMuted) return;
  try {
    const ctx = getAudioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const t = ctx.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (freq2) {
      osc.frequency.exponentialRampToValueAtTime(freq2, t + duration * 0.75);
    }
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.start(t);
    osc.stop(t + duration + 0.01);
  } catch (_) { /* audio may be unavailable */ }
}

function playFlip() {
  playTone({ freq: 660, freq2: 880, duration: 0.09, volume: 0.18 });
}

function playMatch() {
  playTone({ freq: 523, duration: 0.13, volume: 0.28 });
  playTone({ freq: 659, delay: 0.11, duration: 0.16, volume: 0.25 });
  playTone({ freq: 784, delay: 0.22, duration: 0.22, volume: 0.22 });
}

function playMismatch() {
  playTone({ type: 'sawtooth', freq: 220, freq2: 100, duration: 0.22, volume: 0.14 });
}

// ══════════════════════════════════════════════════════════════
// LAYOUT — compute optimal card size to fill viewport
// ══════════════════════════════════════════════════════════════
function calculateLayout() {
  const hud   = $('hud');
  const ctrl  = $('controls-bar');
  const cols  = currentCardCount === 20 ? 5 : 4;
  const rows  = Math.ceil(currentCardCount / cols);
  const gap   = window.innerWidth <= 480 ? 7 : 10;

  const hudH  = hud.offsetHeight;
  const ctrlH = ctrl.offsetHeight;
  const padV  = window.innerWidth <= 480 ? 16 : 24;

  const availH = window.innerHeight - hudH - ctrlH - padV;
  const availW = Math.min(720, window.innerWidth - (window.innerWidth <= 480 ? 20 : 32));

  const maxCardH = Math.floor((availH - gap * (rows - 1)) / rows);
  const maxCardW = Math.floor((availW - gap * (cols - 1)) / cols);

  // Clamp: never exceed 180px, never go below 52px
  const size = Math.max(52, Math.min(maxCardH, maxCardW, 180));

  const root = document.documentElement;
  root.style.setProperty('--card-size', size + 'px');
  root.style.setProperty('--grid-cols', cols);
  root.style.setProperty('--grid-gap',  gap + 'px');

  // Snap grid max-width to actual card layout
  const gridW = cols * size + (cols - 1) * gap;
  dom.gameGrid.style.maxWidth = gridW + 'px';
}

// ══════════════════════════════════════════════════════════════
// THEME APPLICATION
// ══════════════════════════════════════════════════════════════
function getTheme(id) {
  return THEMES.find(t => t.id === id) || THEMES[0];
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty('--theme-primary',   theme.primary);
  root.style.setProperty('--theme-secondary', theme.secondary);
  root.style.setProperty('--theme-glow',      theme.glow);
}

// ══════════════════════════════════════════════════════════════
// FISHER-YATES SHUFFLE
// ══════════════════════════════════════════════════════════════
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck(theme, count) {
  const pairs = count / 2;
  const icons = theme.icons.slice(0, pairs);
  return shuffle([...icons, ...icons]);
}

// ══════════════════════════════════════════════════════════════
// CARD RENDERING
// ══════════════════════════════════════════════════════════════
function createCardEl(icon, index, theme) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.icon = icon;
  card.id = `card-${index}`;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'Memory card — face down');
  card.setAttribute('tabindex', '0');

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front">
        <div class="card-shimmer"></div>
        <span class="theme-crest" aria-hidden="true">${theme.crest}</span>
      </div>
      <div class="card-back">
        <span class="card-icon" aria-hidden="true">${icon}</span>
      </div>
    </div>`;

  card.addEventListener('click', () => onCardClick(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onCardClick(card);
    }
  });
  return card;
}

function renderGrid(deck, theme) {
  dom.gameGrid.innerHTML = '';
  deck.forEach((icon, i) => {
    dom.gameGrid.appendChild(createCardEl(icon, i, theme));
  });
}

// ══════════════════════════════════════════════════════════════
// GAME INITIALIZATION
// ══════════════════════════════════════════════════════════════
function startGame() {
  // Reset state
  flippedCards  = [];
  locked        = false;
  moves         = 0;
  elapsed       = 0;
  startTimestamp = null;

  const theme   = getTheme(currentThemeId);
  totalPairs    = currentCardCount / 2;
  pairsLeft     = totalPairs;

  applyTheme(theme);
  calculateLayout();

  const deck = buildDeck(theme, currentCardCount);
  renderGrid(deck, theme);

  gameState = 'playing';
  setButtonState('playing');
  updateHUD();
  startTimer();
}

function resetGame() {
  stopTimer();
  flippedCards  = [];
  locked        = false;
  moves         = 0;
  elapsed       = 0;
  pairsLeft     = 0;
  totalPairs    = 0;
  gameState     = 'idle';

  setButtonState('idle');
  updateHUD();
  showIdleState();
  hidePauseOverlay();
  dom.modalBackdrop.classList.add('hidden');
}

function showIdleState() {
  const theme = getTheme(currentThemeId);
  dom.gameGrid.innerHTML = `
    <div class="idle-state" id="idle-state">
      <div class="idle-shimmer" aria-hidden="true"></div>
      <div class="idle-icon" aria-hidden="true">${theme.crest}</div>
      <h1 class="idle-title">Memory Match</h1>
      <p class="idle-sub">Pick a theme &amp; grid size, then hit <strong>Start</strong></p>
      <div class="idle-chips" aria-hidden="true">
        <span class="idle-chip">20 Themes</span>
        <span class="idle-chip">3 Grid Sizes</span>
        <span class="idle-chip">High Scores</span>
      </div>
    </div>`;
  // Reset grid columns/gap for idle state
  const root = document.documentElement;
  root.style.setProperty('--grid-cols', '1');
  dom.gameGrid.style.maxWidth = '100%';
}

// ══════════════════════════════════════════════════════════════
// CARD CLICK HANDLER
// ══════════════════════════════════════════════════════════════
function onCardClick(cardEl) {
  if (gameState !== 'playing') return;
  if (locked) return;
  if (cardEl.classList.contains('flipped')) return;
  if (cardEl.classList.contains('matched')) return;
  if (flippedCards.length >= 2) return;

  // Flip card face up
  cardEl.classList.add('flipped');
  cardEl.setAttribute('aria-label', `Memory card — ${cardEl.dataset.icon}`);
  flippedCards.push(cardEl);
  playFlip();

  if (flippedCards.length === 2) {
    locked = true;
    moves++;
    updateHUD();
    evaluateMatch();
  }
}

function evaluateMatch() {
  const [a, b] = flippedCards;
  if (a.dataset.icon === b.dataset.icon) {
    handleMatch(a, b);
  } else {
    handleMismatch(a, b);
  }
}

// ── Match ────────────────────────────────────────────────────
function handleMatch(a, b) {
  playMatch();

  // Brief pause so the flip animation completes before locking
  setTimeout(() => {
    a.classList.add('matched', 'match-pop');
    b.classList.add('matched', 'match-pop');
    a.setAttribute('aria-label', `Matched — ${a.dataset.icon}`);
    b.setAttribute('aria-label', `Matched — ${b.dataset.icon}`);

    // Remove pop class after animation
    setTimeout(() => {
      a.classList.remove('match-pop');
      b.classList.remove('match-pop');
    }, 450);

    pairsLeft--;
    updateHUD();
    flippedCards = [];
    locked = false;

    if (pairsLeft === 0) onVictory();
  }, 280);
}

// ── Mismatch ─────────────────────────────────────────────────
function handleMismatch(a, b) {
  playMismatch();

  a.classList.add('mismatched');
  b.classList.add('mismatched');

  setTimeout(() => {
    // Flip back
    a.classList.remove('mismatched', 'flipped');
    b.classList.remove('mismatched', 'flipped');
    a.setAttribute('aria-label', 'Memory card — face down');
    b.setAttribute('aria-label', 'Memory card — face down');

    flippedCards = [];
    locked = false;
  }, 950); // 800ms display + 150ms buffer
}

// ══════════════════════════════════════════════════════════════
// TIMER
// ══════════════════════════════════════════════════════════════
function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  startTimestamp = Date.now();
  timerInterval = setInterval(tickTimer, 500);
}

function pauseTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (startTimestamp !== null) {
    elapsed += Date.now() - startTimestamp;
    startTimestamp = null;
  }
}

function resumeTimer() {
  startTimestamp = Date.now();
  timerInterval = setInterval(tickTimer, 500);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (startTimestamp !== null) {
    elapsed += Date.now() - startTimestamp;
    startTimestamp = null;
  }
}

function tickTimer() {
  const total = elapsed + (Date.now() - startTimestamp);
  dom.timerDisplay.textContent = formatTime(total);
}

function formatTime(ms) {
  const totalSec = Math.floor(ms / 1000);
  const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

// ══════════════════════════════════════════════════════════════
// PAUSE / RESUME
// ══════════════════════════════════════════════════════════════
function togglePause() {
  if (gameState === 'playing') {
    gameState = 'paused';
    pauseTimer();
    showPauseOverlay();
    dom.btnPause.textContent = '▶ Resume';
  } else if (gameState === 'paused') {
    gameState = 'playing';
    resumeTimer();
    hidePauseOverlay();
    dom.btnPause.textContent = '⏸ Pause';
  }
}

function showPauseOverlay() {
  dom.pauseOverlay.classList.remove('hidden');
}

function hidePauseOverlay() {
  dom.pauseOverlay.classList.add('hidden');
  dom.btnPause.textContent = '⏸ Pause';
}

// ══════════════════════════════════════════════════════════════
// HUD UPDATES
// ══════════════════════════════════════════════════════════════
function updateHUD() {
  // Timer is updated by tickTimer; we just sync on state changes
  if (gameState !== 'playing' && gameState !== 'paused') {
    dom.timerDisplay.textContent = '00:00';
  }

  dom.movesDisplay.textContent = moves;

  if (gameState === 'idle') {
    dom.pairsDisplay.textContent = '—';
  } else {
    dom.pairsDisplay.textContent = `${pairsLeft} / ${totalPairs}`;
  }

  // Best record for current card count
  const rec = getBestRecord(currentCardCount);
  if (rec) {
    dom.bestDisplay.textContent = `${formatTime(rec.time)} / ${rec.moves}m`;
  } else {
    dom.bestDisplay.textContent = '—';
  }
}

// ══════════════════════════════════════════════════════════════
// LOCAL STORAGE — Records
// ══════════════════════════════════════════════════════════════
const STORAGE_KEY = 'memory_match_records';

function loadRecords() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (_) { return {}; }
}

function saveRecords(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (_) {}
}

function getBestRecord(cardCount) {
  const all = loadRecords();
  return all[`${cardCount}_cards`] || null;
}

/**
 * @returns {boolean} true if this is a new best record
 */
function saveBestRecord(cardCount, timeMs, movesCount) {
  const all = loadRecords();
  const key = `${cardCount}_cards`;
  const prev = all[key];

  const isNewBest = !prev || timeMs < prev.time ||
                    (timeMs === prev.time && movesCount < prev.moves);

  if (isNewBest) {
    all[key] = { time: timeMs, moves: movesCount };
    saveRecords(all);
  }
  return isNewBest;
}

// ══════════════════════════════════════════════════════════════
// VICTORY
// ══════════════════════════════════════════════════════════════
function onVictory() {
  stopTimer();
  gameState = 'victory';
  setButtonState('idle');

  const finalTime  = elapsed;
  const starCount  = calculateStars(moves, totalPairs);
  const isNewBest  = saveBestRecord(currentCardCount, finalTime, moves);

  // Small delay so last match animation can settle
  setTimeout(() => {
    showVictoryModal(finalTime, moves, totalPairs, starCount, isNewBest);
    launchConfetti();
  }, 550);
}

function calculateStars(movesCount, pairs) {
  if (movesCount <= pairs + 2)    return 3; // near-perfect
  if (movesCount <= pairs * 2)    return 2; // decent
  return 1;                                  // could do better
}

function showVictoryModal(timeMs, movesCount, pairs, stars, isNewBest) {
  dom.victoryTime.textContent  = formatTime(timeMs);
  dom.victoryMoves.textContent = movesCount;
  dom.victoryPairs.textContent = pairs;

  // Stars
  dom.stars.forEach((s, i) => {
    s.className = 'star';               // reset
    s.style.transform = 'scale(0)';
  });

  dom.stars.forEach((s, i) => {
    if (i < stars) {
      s.classList.add('lit');
    }
    // Trigger spring-in animation with stagger
    setTimeout(() => {
      s.classList.add('star-in');
    }, 300 + i * 160);
  });

  // New best badge
  if (isNewBest) {
    dom.victoryNewBest.classList.remove('hidden');
    dom.victoryEmoji.textContent = '🏆';
  } else {
    dom.victoryNewBest.classList.add('hidden');
    dom.victoryEmoji.textContent = '🎉';
  }

  dom.modalBackdrop.classList.remove('hidden');
  dom.btnPlayAgain.focus();

  updateHUD(); // refresh best score display
}

// ══════════════════════════════════════════════════════════════
// CONFETTI ENGINE — canvas-based, theme-colored
// ══════════════════════════════════════════════════════════════
function launchConfetti() {
  const canvas = dom.confettiCanvas;
  const W = window.innerWidth;
  const H = window.innerHeight;
  canvas.width  = W;
  canvas.height = H;
  canvas.style.display = 'block';

  const ctx    = canvas.getContext('2d');
  const theme  = getTheme(currentThemeId);
  const colors = [theme.primary, '#FFFFFF', '#FBBF24', '#F0F0F0',
                  theme.primary + 'BB'];

  // Create burst particles
  const PARTICLE_COUNT = 140;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
    x: W * (0.2 + Math.random() * 0.6),
    y: H * 0.45,
    vx: (Math.random() - 0.5) * 14,
    vy: -(Math.random() * 10 + 4),
    w:  Math.random() * 10 + 4,
    h:  Math.random() * 6  + 3,
    rotation:      Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 16,
    color: colors[Math.floor(Math.random() * colors.length)],
    opacity:  1,
    gravity: 0.28 + Math.random() * 0.18,
    shape: Math.random() > 0.5 ? 'rect' : 'circle',
  }));

  let rafId;

  function animate() {
    ctx.clearRect(0, 0, W, H);
    let anyAlive = false;

    for (const p of particles) {
      if (p.opacity <= 0) continue;
      anyAlive = true;

      p.x  += p.vx;
      p.vy += p.gravity;
      p.y  += p.vy;
      p.rotation += p.rotationSpeed;

      // Fade out once past 65% of screen height
      if (p.y > H * 0.65) p.opacity -= 0.022;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }

      ctx.restore();
    }

    if (anyAlive) {
      rafId = requestAnimationFrame(animate);
    } else {
      canvas.style.display = 'none';
    }
  }

  rafId = requestAnimationFrame(animate);
}

// ══════════════════════════════════════════════════════════════
// UI STATE MANAGEMENT
// ══════════════════════════════════════════════════════════════
function setButtonState(state) {
  switch (state) {
    case 'playing':
      dom.btnStart.disabled = true;
      dom.btnPause.disabled = false;
      dom.btnPause.textContent = '⏸ Pause';
      break;
    case 'idle':
    default:
      dom.btnStart.disabled = false;
      dom.btnPause.disabled = true;
      dom.btnPause.textContent = '⏸ Pause';
      break;
  }
}

function setSizeActive(size) {
  [14, 16, 20].forEach(n => {
    const btn = $(`size-${n}`);
    const active = n === size;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });
}

// ══════════════════════════════════════════════════════════════
// POPULATION OF THEME SELECT
// ══════════════════════════════════════════════════════════════
function populateThemeSelect() {
  dom.themeSelect.innerHTML = '';
  THEMES.forEach(theme => {
    const opt = document.createElement('option');
    opt.value       = theme.id;
    opt.textContent = theme.name;
    dom.themeSelect.appendChild(opt);
  });
  dom.themeSelect.value = currentThemeId;
}

// ══════════════════════════════════════════════════════════════
// EVENT LISTENERS
// ══════════════════════════════════════════════════════════════
function bindEvents() {
  // Start
  dom.btnStart.addEventListener('click', () => {
    dom.modalBackdrop.classList.add('hidden');
    hidePauseOverlay();
    startGame();
  });

  // Pause / Resume
  dom.btnPause.addEventListener('click', togglePause);

  // Reset
  dom.btnReset.addEventListener('click', resetGame);

  // Play Again (victory modal)
  dom.btnPlayAgain.addEventListener('click', () => {
    dom.modalBackdrop.classList.add('hidden');
    startGame();
  });

  // Theme change
  dom.themeSelect.addEventListener('change', e => {
    currentThemeId = e.target.value;
    const theme = getTheme(currentThemeId);
    applyTheme(theme);
    // Update idle state icon if idle
    if (gameState === 'idle') showIdleState();
  });

  // Deck size buttons
  [14, 16, 20].forEach(size => {
    $(`size-${size}`).addEventListener('click', () => {
      if (currentCardCount === size) return;
      currentCardCount = size;
      setSizeActive(size);
      if (gameState === 'idle') updateHUD();
    });
  });

  // Mute toggle
  dom.btnMute.addEventListener('click', () => {
    isMuted = !isMuted;
    dom.muteIcon.textContent  = isMuted ? '🔇' : '🔊';
    dom.btnMute.setAttribute('aria-pressed', isMuted);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    // Space/Enter on victory modal → play again
    if (gameState === 'victory' &&
        !dom.modalBackdrop.classList.contains('hidden') &&
        (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      dom.btnPlayAgain.click();
      return;
    }

    // P — pause/resume
    if (e.key === 'p' || e.key === 'P') {
      if (gameState === 'playing' || gameState === 'paused') {
        togglePause();
      }
    }

    // R — reset
    if (e.key === 'r' || e.key === 'R') {
      resetGame();
    }
  });

  // Responsive recalculate on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (gameState === 'playing' || gameState === 'paused') {
        calculateLayout();
      }
    }, 150);
  });
}

// ══════════════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════════════
function init() {
  // Apply default theme
  const defaultTheme = getTheme(currentThemeId);
  applyTheme(defaultTheme);

  // Populate controls
  populateThemeSelect();
  setSizeActive(currentCardCount);

  // Initial HUD
  updateHUD();

  // Bind all events
  bindEvents();

  // Show idle state splash
  showIdleState();
  setButtonState('idle');
}

// Boot
init();
