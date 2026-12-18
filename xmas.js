(function () {
  function initSnow() {
    if (document.getElementById("snow-container")) return;

    const style = document.createElement("style");
    style.innerHTML = `
      #snow-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 99999;
        overflow: hidden;
      }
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
    `;
    document.head.appendChild(style);

    const snowContainer = document.createElement("div");
    snowContainer.id = "snow-container";
    document.body.appendChild(snowContainer);

    const crystalShapes = ["❄", "❅", "❆"];
    const totalSnowflakes = 45;

    for (let i = 0; i < totalSnowflakes; i++) {
      const flake = document.createElement("div");
      flake.className = "snowflake";
      flake.innerText = crystalShapes[Math.floor(Math.random() * crystalShapes.length)];
      flake.style.left = Math.random() * 100 + "vw";
      flake.style.fontSize = Math.random() * 12 + 10 + "px";
      flake.style.opacity = Math.random() * 0.6 + 0.4;

      const fallDuration = Math.random() * 6 + 6;
      const swayDuration = Math.random() * 3 + 2;
      const delay = Math.random() * 5;

      flake.style.animationDuration = fallDuration + "s, " + swayDuration + "s";
      flake.style.animationDelay = delay + "s, 0s";

      snowContainer.appendChild(flake);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnow);
  } else {
    initSnow();
  }
})();
