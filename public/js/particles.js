/* =============================================
   FLOATING PARTICLES — Hearts & Petals
   ============================================= */

function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  // Particle emojis (hearts & petals)
  const symbols = ['💗', '🌸', '✨', '💕', '❤️', '🌷', '💖'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  // Create particles
  function createParticle() {
    return {
      x:      Math.random() * W,
      y:      H + 30,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      size:   Math.random() * 14 + 10,       // 10–24px
      speedY: -(Math.random() * 1.2 + 0.5),  // float upward
      speedX: (Math.random() - 0.5) * 0.8,   // slight drift
      opacity: Math.random() * 0.5 + 0.2,    // 0.2–0.7
      wobble:  Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03
    };
  }

  // Seed initial particles spread across screen
  for (let i = 0; i < 22; i++) {
    const p  = createParticle();
    p.y      = Math.random() * H;  // start anywhere vertically
    p.opacity = Math.random() * 0.35 + 0.1;
    particles.push(p);
  }

  // Spawn rate: new particle every N ms
  setInterval(() => {
    if (particles.length < 40) particles.push(createParticle());
  }, 1200);

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach((p, i) => {
      // Update
      p.y        += p.speedY;
      p.x        += p.speedX + Math.sin(p.wobble) * 0.5;
      p.wobble   += p.wobbleSpeed;
      p.rotation += p.rotSpeed;

      // Remove if off screen
      if (p.y < -40) {
        particles.splice(i, 1);
        return;
      }

      // Draw
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.font        = `${p.size}px serif`;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillText(p.symbol, -p.size / 2, p.size / 2);
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }

  draw();
}
