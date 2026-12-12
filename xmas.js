
(function () {
  "use strict";

  if (window.gsXmasStarted) return;
  window.gsXmasStarted = true;

  function initGsXmas() {
    if (!document.body || document.getElementById("gs-xmas-frame")) return;

    /* CSS EFFECT */
    var style = document.createElement("style");
    style.id = "gs-xmas-style";

    style.textContent = `
#gs-xmas-frame {
  position:fixed;
  inset:0;
  z-index:999988;
  pointer-events:none;
  overflow:hidden;
  border:1px solid rgba(210,245,255,.12);
  box-shadow:
    inset 0 0 18px rgba(190,235,255,.12),
    inset 0 0 45px rgba(190,235,255,.07);
}

#gs-xmas-frame:before {
  content:"";
  position:absolute;
  inset:0;
  background:
    radial-gradient(ellipse at top left,rgba(220,250,255,.23),transparent 25%),
    radial-gradient(ellipse at top right,rgba(220,250,255,.20),transparent 25%),
    radial-gradient(ellipse at bottom left,rgba(220,250,255,.16),transparent 25%),
    radial-gradient(ellipse at bottom right,rgba(220,250,255,.20),transparent 25%),
    linear-gradient(to bottom,rgba(220,250,255,.10),transparent 9%,transparent 91%,rgba(220,250,255,.08));
  opacity:.7;
  animation:gsFrost 5s ease-in-out infinite alternate;
}

@keyframes gsFrost {
  from {opacity:.35}
  to {opacity:.85}
}

.gs-edge-snow {
  position:absolute;
  color:#f4ffff;
  text-shadow:0 0 5px #fff,0 0 12px #a8eaff;
  opacity:0;
  animation:gsEdgeSnow 4s ease-in-out infinite;
}

@keyframes gsEdgeSnow {
  0%,100% {opacity:.15;transform:scale(.8)}
  50% {opacity:.85;transform:scale(1.2)}
}

.gs-gold {
  position:absolute;
  width:3px;
  height:3px;
  border-radius:50%;
  background:#f5d779;
  box-shadow:0 0 5px #d4af37,0 0 10px #f5e29e;
  animation:gsGold 3s ease-in-out infinite;
}

@keyframes gsGold {
  0%,100% {opacity:.1;transform:scale(.5)}
  50% {opacity:.9;transform:scale(1.5)}
}

#gs-xmas-layer {
  position:fixed;
  inset:0;
  pointer-events:none;
  overflow:hidden;
  z-index:999990;
}

.gs-snow {
  position:absolute;
  top:-25px;
  color:white;
  text-shadow:0 0 7px #dffaff;
  animation:gsSnow linear infinite;
}

@keyframes gsSnow {
  0% {transform:translateY(-5vh);opacity:0}
  10% {opacity:.8}
  90% {opacity:.7}
  100% {transform:translate(35px,110vh) rotate(300deg);opacity:0}
}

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
    transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.5) rotate(120deg);
    opacity:0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gs-snow,
  .gs-edge-snow,
  .gs-gold,
  #gs-xmas-frame:before,
  .gs-crystal {
    animation:none !important;
  }
}
`;

    document.head.appendChild(style);

    /* CREATE FRAME */
    var frame = document.createElement("div");
    frame.id = "gs-xmas-frame";

    var layer = document.createElement("div");
    layer.id = "gs-xmas-layer";

    document.body.appendChild(frame);
    document.body.appendChild(layer);

    /* FALLING SNOW */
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

    /* GOLDEN STARDUST */
    var goldCount = window.innerWidth < 600 ? 5 : 8;

    for (var g = 0; g < goldCount; g++) {
      var gold = document.createElement("span");

      gold.className = "gs-gold";
      gold.style.left = Math.random() * 100 + "%";
      gold.style.top = Math.random() * 100 + "%";
      gold.style.animationDelay = Math.random() * 4 + "s";

      layer.appendChild(gold);
    }

    /* FROST CRYSTALS ALONG EDGES */
    for (var e = 0; e < 22; e++) {
      var edge = document.createElement("span");

      edge.className = "gs-edge-snow";
      edge.textContent = ["❄","✧","❅"][e % 3];
      edge.style.fontSize = (10 + Math.random() * 14) + "px";
      edge.style.animationDelay = Math.random() * 4 + "s";

      if (e < 6) {
        edge.style.top = "2px";
        edge.style.left = (e * 18) + "%";
      } else if (e < 12) {
        edge.style.bottom = "2px";
        edge.style.left = ((e - 6) * 18) + "%";
      } else if (e < 17) {
        edge.style.left = "3px";
        edge.style.top = ((e - 12) * 22) + "%";
      } else {
        edge.style.right = "3px";
        edge.style.top = ((e - 17) * 22) + "%";
      }

      frame.appendChild(edge);
    }

    /* CRYSTAL TOUCH */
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

  /* WAIT FOR PAGE */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGsXmas, { once:true });
  } else {
    initGsXmas();
  }

})();
