<style>
  #snow-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none; /* Agar tombol & link di web tetap bisa diklik */
    z-index: 9999; /* Memastikan salju tampil di lapisan paling atas */
    overflow: hidden;
  }

  .snowflake {
    position: absolute;
    top: -30px;
    color: #ffffff;
    user-select: none;
    text-shadow: 0 0 5px rgba(255, 255, 255, 0.8);
    animation-name: fall, sway;
    animation-timing-function: linear, ease-in-out;
    animation-iteration-count: infinite, infinite;
  }

  @keyframes fall {
    0% {
      top: -30px;
    }
    100% {
      top: 105vh;
    }
  }

  @keyframes sway {
    0%, 100% {
      transform: translateX(0px) rotate(0deg);
    }
    50% {
      transform: translateX(25px) rotate(180deg);
    }
  }
</style>

<div id="snow-container"></div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const snowContainer = document.getElementById("snow-container");
    const crystalShapes = ["❄", "❅", "❆"]; // Bentuk kristal salju
    const totalSnowflakes = 45; // Ubah angka ini untuk menambah/mengurangi jumlah salju

    for (let i = 0; i < totalSnowflakes; i++) {
      const flake = document.createElement("div");
      flake.classList.add("snowflake");
      
      // Pilih bentuk kristal secara acak
      flake.innerText = crystalShapes[Math.floor(Math.random() * crystalShapes.length)];
      
      // Posisi horizontal acak
      flake.style.left = Math.random() * 100 + "vw";
      
      // Ukuran kristal acak (antara 10px - 22px)
      flake.style.fontSize = (Math.random() * 12 + 10) + "px";
      
      // Transparansi acak agar terlihat natural
      flake.style.opacity = Math.random() * 0.6 + 0.4;
      
      // Kecepatan jatuh & goyangan acak
      const fallDuration = Math.random() * 6 + 6; // 6 - 12 detik
      const swayDuration = Math.random() * 3 + 2; // 2 - 5 detik
      const delay = Math.random() * 5; // Jeda awal acak
      
      flake.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
      flake.style.animationDelay = `${delay}s, 0s`;

      snowContainer.appendChild(flake);
    }
  });
</script>
