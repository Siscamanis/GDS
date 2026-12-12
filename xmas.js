
(function () {
  "use strict";

  if (window.gsXmasStarted) return;
  window.gsXmasStarted = true;

  function initGsXmas() {
    if (!document.body || document.getElementById("gs-xmas-layer")) return;

    /* =========================
       FROZEN CRYSTAL CSS
    ========================= */

    var style = document.createElement("style");
    style.id = "gs-xmas-style";

    style.textContent = `

/* MAIN LAYER */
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
  0% {
    transform:translateY(-5vh);
    opacity:0;
  }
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
  box-shadow:
    0 0 5px #d4af37,
    0 0 10px #f5e29e;
  animation:gsGold 3s ease-in-out infinite;
  pointer-events:none;
}

@keyframes gsGold {
  0%,100% {
    opacity:.1;
    transform:scale(.5);
  }
  50% {
    opacity:.9;
    transform:scale(1.5);
  }
}

/* CRYSTAL TOUCH */
.gs-crystal {
  position:fixed;
  pointer-events:none;
  z-index:1000000;
  color:#e5faff;
  text-shadow:
    0 0 6px white,
    0 0 14px #8deaff;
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

/* RANDOM ICE CRYSTAL */
.gs-ice {
  position:fixed;
  width:54px;
  height:62px;
  padding:0;
  border:0;
  outline:none;
  background:transparent;
  pointer-events:auto;
  cursor:pointer;
  z-index:999995;
  transform:translate(-50%,-50%);
  animation:gsIceAppear 1.2s ease-out both;
  filter:
    drop-shadow(0 0 5px rgba(160,235,255,.8))
    drop-shadow(0 0 13px rgba(95,205,255,.4));
  -webkit-tap-highlight-color:transparent;
}

.gs-ice svg {
  display:block;
  width:100%;
  height:100%;
  overflow:visible;
}

.gs-ice:hover {
  filter:
    drop-shadow(0 0 8px white)
    drop-shadow(0 0 18px #8deaff);
}

@keyframes gsIceAppear {
  0% {
    opacity:0;
    transform:translate(-50%,-50%) scale(.2) rotate(-25deg);
  }
  70% {
    opacity:1;
    transform:translate(-50%,-50%) scale(1.12) rotate(5deg);
  }
  100% {
    opacity:1;
    transform:translate(-50%,-50%) scale(1) rotate(0);
  }
}

/* ICE GLIMMER */
.gs-ice-glow {
  animation:gsIceGlow 2.5s ease-in-out infinite alternate;
}

@keyframes gsIceGlow {
  from {opacity:.45}
  to {opacity:1}
}

/* ICE SHATTER */
.gs-ice.gs-breaking {
  pointer-events:none;
  animation:gsIceBreak .35s ease-in forwards;
}

@keyframes gsIceBreak {
  0% {
    opacity:1;
    transform:translate(-50%,-50%) scale(1);
  }
  100% {
    opacity:0;
    transform:translate(-50%,-50%) scale(1.3) rotate(25deg);
  }
}

/* FLYING ICE FRAGMENTS */
.gs-ice-shard {
  position:fixed;
  z-index:999996;
  pointer-events:none;
  width:9px;
  height:13px;
  background:linear-gradient(
    135deg,
    #ffffff,
    #a8eaff 45%,
    #4db8e8
  );
  clip-path:polygon(50% 0,100% 75%,30% 100%,0 35%);
  box-shadow:0 0 8px #a8eaff;
  animation:gsShard .75s ease-out forwards;
}

@keyframes gsShard {
  0% {
    opacity:1;
    transform:translate(0,0) scale(1) rotate(0);
  }
  100% {
    opacity:0;
    transform:
      translate(var(--sx),var(--sy))
      scale(.2)
      rotate(var(--sr));
  }
}

@media(max-width:600px) {
  .gs-ice {
    width:43px;
    height:51px;
  }
}

@media(prefers-reduced-motion:reduce) {
  .gs-snow,
  .gs-gold,
  .gs-crystal,
  .gs-ice,
  .gs-ice-glow,
  .gs-ice-shard {
    animation-duration:.01ms !important;
  }
}

`;

    document.head.appendChild(style);

    /* =========================
       CREATE LAYER
    ========================= */

    var layer = document.createElement("div");
    layer.id = "gs-xmas-layer";
    document.body.appendChild(layer);

    /* =========================
       FALLING SNOW
    ========================= */

    var snowCount = window.innerWidth < 600 ? 18 : 28;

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

    var goldCount = window.innerWidth < 600 ? 5 : 8;

    for (var g = 0; g < goldCount; g++) {
      var gold = document.createElement("span");

      gold.className = "gs-gold";
      gold.style.left = Math.random() * 100 + "%";
      gold.style.top = Math.random() * 100 + "%";
      gold.style.animationDelay = Math.random() * 4 + "s";

      layer.appendChild(gold);
    }

    /* =========================
       ICE CRYSTAL SVG
    ========================= */

    var iceSVG = `
<svg viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gsIceGradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="35%" stop-color="#c9f5ff"/>
      <stop offset="70%" stop-color="#65c9f5"/>
      <stop offset="100%" stop-color="#e9fcff"/>
    </linearGradient>
    <linearGradient id="gsIceFacet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".9"/>
      <stop offset="100%" stop-color="#74d8ff" stop-opacity=".15"/>
    </linearGradient>
  </defs>

  <g class="gs-ice-glow">
    <polygon
      points="32,2 47,17 55,38 43,62 27,70 9,53 5,30 17,12"
      fill="url(#gsIceGradient)"
      fill-opacity=".8"
      stroke="#ffffff"
      stroke-width="1.8"
    />

    <polygon
      points="32,2 32,37 17,12"
      fill="url(#gsIceFacet)"
    />

    <polygon
      points="32,2 47,17 32,37"
      fill="#ffffff"
      fill-opacity=".55"
    />

    <polygon
      points="5,30 32,37 9,53"
      fill="#78d9ff"
      fill-opacity=".45"
    />

    <polygon
      points="32,37 55,38 43,62"
      fill="#ffffff"
      fill-opacity=".5"
    />

    <polygon
      points="32,37 43,62 27,70 9,53"
      fill="#70cafa"
      fill-opacity=".35"
    />

    <path
      d="M32 2 L32 37 L55 38 M32 37 L9 53 M32 37 L43 62"
      stroke="#ffffff"
      stroke-opacity=".8"
      stroke-width="1.1"
      fill="none"
    />

    <path
      d="M18 15 L25 21 M43 18 L38 25 M12 32 L22 34"
      stroke="white"
      stroke-width="2"
      stroke-linecap="round"
      opacity=".8"
    />

    <circle cx="22" cy="25" r="2" fill="white"/>
    <circle cx="45" cy="43" r="1.8" fill="white"/>
  </g>
</svg>
`;

    /* =========================
       RANDOM ICE GENERATOR
    ========================= */

    var nextIceTimer = null;

    function spawnIce() {

      if (document.querySelector(".gs-ice")) return;

      var ice = document.createElement("button");

      ice.type = "button";
      ice.className = "gs-ice";
      ice.setAttribute("aria-label", "Pecahkan kristal es");

      ice.innerHTML = iceSVG;

      var mobile = window.innerWidth < 600;
      var width = mobile ? 43 : 54;
      var height = mobile ? 51 : 62;

      var margin = 12;

      var minX = width / 2 + 8;
      var maxX = window.innerWidth - width / 2 - 8;
      var minY = height / 2 + 12;
      var maxY = window.innerHeight - height / 2 - 12;

      var x, y;

      /* AVOID CENTER AREA */
      for (var attempt = 0; attempt < 40; attempt++) {

        x = minX + Math.random() * Math.max(0, maxX - minX);
        y = minY + Math.random() * Math.max(0, maxY - minY);

        var centerX = window.innerWidth / 2;
        var centerY = window.innerHeight / 2;

        var inCenter =
          Math.abs(x - centerX) < window.innerWidth * .18 &&
          Math.abs(y - centerY) < window.innerHeight * .18;

        if (!inCenter) break;
      }

      ice.style.left = x + "px";
      ice.style.top = y + "px";

      layer.appendChild(ice);

      /* =========================
         BREAK ICE ON CLICK
      ========================= */

      function breakIce() {

        if (ice.classList.contains("gs-breaking")) return;

        ice.classList.add("gs-breaking");

        /* CREATE ICE SHARDS */

        for (var s = 0; s < 12; s++) {

          var shard = document.createElement("span");

          shard.className = "gs-ice-shard";

          shard.style.left = x + "px";
          shard.style.top = y + "px";

          shard.style.setProperty(
            "--sx",
            (Math.random() - .5) * 115 + "px"
          );

          shard.style.setProperty(
            "--sy",
            (Math.random() - .5) * 115 + "px"
          );

          shard.style.setProperty(
            "--sr",
            Math.random() * 360 + "deg"
          );

          document.body.appendChild(shard);

          setTimeout(function () {
            shard.remove();
          }, 850);
        }

        /* REMOVE ICE */

        setTimeout(function () {
          ice.remove();
        }, 400);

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

    /* FIRST ICE APPEARS */

    setTimeout(function () {
      spawnIce();
    }, 1800);

    /* =========================
       CRYSTAL TOUCH EFFECT
       ORIGINAL EFFECT RETAINED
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

  /* WAIT FOR PAGE READY */

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGsXmas, {
      once:true
    });
  } else {
    initGsXmas();
  }

})();
