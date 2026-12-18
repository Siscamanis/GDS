(function () {
  function initFestiveEffects() {
    if (document.getElementById("snow-container")) return;
    const isMobile = window.innerWidth < 768;

    const style = document.createElement("style");
    style.innerHTML = `
      #snow-container, #fireworks-canvas {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        pointer-events: none; overflow: hidden;
      }
      #fireworks-canvas { z-index: 99997; }
      #snow-container { z-index: 99998; }
      .snowflake {
        position: absolute; top: -30px; color: #ffffff; user-select: none;
        text-shadow: 0 0 5px rgba(255, 255, 255, 0.8);
        animation-name: snow-fall, snow-sway;
        animation-timing-function: linear, ease-in-out;
        animation-iteration-count: infinite, infinite;
      }
      @keyframes snow-fall { 0% { top: -30px; } 100% { top: 105vh; } }
      @keyframes snow-sway {
        0%, 100% { transform: translateX(0px) rotate(0deg); }
        50% { transform: translateX(25px) rotate(180deg); }
      }
      .click-sparkle {
        position: fixed; pointer-events: none; z-index: 99999;
        font-size: 14px; user-select: none;
        animation: sparkle-burst 0.7s ease-out forwards;
      }
      @keyframes sparkle-burst {
        0% { opacity: 1; transform: translate(-50%, -50%) scale(0.5); }
        100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.2) rotate(90deg); }
      }
      #xmas-music-btn {
        position: fixed;
        top: 75px;
        right: 18px;
        left: auto;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: rgba(15, 23, 42, 0.85);
        border: 1.5px solid #ffd700;
        color: #ffd700;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 999999;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
        user-select: none;
      }
    `;
    document.head.appendChild(style);

    const snowContainer = document.createElement("div");
    snowContainer.id = "snow-container";
    document.body.appendChild(snowContainer);

    const crystalShapes = ["❄", "❅", "❆"];
    const totalSnowflakes = isMobile ? 18 : 45;
    for (let i = 0; i < totalSnowflakes; i++) {
      const flake = document.createElement("div");
      flake.className = "snowflake";
      flake.innerText = crystalShapes[Math.floor(Math.random() * crystalShapes.length)];
      flake.style.left = Math.random() * 100 + "vw";
      flake.style.fontSize = (isMobile ? Math.random() * 8 + 9 : Math.random() * 12 + 10) + "px";
      flake.style.opacity = Math.random() * 0.5 + 0.4;
      flake.style.animationDuration = (Math.random() * 6 + 6) + "s, " + (Math.random() * 3 + 2) + "s";
      flake.style.animationDelay = (Math.random() * 5) + "s, 0s";
      snowContainer.appendChild(flake);
    }

    const sparkIcons = ["✨", "✦", "❄", "★"];
    const sparkColors = ["#ffd700", "#ffffff", "#ff6b6b", "#4dd0e1"];
    document.addEventListener("pointerdown", function (e) {
      const count = isMobile ? 5 : 8;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement("div");
        spark.className = "click-sparkle";
        spark.innerText = sparkIcons[Math.floor(Math.random() * sparkIcons.length)];
        spark.style.color = sparkColors[Math.floor(Math.random() * sparkColors.length)];
        spark.style.left = e.clientX + "px";
        spark.style.top = e.clientY + "px";
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 45 + 15;
        spark.style.setProperty("--dx", Math.cos(angle) * distance + "px");
        spark.style.setProperty("--dy", Math.sin(angle) * distance + "px");
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 700);
      }
    });

    const canvas = document.createElement("canvas");
    canvas.id = "fireworks-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let particles = [];
    const fwColors = ["#ff4d4d", "#ffd700", "#00e676", "#40c4ff", "#ea80fc"];
    function createFirework() {
      const x = Math.random() * (canvas.width * 0.8) + canvas.width * 0.1;
      const y = Math.random() * (canvas.height * 0.35) + canvas.height * 0.08;
      const color = fwColors[Math.floor(Math.random() * fwColors.length)];
      const particleCount = isMobile ? 22 : 38;
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const speed = Math.random() * 2.5 + 1;
        particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, alpha: 1, color });
      }
    }
    function animateFireworks() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.alpha -= 0.018;
        if (p.alpha <= 0) { particles.splice(i, 1); }
        else {
          ctx.globalAlpha = p.alpha; ctx.fillStyle = p.color;
          ctx.beginPath(); ctx.arc(p.x, p.y, isMobile ? 1.5 : 2, 0, Math.PI * 2); ctx.fill();
        }
      }
      requestAnimationFrame(animateFireworks);
    }
    animateFireworks();
    setInterval(createFirework, isMobile ? 4500 : 3000);

    const musicBtn = document.createElement("div");
    musicBtn.id = "xmas-music-btn";
    musicBtn.innerText = "🔇";
    document.body.appendChild(musicBtn);

    let audioCtx = null, isPlaying = false, noteIndex = 0, melodyTimer = null;

    const melody = [
      [523.25, 360], [698.46, 360], [698.46, 180], [783.99, 180], [698.46, 180], [659.25, 180],
      [587.33, 360], [587.33, 360], [587.33, 360], [783.99, 360], [783.99, 180], [880.00, 180],
      [783.99, 180], [698.46, 180], [659.25, 360], [523.25, 360], [523.25, 360], [880.00, 360],
      [880.00, 180], [932.33, 180], [880.00, 180], [783.99, 180], [698.46, 360], [587.33, 360],
      [523.25, 180], [523.25, 180], [587.33, 360], [783.99, 360], [659.25, 360], [698.46, 950],
      [523.25, 220], [698.46, 220], [659.25, 220], [587.33, 220], [523.25, 800],
      [523.25, 220], [587.33, 220], [659.25, 220], [587.33, 220], [523.25, 800],
      [587.33, 220], [698.46, 220], [659.25, 220], [587.33, 220], [523.25, 340],
      [587.33, 200], [659.25, 200], [587.33, 200], [523.25, 200], [440.00, 340], [349.23, 800],
      [880.00, 200], [880.00, 200], [880.00, 200], [880.00, 200], [783.99, 200], [698.46, 200], [783.99, 200], [880.00, 620],
      [783.99, 200], [783.99, 200], [783.99, 200], [783.99, 200], [698.46, 200], [659.25, 200], [698.46, 200], [783.99, 620],
      [698.46, 200], [698.46, 200], [698.46, 200], [698.46, 200], [659.25, 200], [587.33, 200], [659.25, 200], [698.46, 520],
      [523.25, 200], [587.33, 200], [659.25, 200], [698.46, 200], [659.25, 200], [587.33, 200], [523.25, 950],
      [659.25, 230], [659.25, 230], [659.25, 460],
      [659.25, 230], [659.25, 230], [659.25, 460],
      [659.25, 230], [783.99, 230], [523.25, 340], [587.33, 140], [659.25, 800],
      [698.46, 230], [698.46, 230], [698.46, 340], [698.46, 140],
      [698.46, 230], [659.25, 230], [659.25, 230], [659.25, 130], [659.25, 130],
      [783.99, 230], [783.99, 230], [698.46, 230], [587.33, 230], [523.25, 950],
      [587.33, 380], [659.25, 160], [587.33, 280], [493.88, 680],
      [587.33, 380], [659.25, 160], [587.33, 280], [493.88, 680],
      [880.00, 480], [880.00, 240], [739.99, 680],
      [783.99, 480], [783.99, 240], [587.33, 720],
      [659.25, 480], [659.25, 240], [783.99, 360], [739.99, 160], [659.25, 280],
      [587.33, 380], [659.25, 160], [587.33, 280], [493.88, 850]
    ];

    function playSoftMusicBoxNote(freq) {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const ringDuration = 1.6;

      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc1.type = "sine";
      osc2.type = "sine";
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);

      const harmGain = audioCtx.createGain();
      harmGain.gain.setValueAtTime(0.14, now);
      osc2.connect(harmGain);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.07, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + ringDuration);

      osc1.connect(gain);
      harmGain.connect(gain);
      gain.connect(audioCtx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + ringDuration);
      osc2.stop(now + ringDuration);
    }

    function playNextNote() {
      if (!isPlaying) return;
      const [freq, stepDelay] = melody[noteIndex];
      playSoftMusicBoxNote(freq);
      noteIndex = (noteIndex + 1) % melody.length;
      melodyTimer = setTimeout(playNextNote, stepDelay);
    }

    function toggleMusic(forcePlay) {
      if (forcePlay === true && isPlaying) return;
      isPlaying = forcePlay !== undefined ? forcePlay : !isPlaying;
      if (isPlaying) {
        musicBtn.innerText = "🎵";
        playNextNote();
      } else {
        musicBtn.innerText = "🔇";
        clearTimeout(melodyTimer);
      }
    }

    musicBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleMusic();
    });

    function autoStartOnFirstTouch() {
      toggleMusic(true);
      document.removeEventListener("pointerdown", autoStartOnFirstTouch);
    }
    document.addEventListener("pointerdown", autoStartOnFirstTouch);
  }

  if (document.readyState === "loading") {document.addEventListener("DOMContentLoaded", initFestiveEffects);
} else {
initFestiveEffects();
}
})();
