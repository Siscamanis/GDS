<script>
(function () {
  "use strict";

  if (window.gsXmasStarted) return;
  window.gsXmasStarted = true;

  function initGsXmas() {
    if (!document.body || document.getElementById("gs-xmas-layer")) return;

    var style = document.createElement("style");
    style.id = "gs-xmas-style";
    style.textContent = `
      #gs-xmas-layer {
        position: fixed;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 2147483640;
      }
      .gs-snow {
        position: absolute;
        top: -25px;
        color: #ffffff;
        text-shadow: 0 0 5px #00aaff, 0 0 8px rgba(0, 140, 255, 0.8);
        animation: gsSnow linear infinite;
        pointer-events: none;
        user-select: none;
      }
      @keyframes gsSnow {
        0% { transform: translateY(-5vh); opacity: 0; }
        10% { opacity: 0.9; }
        90% { opacity: 0.85; }
        100% { transform: translate(18px, 110vh) rotate(220deg); opacity: 0; }
      }
      .gs-crystal {
        position: fixed;
        pointer-events: none;
        z-index: 2147483647;
        color: #d9f7ff;
        text-shadow: 0 0 6px #00aaff, 0 0 14px #0088ff;
        animation: gsCrystal 0.85s ease-out forwards;
        user-select: none;
      }
      @keyframes gsCrystal {
        0% { transform: translate(-50%, -50%) scale(0.2); opacity: 0; }
        25% { opacity: 1; }
        100% { transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) scale(1.5) rotate(120deg); opacity: 0; }
      }
      .gs-ice {
        position: fixed;
        width: 58px;
        height: 66px;
        padding: 0;
        border: 0;
        background: transparent;
        outline: none;
        pointer-events: auto;
        cursor: pointer;
        z-index: 2147483642;
        transform: translate(-50%, -50%);
        animation: gsIceAppear 0.75s cubic-bezier(0.2, 0.75, 0.25, 1) both;
        filter: drop-shadow(0 0 6px rgba(0, 160, 255, 0.75));
        -webkit-tap-highlight-color: transparent;
      }
      .gs-ice svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
        transform-origin: 50% 50%;
        animation: gsIceFloat 4.8s ease-in-out 0.75s infinite;
      }
      @keyframes gsIceAppear {
        from { opacity: 0; transform: translate(-50%, -50%) scale(0.2) rotate(-25deg); }
        to { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0); }
      }
      @keyframes gsIceFloat {
        0%, 100% { transform: translateY(0) rotate(-2deg); }
        50% { transform: translateY(-3px) rotate(2deg); }
      }
      .gs-ice-flash {
        position: fixed;
        z-index: 2147483644;
        width: 100px;
        height: 100px;
        border-radius: 50%;
        pointer-events: none;
        background: radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(100,210,255,0.65) 30%, transparent 72%);
        transform: translate(-50%, -50%) scale(0.2);
        animation: gsFlash 0.45s ease-out forwards;
      }
      @keyframes gsFlash {
        to { opacity: 0; transform: translate(-50%, -50%) scale(2.2); }
      }
      .gs-ice-shard {
        position: fixed;
        z-index: 2147483645;
        pointer-events: none;
        width: var(--sw);
        height: var(--sh);
        left: var(--sx0);
        top: var(--sy0);
        background: linear-gradient(135deg, #ffffff, #8be0ff 40%, #2b9ed9);
        clip-path: polygon(50% 0, 100% 72%, 63% 100%, 0 43%);
        animation: gsShard 0.62s cubic-bezier(0.2, 0.65, 0.35, 1) forwards;
      }
      @keyframes gsShard {
        0% { opacity: 1; transform: translate(0, 0) rotate(0) scale(1); }
        75% { opacity: 1; }
        100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)) scale(0.25); }
      }
      .gs-ice-crack {
        position: fixed;
        z-index: 2147483643;
        pointer-events: none;
        width: 70px;
        height: 70px;
        transform: translate(-50%, -50%);
        animation: gsCrack 0.32s ease-out forwards;
      }
      .gs-ice-crack svg { width: 100%; height: 100%; }
      @keyframes gsCrack {
        from { opacity: 0; transform: translate(-50%, -50%) scale(0.4); }
        30% { opacity: 1; }
        to { opacity: 0; transform: translate(-50%, -50%) scale(1.5); }
      }
      @media (max-width: 600px) {
        .gs-ice { width: 46px; height: 54px; }
      }
    `;
    document.head.appendChild(style);

    var layer = document.createElement("div");
    layer.id = "gs-xmas-layer";
    document.body.appendChild(layer);

    var snowCount = window.innerWidth < 600 ? 16 : 24;
    var snowChars = ["\u2744", "\u2745", "\u2746"];

    for (var i = 0; i < snowCount; i++) {
      var snow = document.createElement("span");
      snow.className = "gs-snow";
      snow.textContent = snowChars[i % 3];
      snow.style.left = Math.random() * 100 + "%";
      snow.style.fontSize = (12 + Math.random() * 10) + "px";
      snow.style.animationDuration = (10 + Math.random() * 10) + "s";
      snow.style.animationDelay = (-Math.random() * 15) + "s";
      layer.appendChild(snow);
    }

    var iceShapes = [
      '<svg viewBox="0 0 64 72" xmlns="http://w3.org"><polygon points="32,2 49,19 56,40 43,63 27,70 8,52 5,29 17,11" fill="#7cd8ff" fill-opacity=".85" stroke="#0088cc" stroke-width="1.8"/><polygon points="32,2 32,37 17,11" fill="#fff" fill-opacity=".75"/><path d="M32 2 L32 37 L56 40 M32 37 L8 52 M32 37 L43 63" fill="none" stroke="#fff" stroke-width="1.4"/></svg>',
      '<svg viewBox="0 0 64 72" xmlns="http://w3.org"><path d="M14 7 L50 7 L62 27 L32 70 L2 27 Z" fill="#6cd0ff" fill-opacity=".85" stroke="#0088cc" stroke-width="1.8"/><path d="M14 7 L32 27 L2 27 Z" fill="#fff" fill-opacity=".7"/><path d="M14 7 L32 27 L50 7 M2 27 L32 27 L62 27 L32 70 Z" stroke="#fff" stroke-width="1.3" fill="none"/></svg>'
    ];

    var crackSVG = '<svg viewBox="0 0 70 70" xmlns="http://w3.org"><path d="M35 35 L22 17 L25 7 M35 35 L48 15 L47 5 M35 35 L55 30 L66 22 M35 35 L53 47 L64 51 M35 35 L40 57 L35 68 M35 35 L19 50 L9 64 M35 35 L14 32 L3 23" stroke="#00aaff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';

    var nextIceTimer = null;

    function spawnIce() {
      if (document.querySelector(".gs-ice")) return;
      var mobile = window.innerWidth < 600;
      var w = mobile ? 46 : 58;
      var h = mobile ? 54 : 66;
      var x = (w / 2 + 15) + Math.random() * Math.max(0, window.innerWidth - w - 30);
      var y = (h / 2 + 20) + Math.random() * Math.max(0, window.innerHeight - h - 40);

      var ice = document.createElement("button");
      ice.type = "button";
      ice.className = "gs-ice";
      ice.setAttribute("aria-label", "Pecahkan kristal es");
      ice.innerHTML = iceShapes[Math.floor(Math.random() * iceShapes.length)];
      ice.style.left = x + "px";
      ice.style.top = y + "px";
      document.body.appendChild(ice);

      function breakIce(e) {
        if (e) e.stopPropagation();
        if (ice.dataset.broken) return;
        ice.dataset.broken = "1";

        var crack = document.createElement("div");
        crack.className = "gs-ice-crack";
        crack.innerHTML = crackSVG;
        crack.style.left = x + "px";
        crack.style.top = y + "px";
        document.body.appendChild(crack);

        var flash = document.createElement("div");
        flash.className = "gs-ice-flash";
        flash.style.left = x + "px";
        flash.style.top = y + "px";
        document.body.appendChild(flash);

        ice.remove();

        var shardCount = mobile ? 7 : 10;
        for (var s = 0; s < shardCount; s++) {
          var shard = document.createElement("span");
          shard.className = "gs-ice-shard";
          var angle = (Math.PI * 2 * s / shardCount) + (Math.random() - 0.5) * 0.5;
          var distance = (mobile ? 42 : 58) + Math.random() * 30;
          shard.style.setProperty("--sx0", x + "px");
          shard.style.setProperty("--sy0", y + "px");
          shard.style.setProperty("--dx", Math.cos(angle) * distance + "px");
          shard.style.setProperty("--dy", Math.sin(angle) * distance + "px");
          shard.style.setProperty("--rot", (Math.random() * 420 - 210) + "deg");
          shard.style.setProperty("--sw", (5 + Math.random() * 9) + "px");
          shard.style.setProperty("--sh", (8 + Math.random() * 13) + "px");
          document.body.appendChild(shard);
          setTimeout(function (item) { item.remove(); }, 750, shard);
        }

        setTimeout(function () { crack.remove(); flash.remove(); }, 500);
        clearTimeout(nextIceTimer);
        nextIceTimer = setTimeout(spawnIce, 4000);
      }

      ice.addEventListener("click", breakIce);
    }

    setTimeout(spawnIce, 1200);

    var lastTouch = 0;
    document.addEventListener("pointerdown", function (event) {
      if (event.target && event.target.closest && event.target.closest(".gs-ice")) return;
      var now = Date.now();
      if (now - lastTouch < 180) return;
      lastTouch = now;

      function createCrystal(symbol, size, angle, distance) {
        var crystal = document.createElement("span");
        crystal.className = "gs-crystal";
        crystal.textContent = symbol;
        crystal.style.left = event.clientX + "px";
        crystal.style.top = event.clientY + "px";
        crystal.style.fontSize = size + "px";
        crystal.style.setProperty("--x", Math.cos(angle) * distance + "px");
        crystal.style.setProperty("--y", Math.sin(angle) * distance + "px");
        document.body.appendChild(crystal);
        setTimeout(function () { crystal.remove(); }, 900);
      }

      createCrystal("\u2744", 30, 0, 0);
      for (var c = 0; c < 4; c++) {
        createCrystal(c % 2 ? "\u2727" : "\u2745", 15, Math.PI * 2 * c / 4, 22);
      }
    }, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGsXmas, { once: true });
  } else {initGsXmas();
}
})();
