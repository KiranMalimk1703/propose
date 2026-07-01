/* =============================================
   ROMANTIC PROPOSAL WEBSITE — MAIN APP LOGIC
   ============================================= */

// ---- State ----
let currentSection = 'section-landing';
let typewriterDone  = false;
let musicPlaying    = false;

// ---- DOM References ----
const sections    = document.querySelectorAll('.section');
const audioBtn    = document.getElementById('audio-btn');
const bgMusic     = document.getElementById('bg-music');
const openBtn     = document.getElementById('open-heart-btn');
const continueBtn = document.getElementById('continue-btn');
const proposalBtn = document.getElementById('proposal-btn');
const yesBtn      = document.getElementById('yes-btn');
const maybeBtn    = document.getElementById('maybe-btn');
const nameInput   = document.getElementById('name-input');

// ---- Love Letter Text ----
const letterText = [
  'From the moment you came into my life,',
  'you\'ve made ordinary days feel special.',
  '',
  'Your smile brings me peace,',
  'your kindness inspires me,',
  'and every moment with you becomes a beautiful memory.',
  '',
  'I don\'t know what the future holds,',
  'but I know I\'d love to experience it with you.'
].join('\n');

// ---- Navigate Between Sections ----
function goToSection(nextId) {
  const current = document.getElementById(currentSection);
  const next    = document.getElementById(nextId);

  if (!next || nextId === currentSection) return;

  current.classList.add('exit');
  current.classList.remove('active');

  setTimeout(() => {
    current.classList.remove('exit');
    next.classList.add('active');
    currentSection = nextId;

    // Scroll section to top on mobile
    next.scrollTop = 0;

    // Trigger section-specific actions
    if (nextId === 'section-letter') startTypewriter();
  }, 420);
}

// ---- Typewriter Animation ----
function startTypewriter() {
  if (typewriterDone) return;

  const display = document.getElementById('typewriter-text');
  const cursor  = document.querySelector('.typewriter-cursor');
  const chars   = letterText.split('');
  let index     = 0;

  cursor.style.display = 'inline';
  display.textContent  = '';

  const speed  = 38; // ms per character
  let interval = setInterval(() => {
    if (index < chars.length) {
      const char = chars[index];
      if (char === '\n') {
        display.innerHTML += '<br/>';
      } else {
        display.appendChild(document.createTextNode(char));
      }
      index++;

      // Auto-scroll letter body
      const body = display.closest('.letter-body');
      if (body) body.scrollTop = body.scrollHeight;
    } else {
      clearInterval(interval);
      typewriterDone = true;

      // Show the continue button after a short pause
      setTimeout(() => {
        cursor.style.display = 'none';
        continueBtn.classList.remove('hidden');
        continueBtn.classList.add('show');
      }, 600);
    }
  }, speed);
}

// ---- Audio Toggle ----
function toggleMusic() {
  if (musicPlaying) {
    bgMusic.pause();
    audioBtn.textContent = '🔇';
    audioBtn.classList.add('muted');
    musicPlaying = false;
  } else {
    bgMusic.volume = 0.35;
    bgMusic.play().catch(() => {
      // Autoplay blocked — user must click again
    });
    audioBtn.textContent = '🎵';
    audioBtn.classList.remove('muted');
    musicPlaying = true;
  }
}

// ---- Save Response to Backend ----
async function saveResponse(answer) {
  const name = nameInput ? nameInput.value.trim() : '';
  try {
    await fetch('/api/response', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ name, answer })
    });
  } catch (err) {
    // Fail silently — don't break the UX
    console.warn('Could not reach server:', err);
  }
}

// ---- YES Handler ----
async function handleYes() {
  yesBtn.disabled   = true;
  maybeBtn.disabled = true;

  await saveResponse('Yes');

  goToSection('section-yes');

  // Start confetti
  setTimeout(() => {
    if (typeof startConfetti === 'function') startConfetti();
  }, 500);

  // Autoplay music on yes
  if (!musicPlaying) {
    bgMusic.volume = 0.35;
    bgMusic.play().catch(() => {});
    audioBtn.textContent = '🎵';
    musicPlaying = true;
  }
}

// ---- MAYBE Handler ----
async function handleMaybe() {
  yesBtn.disabled   = true;
  maybeBtn.disabled = true;

  await saveResponse('Need Some Time');

  goToSection('section-maybe');
}

// ---- Button: "Open My Heart" ----
openBtn.addEventListener('click', () => {
  // Try to start music on first interaction
  bgMusic.volume = 0.35;
  bgMusic.play()
    .then(() => {
      musicPlaying         = true;
      audioBtn.textContent = '🎵';
    })
    .catch(() => {});

  goToSection('section-letter');
});

// ---- Button: "Continue ❤️" ----
continueBtn.addEventListener('click', () => goToSection('section-memories'));

// ---- Button: "Keep Reading 💖" ----
proposalBtn.addEventListener('click', () => goToSection('section-proposal'));

// ---- Proposal Buttons ----
yesBtn.addEventListener('click',   handleYes);
maybeBtn.addEventListener('click', handleMaybe);

// ---- Audio Button ----
audioBtn.addEventListener('click', toggleMusic);

// ---- Keyboard navigation (accessibility) ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    if (currentSection === 'section-landing')  openBtn.click();
    if (currentSection === 'section-memories') proposalBtn.click();
    if (currentSection === 'section-letter' && continueBtn.classList.contains('show')) {
      continueBtn.click();
    }
  }
  if (e.key === 'm' || e.key === 'M') toggleMusic();
});

// ---- On Load ----
window.addEventListener('load', () => {
  // Section-landing is already active via HTML class
  // Initialise particles
  if (typeof initParticles === 'function') initParticles();
});
