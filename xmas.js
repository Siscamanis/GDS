
(function () {
  "use strict";

  if (window.gsFrozenEffectStarted) return;
  window.gsFrozenEffectStarted = true;

  const style = document.createElement("style");
  style.textContent = `
    #gs-frozen-layer {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      pointer-events: none;
      z-index: 999990;
    }

    .gs-snow {
      position: absolute;
      top: -35px;
      color: #eafaff;
      text-shadow: 0 0 7px #b8edff, 0 0 14px #fff;
      user-select: none;
      pointer-events: none;
      animation: gsSnowFall linear forwards;
      will-change: transform, opacity;
    }

    @keyframes gsSnowFall {
      0% {
        transform: translate3d(0, -30px, 0) rotate(0deg);
        opacity: 0;
      }
      10% { opacity: .9; }
      90% { opacity: .8; }
      100% {
        transform: translate3d(var(--drift), 110vh, 0) rotate(240deg);
        opacity: 0;
      }
    }

    .gs-touch-snow {
      position: fixed;
      z-index: 1000002;
      pointer-events: none;
      color: #e8faff;
      text-shadow: 0 0 8px #8de5ff, 0 0 16px #fff;
      font-size: 19px;
      animation: gsTouchSnow .85s ease-out forwards;
      will-change: transform, opacity;
    }

    @keyframes gsTouchSnow {
      0% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(.3) rotate(0deg);
      }
      25% { opacity: 1; }
      100% {
        opacity: 0;
        transform: translate(
          calc(-50% + var(--tx)),
          calc(-50% + var(--ty))
        ) scale(1.5) rotate(120deg);
      }
    }

    .gs-ice {
      position: fixed;
      z-index: 999995;
      width: 66px;
      height: 76px;
      border: 1px solid rgba(224,250,255,.9);
      border-radius: 45% 55% 48% 52%;
      background:
        linear-gradient(145deg,
          rgba(255,255,255,.85),
          rgba(137,218,255,.42) 45%,
          rgba(225,250,255,.72));
      box-shadow:
        inset 0 0 13px rgba(255,255,255,.9),
        0 0 13px rgba(132,220,255,.55),
        0 0 28px rgba(160,230,255,.25);
      clip-path: polygon(50% 0%, 88% 16%, 100% 57%,
        70% 100%, 25% 92%, 0% 48%, 17% 15%);
      cursor: pointer;
      pointer-events: auto;
      touch-action: manipulation;
      animation: gsIceAppear .7s ease-out both;
      will-change: transform, opacity;
    }

    .gs-ice::before {
      content: "";
      position: absolute;
      inset: 12px;
      background: linear-gradient(135deg,
        rgba(255,255,255,.85),
        transparent 55%);
      clip-path: polygon(50% 0%, 100% 60%, 45% 100%, 0 35%);
    }

    .gs-ice-inner {
      position: absolute;
      inset: 0;
      animation: gsIceFloat 3.5s ease-in-out infinite;
    }

    @keyframes gsIceAppear {
      from { opacity: 0; transform: scale(.3) rotate(-20deg); }
      to { opacity: 1; transform: scale(1) rotate(0); }
    }

    @keyframes gsIceFloat {
      0%, 100% { transform: translateY(0) rotate(-3deg); }
      50% { transform: translateY(-9px) rotate(4deg); }
    }

    .gs-ice-shard {
      position: fixed;
      z-index: 1000001;
      width: 9px;
      height: 15px;
      pointer-events: none;
      background: linear-gradient(135deg, #fff, #8ddfff);
      clip-path: polygon(50% 0, 100% 75%, 30% 100%, 0 35%);
      box-shadow: 0 0 7px #a8eaff;
      animation: gsShardFly .65s ease-out forwards;
      will-change: transform, opacity;
    }

    @keyframes gsShardFly {
      from {
        opacity: 1;
        transform: translate(0,0) rotate(0deg) scale(1);
      }
      to {
        opacity: 0;
        transform: translate(var(--sx), var(--sy))
          rotate(var(--sr)) scale(.3);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .gs-snow { animation-duration: 28s !important; }
    }
  `;
  document.head.appendChild(style);

  const layer = document.createElement("div");
  layer.id = "gs-frozen-layer";
  document.body.appendChild(layer);

  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const snowLimit = isMobile ? 13 : 20;
  const snowSize = isMobile ? [10, 17] : [12, 21];

  // SALJU TURUN
  function createSnow() {
    if (layer.querySelectorAll(".gs-snow").length >= snowLimit) return;

    const snow = document.createElement("span");
    snow.className = "gs-snow";
    snow.textContent = "❄";

    const size = snowSize[0] +
      Math.random() * (snowSize[1] - snowSize[0]);

    const duration = 12 + Math.random() * 13;

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = size + "px";
    snow.style.animationDuration = duration + "s";
    snow.style.setProperty(
      "--drift",
      (Math.random() * 130 - 65) + "px"
    );

    layer.appendChild(snow);
    setTimeout(() => snow.remove(), duration * 1000 + 500);
  }

  for (let i = 0; i < snowLimit; i++) {
    setTimeout(createSnow, i * 350);
  }

  setInterval(createSnow, 850);

  // SNOWFLAKE SAAT KLIK / SENTUH
  let lastTouch = 0;

  function touchSnow(x, y) {
    const now = Date.now();
    if (now - lastTouch < 65) return;
    lastTouch = now;

    const count = isMobile ? 3 : 4;

    for (let i = 0; i < count; i++) {
      const snow = document.createElement("span");
      snow.className = "gs-touch-snow";
      snow.textContent = "❄";
      snow.style.left = x + "px";
      snow.style.top = y + "px";
      snow.style.setProperty("--tx", (Math.random() * 90 - 45) + "px");
      snow.style.setProperty("--ty", (Math.random() * 90 - 45) + "px");

      document.body.appendChild(snow);
      setTimeout(() => snow.remove(), 900);
    }
  }

  document.addEventListener("pointerdown", function (e) {
    if (e.target.closest(".gs-ice")) return;
    touchSnow(e.clientX, e.clientY);
  }, { passive: true });

  // BONGKAHAN ES
  let currentIce = null;
  let iceTimer = null;

  function createIce() {
    if (currentIce || !document.body) return;

    const ice = document.createElement("div");
    ice.className = "gs-ice";

    const inner = document.createElement("div");
    inner.className = "gs-ice-inner";
    ice.appendChild(inner);

    const left = 8 + Math.random() * 82;
    const top = 18 + Math.random() * 65;

    ice.style.left = left + "vw";
    ice.style.top = top + "vh";

    ice.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      e.stopPropagation();

      if (ice.dataset.broken) return;
      ice.dataset.broken = "1";

      const rect = ice.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      // SERPIHAN ES PECAH
      const shardCount = isMobile ? 7 : 10;

      for (let i = 0; i < shardCount; i++) {
        const shard = document.createElement("span");
        shard.className = "gs-ice-shard";
        shard.style.left = cx + "px";
        shard.style.top = cy + "px";
        shard.style.setProperty("--sx", (Math.random() * 130 - 65) + "px");
        shard.style.setProperty("--sy", (Math.random() * 130 - 65) + "px");
        shard.style.setProperty("--sr", (Math.random() * 360) + "deg");

        document.body.appendChild(shard);
        setTimeout(() => shard.remove(), 750);
      }

      ice.style.transition = "opacity .2s, transform .2s";
      ice.style.opacity = "0";
      ice.style.transform = "scale(1.5)";

      setTimeout(() => ice.remove(), 250);

      currentIce = null;
      clearTimeout(iceTimer);
      iceTimer = setTimeout(createIce, 5000);
    });

    layer.appendChild(ice);
    currentIce = ice;
  }

  setTimeout(createIce, 1800);

})();
