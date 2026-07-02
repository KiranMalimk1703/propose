/* =============================================
   ROMANTIC PROPOSAL WEBSITE — MAIN APP LOGIC
   ============================================= */

// ---- State ----
let currentSection = 'section-landing';
let typewriterDone  = false;
let musicPlaying    = false;

// ---- DOM References ----
const sections       = document.querySelectorAll('.section');
const audioBtn       = document.getElementById('audio-btn');
const audioIcon      = document.getElementById('audio-icon');
const musicWidget    = document.getElementById('music-widget');
const bgMusic        = document.getElementById('bg-music');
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
function playMusic() {
  if (musicPlaying) return;
  bgMusic.volume = 0.5;
  bgMusic.play().then(() => {
    audioIcon.textContent = '⏸';
    musicWidget.classList.add('playing');
    musicPlaying = true;
  }).catch(() => {
    // Autoplay blocked — user will try again via button
  });
}

function pauseMusic() {
  if (!musicPlaying) return;
  bgMusic.pause();
  audioIcon.textContent = '▶';
  musicWidget.classList.remove('playing');
  musicPlaying = false;
}

function toggleMusic() {
  if (musicPlaying) {
    pauseMusic();
  } else {
    playMusic();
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
  playMusic();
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
  playMusic();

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

// ============================================
//  LIGHTBOX — click / touch image to open card
// ============================================
(function () {
  const lightbox   = document.getElementById('lightbox');
  const lbBackdrop = document.getElementById('lb-backdrop');
  const lbCard     = document.getElementById('lb-card');
  const lbClose    = document.getElementById('lb-close');
  const lbImg      = document.getElementById('lb-img');
  const lbCaption  = document.getElementById('lb-caption');

  function openLightbox(src, alt, caption) {
    lbImg.src        = src;
    lbImg.alt        = alt || '';
    lbCaption.textContent = caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    // Clear src after animation to free memory
    setTimeout(() => { lbImg.src = ''; }, 400);
  }

  // --- Wire up every gallery item ---
  document.querySelectorAll('.gallery-item').forEach(item => {
    const img     = item.querySelector('.gallery-placeholder img');
    const caption = item.querySelector('.gallery-caption');

    item.addEventListener('click', () => {
      if (!img || img.style.display === 'none') return; // no real image loaded
      openLightbox(img.src, img.alt, caption ? caption.textContent : '');
    });

    // Touch highlight on mobile
    item.addEventListener('touchstart', () => {
      item.style.transform = 'scale(0.97)';
    }, { passive: true });
    item.addEventListener('touchend', () => {
      item.style.transform = '';
    }, { passive: true });
  });

  // --- Close actions ---
  lbClose.addEventListener('click',   closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });

  // Swipe down on mobile to close
  let touchStartY = 0;
  lbCard.addEventListener('touchstart', e => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  lbCard.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].clientY - touchStartY;
    if (delta > 80) closeLightbox(); // swipe down 80px = close
  }, { passive: true });
})();

// ============================================
//  RUNAWAY "Need Some Time" BUTTON
// ============================================
(function () {
  const btn     = document.getElementById('maybe-btn');
  const section = document.getElementById('section-proposal');
  let   escapes = 0;
  let   placed  = false;

  // Place the button at its natural position once the proposal section becomes active
  function placeBtn() {
    if (placed) return;
    const r = btn.getBoundingClientRect();
    btn.style.left = r.left + 'px';
    btn.style.top  = r.top  + 'px';
    btn.style.width = r.width + 'px';
    placed = true;

    // Shake tease on first show
    setTimeout(() => {
      btn.classList.add('shake');
      btn.addEventListener('animationend', () => btn.classList.remove('shake'), { once: true });
    }, 700);
  }

  // Watch for section-proposal becoming active
  const observer = new MutationObserver(() => {
    if (section.classList.contains('active')) placeBtn();
  });
  observer.observe(section, { attributes: true, attributeFilter: ['class'] });

  // --- Core dodge logic ---
  function dodge(cursorX, cursorY) {
    const vw    = window.innerWidth;
    const vh    = window.innerHeight;
    const bw    = btn.offsetWidth;
    const bh    = btn.offsetHeight;
    const pad   = 20; // min distance from screen edge

    // Current button center
    const cx = parseFloat(btn.style.left) + bw / 2;
    const cy = parseFloat(btn.style.top)  + bh / 2;

    // Vector away from cursor
    let dx = cx - cursorX;
    let dy = cy - cursorY;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;

    // Flee distance — bigger as escapes grow (caps at 280px)
    const flee = Math.min(140 + escapes * 18, 280);
    dx = (dx / dist) * flee;
    dy = (dy / dist) * flee;

    // Add a little random wobble so it never goes the same way twice
    dx += (Math.random() - 0.5) * 80;
    dy += (Math.random() - 0.5) * 80;

    let newX = parseFloat(btn.style.left) + dx;
    let newY = parseFloat(btn.style.top)  + dy;

    // Clamp inside viewport
    newX = Math.max(pad, Math.min(vw - bw - pad, newX));
    newY = Math.max(pad, Math.min(vh - bh - pad, newY));

    btn.style.left = newX + 'px';
    btn.style.top  = newY + 'px';

    escapes++;

    // After 5 escapes, shrink button text to tease
    if (escapes === 5)  btn.textContent = '😅 Maybe…';
    if (escapes === 10) btn.textContent = '🏃 Nope!';
    if (escapes === 15) btn.textContent = '😂 Run!';
  }

  // Mouse hover dodge
  btn.addEventListener('mouseenter', e => dodge(e.clientX, e.clientY));
  btn.addEventListener('mousemove',  e => {
    const r   = btn.getBoundingClientRect();
    const cx  = r.left + r.width  / 2;
    const cy  = r.top  + r.height / 2;
    const dx  = e.clientX - cx;
    const dy  = e.clientY - cy;
    if (Math.sqrt(dx*dx + dy*dy) < 55) dodge(e.clientX, e.clientY);
  });

  // Mobile: dodge on touch
  btn.addEventListener('touchstart', e => {
    e.preventDefault();
    const t = e.touches[0];
    dodge(t.clientX, t.clientY);
  }, { passive: false });
})();
