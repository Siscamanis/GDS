(function () {
  function initFestiveEffects() {
    if (document.getElementById("snow-container")) return;

    // Deteksi apakah dibuka dari layar HP (lebar kurang dari 768px)
    const isMobile = window.innerWidth < 768;

    // 1. INJECT CSS UNTUK SEMUA EFEK
    const style = document.createElement("style");
    style.innerHTML = `
      /* Wadah Utama Tanpa Menghalangi Klik */
      #snow-container, #fireworks-canvas {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: hidden;
      }
      #fireworks-canvas { z-index: 99997; }
      #snow-container { z-index: 99998; }

      /* Efek Salju */
      .snowflake {
        position: absolute;
        top: -30px;
        color: #ffffff;
        user-select: none;
        text-shadow: 0 0 5px rgba(255, 255, 255, 0.8);
        animation-name: snow-fall, snow-sway;
        animation-timing-function: linear, ease-in-out;
        animation-iteration-count: infinite, infinite;
      }
      @keyframes snow-fall {
        0% { top: -30px; }
        100% { top: 105vh; }
      }
      @keyframes snow-sway {
        0%, 100% { transform: translateX(0px) rotate(0deg); }
        50% { transform: translateX(25px) rotate(180deg); }
      }

      /* 1. Efek Lampu Natal Kelap-Kelip di Atas */
      #xmas-lights {
        position: fixed;
        top: -4px;
        left: 0;
        width: 100%;
        display: flex;
        justify-content: space-around;
        pointer-events: none;
        z-index: 99999;
        padding: 0;
        margin: 0;
        list-style: none;
      }
      #xmas-lights li {
        position: relative;
        width: ${isMobile ? "7px" : "10px"};
        height: ${isMobile ? "12px" : "16px"};
        border-radius: 50%;
        animation: light-flash 1.5s infinite alternate;
      }
      #xmas-lights li::before {
        content: "";
        position: absolute;
        top: -3px;
        left: 50%;
        transform: translateX(-50%);
        width: 4px;
        height: 4px;
        background: #222;
        border-radius: 2px;
      }
      #xmas-lights li:nth-child(4n+1) { background: #ff3b3b; box-shadow: 0 2px 10px #ff3b3b; animation-delay: 0s; }
      #xmas-lights li:nth-child(4n+2) { background: #ffd700; box-shadow: 0 2px 10px #ffd700; animation-delay: 0.4s; }
      #xmas-lights li:nth-child(4n+3) { background: #00e676; box-shadow: 0 2px 10px #00e676; animation-delay: 0.8s; }
      #xmas-lights li:nth-child(4n+4) { background: #29b6f6; box-shadow: 0 2px 10px #29b6f6; animation-delay: 1.2s; }

      @keyframes light-flash {
        0% { opacity: 0.35; transform: scale(0.9); }
        100% { opacity: 1; transform: scale(1.05); }
      }

      /* 2. Efek Percikan Bintang Saat Klik */
      .click-sparkle {
        position: fixed;
        pointer-events: none;
        z-index: 99999;
        font-size: 14px;
        user-select: none;
        animation: sparkle-burst 0.7s ease-out forwards;
      }
      @keyframes sparkle-burst {
        0% {
          opacity: 1;
          transform: translate(-50%, -50%) scale(0.5);
        }
        100% {
          opacity: 0;
          transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.2) rotate(90deg);
        }
      }
    `;
    document.head.appendChild(style);

    // 2. RENDER LAMPU KELAP-KELIP ATAS
    const lightsList = document.createElement("ul");
    lightsList.id = "xmas-lights";
    const totalLights = isMobile ? 14 : 32; // Lebih sedikit di HP agar rapi
    for (let i = 0; i < totalLights; i++) {
      lightsList.appendChild(document.createElement("li"));
    }
    document.body.appendChild(lightsList);

    // 3. RENDER SALJU KRISTAL
    const snowContainer = document.createElement("div");
    snowContainer.id = "snow-container";
    document.body.appendChild(snowContainer);

    const crystalShapes = ["❄", "❅", "❆"];
    const totalSnowflakes = isMobile ? 18 : 45; // Otomatis berkurang di HP

    for (let i = 0; i < totalSnowflakes; i++) {
      const flake = document.createElement("div");
      flake.className = "snowflake";
      flake.innerText = crystalShapes[Math.floor(Math.random() * crystalShapes.length)];
      flake.style.left = Math.random() * 100 + "vw";
      flake.style.fontSize = (isMobile ? Math.random() * 8 + 9 : Math.random() * 12 + 10) + "px";
      flake.style.opacity = Math.random() * 0.5 + 0.4;

      const fallDuration = Math.random() * 6 + 6;
      const swayDuration = Math.random() * 3 + 2;
      const delay = Math.random() * 5;

      flake.style.animationDuration = fallDuration + "s, " + swayDuration + "s";
      flake.style.animationDelay = delay + "s, 0s";
      snowContainer.appendChild(flake);
    }

    // 4. RENDER PERCIKAN BINTANG SAAT KLIK / SENTUH LAYAR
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

    // 5. RENDER KEMBANG API TAHUN BARU (HALUS & SESEKALI)
    const canvas = document.createElement("canvas");
    canvas.id = "fireworks-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let particles = [];
    const fwColors = ["#ff4d4d", "#ffd700", "#00e676", "#40c4ff", "#ea80fc"];

    function createFirework() {
      const x = Math.random() * (canvas.width * 0.8) + canvas.width * 0.1;
      const y = Math.random() * (canvas.height * 0.35) + canvas.height * 0.08; // Muncul di area atas saja
      const color = fwColors[Math.floor(Math.random() * fwColors.length)];
      const particleCount = isMobile ? 22 : 38;

      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const speed = Math.random() * 2.5 + 1;
        particles.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: color
        });
      }
    }

    function animateFireworks() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03; // Efek gravitasi halus
        p.alpha -= 0.018;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
        } else {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, isMobile ? 1.5 : 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(animateFireworks);
    }

    animateFireworks();
    // Kembang api muncul setiap 4.5 detik di HP, dan 3 detik di Desktop
    setInterval(createFirework, isMobile ? 4500 : 3000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFestiveEffects);
  } else {
    initFestiveEffects();
  }
})();
