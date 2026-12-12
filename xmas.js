
(function () {
  "use strict";

  if (window.gsXmasStarted) return;
  window.gsXmasStarted = true;

  function initGsXmas() {
    if (!document.body || document.getElementById("gs-xmas-layer")) return;

    /* =========================
       CSS
    ========================= */

    var style = document.createElement("style");
    style.id = "gs-xmas-style";

    style.textContent = `

#gs-xmas-layer {
  position:fixed;
  inset:0;
  pointer-events:none;
  overflow:hidden;
  z-index:999990;
}

/* FALLING SNOW */
.gs-snow {
  position:absolute;
  top:-25px;
  color:white;
  text-shadow:0 0 7px #dffaff;
  animation:gsSnow linear infinite;
  pointer-events:none;
}

@keyframes gsSnow {
  0% {transform:translateY(-5vh);opacity:0}
  10% {opacity:.8}
  90% {opacity:.7}
  100% {
    transform:translate(35px,110vh) rotate(300deg);
    opacity:0;
  }
}

/* GOLDEN STARDUST */
.gs-gold {
  position:absolute;
  width:3px;
  height:3px;
  border-radius:50%;
  background:#f5d779;
  box-shadow:0 0 5px #d4af37,0 0 10px #f5e29e;
  animation:gsGold 3s ease-in-out infinite;
  pointer-events:none;
}

@keyframes gsGold {
  0%,100% {opacity:.1;transform:scale(.5)}
  50% {opacity:.9;transform:scale(1.5)}
}

/* CRYSTAL TOUCH */
.gs-crystal {
  position:fixed;
  pointer-events:none;
  z-index:1000000;
  color:#e5faff;
  text-shadow:0 0 6px white,0 0 14px #8deaff;
  animation:gsCrystal .85s ease-out forwards;
}

@keyframes gsCrystal {
  0% {
    transform:translate(-50%,-50%) scale(.2);
    opacity:0;
  }
  25% {opacity:1}
  100% {
    transform:
      translate(
        calc(-50% + var(--x)),
        calc(-50% + var(--y))
      )
      scale(1.5) rotate(120deg);
    opacity:0;
  }
}

/* RANDOM ICE */
.gs-ice {
  position:fixed;
  width:58px;
  height:66px;
  padding:0;
  border:0;
  background:transparent;
  outline:none;
  pointer-events:auto;
  cursor:pointer;
  z-index:999995;
  transform:translate(-50%,-50%);
  animation:gsIceAppear 1s ease-out both,
            gsIceFloat 3s ease-in-out 1s infinite;
  filter:
    drop-shadow(0 0 6px rgba(160,235,255,.8))
    drop-shadow(0 0 14px rgba(95,205,255,.45));
  -webkit-tap-highlight-color:transparent;
}

.gs-ice svg {
  display:block;
  width:100%;
  height:100%;
  overflow:visible;
}

@keyframes gsIceAppear {
  from {
    opacity:0;
    transform:translate(-50%,-50%) scale(.2) rotate(-25deg);
  }
  to {
    opacity:1;
    transform:translate(-50%,-50%) scale(1) rotate(0);
  }
}

@keyframes gsIceFloat {
  0%,100% {
    transform:translate(-50%,-50%) rotate(-3deg);
  }
  50% {
    transform:translate(-50%,-55%) rotate(3deg);
  }
}

/* ICE GLOW */
.gs-ice svg .gs-glow {
  animation:gsIceGlow 2s ease-in-out infinite alternate;
}

@keyframes gsIceGlow {
  from {opacity:.55}
  to {opacity:1}
}

/* CRACK FLASH */
.gs-ice-flash {
  position:fixed;
  z-index:999997;
  width:100px;
  height:100px;
  border-radius:50%;
  pointer-events:none;
  background:radial-gradient(
    circle,
    rgba(255,255,255,.9) 0%,
    rgba(160,235,255,.55) 20%,
    rgba(90,200,255,.15) 48%,
    transparent 72%
  );
  transform:translate(-50%,-50%) scale(.2);
  animation:gsFlash .45s ease-out forwards;
}

@keyframes gsFlash {
  to {
    opacity:0;
    transform:translate(-50%,-50%) scale(2.2);
  }
}

/* ICE SHARDS */
.gs-ice-shard {
  position:fixed;
  z-index:999998;
  pointer-events:none;
  width:var(--sw);
  height:var(--sh);
  left:var(--sx0);
  top:var(--sy0);
  background:linear-gradient(
    135deg,
    rgba(255,255,255,.98),
    rgba(178,239,255,.9) 40%,
    rgba(75,175,225,.65)
  );
  clip-path:polygon(
    50% 0,
    100% 72%,
    63% 100%,
    0 43%
  );
  border:1px solid rgba(255,255,255,.8);
  filter:drop-shadow(0 0 5px #9beaff);
  animation:gsShard .85s cubic-bezier(.15,.7,.3,1) forwards;
}

@keyframes gsShard {
  0% {
    opacity:1;
    transform:translate(0,0) rotate(0) scale(1);
  }
  75% {opacity:1}
  100% {
    opacity:0;
    transform:
      translate(var(--dx),var(--dy))
      rotate(var(--rot))
      scale(.25);
  }
}

/* CRACK LINES */
.gs-ice-crack {
  position:fixed;
  z-index:999996;
  pointer-events:none;
  width:70px;
  height:70px;
  transform:translate(-50%,-50%);
  animation:gsCrack .32s ease-out forwards;
}

.gs-ice-crack svg {
  width:100%;
  height:100%;
}

@keyframes gsCrack {
  from {opacity:0;transform:translate(-50%,-50%) scale(.4)}
  30% {opacity:1}
  to {opacity:0;transform:translate(-50%,-50%) scale(1.5)}
}

/* MOBILE */
@media(max-width:600px) {
  .gs-ice {
    width:46px;
    height:54px;
  }
}

@media(prefers-reduced-motion:reduce) {
  .gs-snow,.gs-gold,.gs-crystal,
  .gs-ice,.gs-ice svg .gs-glow,
  .gs-ice-shard,.gs-ice-flash {
    animation-duration:.01ms !important;
  }
}

`;

    document.head.appendChild(style);

    var layer = document.createElement("div");
    layer.id = "gs-xmas-layer";
    document.body.appendChild(layer);

    /* =========================
       FALLING SNOW
    ========================= */

    var snowCount = innerWidth < 600 ? 18 : 28;

    for (var i = 0; i < snowCount; i++) {
      var snow = document.createElement("span");

      snow.className = "gs-snow";
      snow.textContent = ["❄","❅","❆"][i % 3];
      snow.style.left = Math.random() * 100 + "%";
      snow.style.fontSize = (9 + Math.random() * 10) + "px";
      snow.style.animationDuration = (10 + Math.random() * 12) + "s";
      snow.style.animationDelay = (-Math.random() * 20) + "s";

      layer.appendChild(snow);
    }

    /* =========================
       GOLDEN STARDUST
    ========================= */

    var goldCount = innerWidth < 600 ? 5 : 8;

    for (var g = 0; g < goldCount; g++) {
      var gold = document.createElement("span");

      gold.className = "gs-gold";
      gold.style.left = Math.random() * 100 + "%";
      gold.style.top = Math.random() * 100 + "%";
      gold.style.animationDelay = Math.random() * 4 + "s";

      layer.appendChild(gold);
    }

    /* =========================
       FOUR ICE SHAPES
    ========================= */

    var iceShapes = [

      /* SHAPE 1 - CRYSTAL */
      `<svg viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
        <g class="gs-glow">
          <polygon points="32,2 49,19 56,40 43,63 27,70 8,52 5,29 17,11"
            fill="#b9efff" fill-opacity=".8" stroke="white" stroke-width="1.8"/>
          <polygon points="32,2 32,37 17,11" fill="#fff" fill-opacity=".7"/>
          <polygon points="32,2 49,19 32,37" fill="#fff" fill-opacity=".4"/>
          <polygon points="5,29 32,37 8,52" fill="#65caff" fill-opacity=".5"/>
          <polygon points="32,37 56,40 43,63" fill="#fff" fill-opacity=".55"/>
          <path d="M32 2 L32 37 L56 40 M32 37 L8 52 M32 37 L43 63"
            fill="none" stroke="white" stroke-width="1.2"/>
          <circle cx="20" cy="22" r="2" fill="white"/>
          <circle cx="44" cy="44" r="2" fill="white"/>
        </g>
      </svg>`,

      /* SHAPE 2 - ICE ROCK */
      `<svg viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
        <g class="gs-glow">
          <path d="M13 10 L30 3 L48 13 L60 34 L49 58 L29 69 L9 56 L3 34 Z"
            fill="#9ce3ff" fill-opacity=".8" stroke="white" stroke-width="1.8"/>
          <path d="M13 10 L30 3 L33 35 L9 56 L3 34 Z"
            fill="#fff" fill-opacity=".45"/>
          <path d="M30 3 L48 13 L60 34 L33 35 Z"
            fill="#fff" fill-opacity=".6"/>
          <path d="M33 35 L60 34 L49 58 L29 69 Z"
            fill="#48b6ed" fill-opacity=".45"/>
          <path d="M13 10 L33 35 L49 58 M30 3 L33 35 L9 56"
            stroke="white" stroke-width="1.3" fill="none"/>
          <path d="M17 17 L25 23 M43 17 L49 27"
            stroke="white" stroke-width="2" stroke-linecap="round"/>
        </g>
      </svg>`,

      /* SHAPE 3 - SPIKY ICE */
      `<svg viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
        <g class="gs-glow">
          <path d="M32 2 L39 18 L55 10 L49 29 L62 39 L45 46 L51 65 L32 57 L14 69 L17 48 L2 37 L18 27 L12 10 L28 18 Z"
            fill="#a9eaff" fill-opacity=".82" stroke="white" stroke-width="1.5"/>
          <path d="M32 2 L32 39 L18 27 Z" fill="white" fill-opacity=".55"/>
          <path d="M32 39 L55 10 L49 29 Z" fill="white" fill-opacity=".4"/>
          <path d="M32 39 L62 39 L45 46 Z" fill="#42b8f0" fill-opacity=".5"/>
          <path d="M32 39 L51 65 L32 57 Z" fill="white" fill-opacity=".45"/>
          <path d="M32 39 L14 69 L17 48 Z" fill="#5abff0" fill-opacity=".4"/>
          <path d="M32 2 L32 57 M18 27 L49 29 M2 37 L62 39"
            stroke="white" stroke-width="1.1" fill="none"/>
        </g>
      </svg>`,

      /* SHAPE 4 - FROZEN GEM */
      `<svg viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
        <g class="gs-glow">
          <path d="M14 7 L50 7 L62 27 L32 70 L2 27 Z"
            fill="#a5eaff" fill-opacity=".8" stroke="white" stroke-width="1.8"/>
          <path d="M14 7 L32 27 L2 27 Z" fill="white" fill-opacity=".65"/>
          <path d="M50 7 L32 27 L62 27 Z" fill="#fff" fill-opacity=".35"/>
          <path d="M2 27 L32 27 L32 70 Z" fill="#5ac5f5" fill-opacity=".45"/>
          <path d="M62 27 L32 27 L32 70 Z" fill="white" fill-opacity=".4"/>
          <path d="M14 7 L32 27 L50 7 M2 27 L32 27 L62 27 L32 70 Z"
            stroke="white" stroke-width="1.2" fill="none"/>
          <circle cx="22" cy="17" r="2" fill="white"/>
        </g>
      </svg>`
    ];

    /* =========================
       CRACK SVG
    ========================= */

    var crackSVG = `
      <svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
        <path d="M35 35 L22 17 L25 7 M35 35 L48 15 L47 5
        M35 35 L55 30 L66 22 M35 35 L53 47 L64 51
        M35 35 L40 57 L35 68 M35 35 L19 50 L9 64
        M35 35 L14 32 L3 23"
        stroke="white" stroke-width="2" fill="none"
        stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;

    /* =========================
       ICE SPAWNER
    ========================= */

    var nextIceTimer = null;

    function spawnIce() {

      if (document.querySelector(".gs-ice")) return;

      var mobile = innerWidth < 600;
      var width = mobile ? 46 : 58;
      var height = mobile ? 54 : 66;

      var minX = width / 2 + 10;
      var maxX = innerWidth - width / 2 - 10;
      var minY = height / 2 + 15;
      var maxY = innerHeight - height / 2 - 15;

      var x = minX + Math.random() * Math.max(0, maxX - minX);
      var y = minY + Math.random() * Math.max(0, maxY - minY);

      /* AVOID SCREEN CENTER */
      for (var a = 0; a < 30; a++) {
        var centerX = innerWidth / 2;
        var centerY = innerHeight / 2;

        if (
          Math.abs(x - centerX) > innerWidth * .16 ||
          Math.abs(y - centerY) > innerHeight * .16
        ) break;

        x = minX + Math.random() * Math.max(0, maxX - minX);
        y = minY + Math.random() * Math.max(0, maxY - minY);
      }

      var ice = document.createElement("button");

      ice.type = "button";
      ice.className = "gs-ice";
      ice.setAttribute("aria-label", "Pecahkan kristal es");

      /* RANDOM SHAPE */
      ice.innerHTML = iceShapes[
        Math.floor(Math.random() * iceShapes.length)
      ];

      ice.style.left = x + "px";
      ice.style.top = y + "px";

      layer.appendChild(ice);

      /* =========================
         EXPLOSIVE BREAK
      ========================= */

      function breakIce() {

        if (ice.dataset.broken) return;
        ice.dataset.broken = "1";

        ice.style.animation = "none";

        /* CRACK EFFECT */
        var crack = document.createElement("div");
        crack.className = "gs-ice-crack";
        crack.innerHTML = crackSVG;
        crack.style.left = x + "px";
        crack.style.top = y + "px";

        document.body.appendChild(crack);

        /* FLASH */
        var flash = document.createElement("div");
        flash.className = "gs-ice-flash";
        flash.style.left = x + "px";
        flash.style.top = y + "px";

        document.body.appendChild(flash);

        /* REMOVE ORIGINAL ICE */
        ice.remove();

        /* CREATE FLYING SHARDS */
        var shardCount = mobile ? 12 : 18;

        for (var s = 0; s < shardCount; s++) {

          var shard = document.createElement("span");

          shard.className = "gs-ice-shard";

          var angle = (Math.PI * 2 * s / shardCount)
                    + (Math.random() - .5) * .5;

          var distance = (mobile ? 65 : 95)
                       + Math.random() * (mobile ? 45 : 65);

          var dx = Math.cos(angle) * distance;
          var dy = Math.sin(angle) * distance;

          shard.style.setProperty("--sx0", x + "px");
          shard.style.setProperty("--sy0", y + "px");
          shard.style.setProperty("--dx", dx + "px");
          shard.style.setProperty("--dy", dy + "px");
          shard.style.setProperty("--rot", (Math.random() * 650 - 325) + "deg");
          shard.style.setProperty("--sw", (5 + Math.random() * 9) + "px");
          shard.style.setProperty("--sh", (8 + Math.random() * 13) + "px");

          shard.style.animationDelay = Math.random() * .08 + "s";

          document.body.appendChild(shard);

          setTimeout(function (item) {
            item.remove();
          }, 1050, shard);
        }

        /* CLEANUP */
        setTimeout(function () {
          crack.remove();
          flash.remove();
        }, 500);

        /* NEXT ICE AFTER 5 SECONDS */
        clearTimeout(nextIceTimer);

        nextIceTimer = setTimeout(function () {
          spawnIce();
        }, 5000);
      }

      ice.addEventListener("click", breakIce);

      ice.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          breakIce();
        }
      });
    }

    /* FIRST ICE */
    setTimeout(spawnIce, 1800);

    /* =========================
       ORIGINAL CRYSTAL TOUCH
    ========================= */

    var lastTouch = 0;

    document.addEventListener("pointerdown", function (event) {

      if (event.pointerType === "touch") {
        var now = Date.now();

        if (now - lastTouch < 120) return;
        lastTouch = now;
      }

      function createCrystal(symbol, size, angle, distance) {

        var crystal = document.createElement("span");

        crystal.className = "gs-crystal";
        crystal.textContent = symbol;
        crystal.style.left = event.clientX + "px";
        crystal.style.top = event.clientY + "px";
        crystal.style.fontSize = size + "px";

        crystal.style.setProperty(
          "--x",
          Math.cos(angle) * distance + "px"
        );

        crystal.style.setProperty(
          "--y",
          Math.sin(angle) * distance + "px"
        );

        document.body.appendChild(crystal);

        setTimeout(function () {
          crystal.remove();
        }, 900);
      }

      createCrystal("❄", 30, 0, 0);

      for (var c = 0; c < 8; c++) {
        createCrystal(
          c % 2 ? "✧" : "❅",
          15,
          Math.PI * 2 * c / 8,
          30
        );
      }

    }, { passive:true });

  }

  /* PAGE READY */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGsXmas, {
      once:true
    });
  } else {
    initGsXmas();
  }

})();
