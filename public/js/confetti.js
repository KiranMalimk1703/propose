/* =============================================
   CONFETTI + FIREWORKS for the "Yes" screen
   ============================================= */

let confettiInterval = null;
let fireworkInterval = null;

function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let pieces  = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // Romantic confetti colors
  const colors = [
    '#f8b4cc', '#e06c8a', '#c9a8e8', '#9b72cf',
    '#ffffff', '#ffd6e7', '#d4a5f5', '#ffb3cb',
    '#ff6b9d', '#c44dff'
  ];

  const shapes = ['circle', 'heart', 'star'];

  function randomPiece() {
    return {
      x:        Math.random() * canvas.width,
      y:        -20,
      size:     Math.random() * 10 + 5,
      color:    colors[Math.floor(Math.random() * colors.length)],
      shape:    shapes[Math.floor(Math.random() * shapes.length)],
      speedY:   Math.random() * 4 + 2,
      speedX:   (Math.random() - 0.5) * 3,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2,
      opacity:  1,
      wobble:   Math.random() * Math.PI * 2,
      wobbleAmp:Math.random() * 1.5
    };
  }

  // Spawn burst
  function spawnBurst(count = 8) {
    for (let i = 0; i < count; i++) {
      pieces.push(randomPiece());
    }
  }

  // Initial burst
  for (let i = 0; i < 80; i++) {
    const p = randomPiece();
    p.y     = Math.random() * canvas.height * 0.6;
    pieces.push(p);
  }

  // Keep spawning for a while
  confettiInterval = setInterval(() => spawnBurst(6), 300);
  setTimeout(() => {
    clearInterval(confettiInterval);
  }, 6000);

  // Firework particles
  let fireworks = [];

  function launchFirework() {
    const cx   = Math.random() * canvas.width;
    const cy   = Math.random() * canvas.height * 0.5;
    const count = 28;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i;
      const speed = Math.random() * 5 + 2;
      fireworks.push({
        x:  cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color:   colors[Math.floor(Math.random() * colors.length)],
        life:    1,
        decay:   Math.random() * 0.02 + 0.015,
        size:    Math.random() * 4 + 2
      });
    }
  }

  fireworkInterval = setInterval(launchFirework, 800);
  setTimeout(() => clearInterval(fireworkInterval), 7000);

  // ---- Draw Functions ----
  function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.25);
    ctx.bezierCurveTo(x - size, y - size, x - size, y + size * 0.5, x, y + size);
    ctx.bezierCurveTo(x + size, y + size * 0.5, x + size, y - size, x, y - size * 0.25);
    ctx.closePath();
    ctx.fill();
  }

  function drawStar(ctx, x, y, size) {
    const spikes  = 5;
    const outerR  = size;
    const innerR  = size * 0.4;
    let   rot     = (Math.PI / 2) * 3;
    const step    = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(x, y - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(
        x + Math.cos(rot) * outerR,
        y + Math.sin(rot) * outerR
      );
      rot += step;
      ctx.lineTo(
        x + Math.cos(rot) * innerR,
        y + Math.sin(rot) * innerR
      );
      rot += step;
    }
    ctx.lineTo(x, y - outerR);
    ctx.closePath();
    ctx.fill();
  }

  // ---- Animation Loop ----
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw confetti
    pieces.forEach((p, i) => {
      p.y      += p.speedY;
      p.x      += p.speedX + Math.sin(p.wobble) * p.wobbleAmp;
      p.wobble += 0.04;
      p.rotation += p.rotSpeed;
      p.opacity  -= 0.003;

      if (p.opacity <= 0 || p.y > canvas.height + 20) {
        pieces.splice(i, 1);
        return;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle   = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'heart') {
        drawHeart(ctx, 0, 0, p.size * 0.6);
      } else {
        drawStar(ctx, 0, 0, p.size * 0.7);
      }

      ctx.restore();
    });

    // Draw firework trails
    fireworks.forEach((fw, i) => {
      fw.x    += fw.vx;
      fw.y    += fw.vy;
      fw.vy   += 0.06;  // gravity
      fw.life -= fw.decay;
      fw.vx   *= 0.98;

      if (fw.life <= 0) {
        fireworks.splice(i, 1);
        return;
      }

      ctx.save();
      ctx.globalAlpha = fw.life;
      ctx.fillStyle   = fw.color;
      ctx.beginPath();
      ctx.arc(fw.x, fw.y, fw.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }

  animate();
}
