
"use strict";

(function () {
  const BTN_ID = "partner-gold-new-btn";
  const STYLE_ID = "partner-gold-new-style";

  const LINK = "https://linkshortener.vip/vipportal-gadunslot";
  const LOGO_URL = "https://lh3.googleusercontent.com/d/1OCLcs12B6CjUAzUAN-K-YRqUCWBI8pXt";

  const RIGHT = 18;
  const BOTTOM = 205;
  const SIZE = 55;
  const HIDE_TIME = 10000;

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      #${BTN_ID} {
        display:none!important;
      }

      @media screen and (max-width:768px) {
        #${BTN_ID} {
          position:fixed!important;
          width:${SIZE}px!important;
          height:${SIZE}px!important;
          right:${RIGHT}px!important;
          bottom:${BOTTOM}px!important;
          border-radius:50%!important;
          overflow:visible!important;
          background:radial-gradient(circle at 30% 25%,
            #fff5c2 0%,#b88a24 22%,#123c24 65%,#06140a 100%)!important;
          border:none!important;
          outline:none!important;
          box-sizing:border-box!important;
          z-index:999998!important;
          cursor:pointer!important;
          display:flex!important;
          align-items:center!important;
          justify-content:center!important;
          text-decoration:none!important;
          box-shadow:0 0 9px rgba(255,210,80,.45),
                     0 0 17px rgba(0,255,153,.25),
                     inset 0 0 8px rgba(255,255,255,.3)!important;
          -webkit-tap-highlight-color:transparent!important;
        }

        #${BTN_ID}:before {
          content:"";
          position:absolute;
          inset:-4px;
          border-radius:50%;
          padding:3px;
          background:conic-gradient(
            #ffe69a,#00ff99,#ffffff,#d4af37,
            #00cfff,#ffe69a
          );
          animation:partnerNewSpin 3s linear infinite;
          -webkit-mask:linear-gradient(#fff 0 0) content-box,
                       linear-gradient(#fff 0 0);
          -webkit-mask-composite:xor;
          mask-composite:exclude;
          pointer-events:none;
          z-index:2;
        }

        #${BTN_ID}:after {
          content:"";
          position:absolute;
          inset:-7px;
          border-radius:50%;
          border:1px solid rgba(255,220,120,.45);
          box-shadow:0 0 9px rgba(0,255,153,.35);
          animation:partnerNewGlow 2.5s ease-in-out infinite;
          pointer-events:none;
        }

        #${BTN_ID} img {
          width:76%!important;
          height:76%!important;
          object-fit:contain!important;
          position:relative!important;
          z-index:3!important;
          pointer-events:none!important;
          filter:drop-shadow(0 0 4px rgba(255,255,255,.7));
        }

        #${BTN_ID} .close-btn {
          position:absolute!important;
          top:-48px!important;
          right:-6px!important;
          width:22px!important;
          height:22px!important;
          border-radius:50%!important;
          background:#ff0033!important;
          color:#fff!important;
          font-size:14px!important;
          font-weight:900!important;
          display:flex!important;
          align-items:center!important;
          justify-content:center!important;
          z-index:10!important;
          box-shadow:0 0 6px rgba(255,0,51,.65)!important;
          border:2px solid #fff!important;
          cursor:pointer!important;
          font-family:Arial,sans-serif!important;
        }
      }

      @keyframes partnerNewSpin {
        to { transform:rotate(360deg); }
      }

      @keyframes partnerNewGlow {
        0%,100% { opacity:.45; }
        50% { opacity:1; }
      }

      @media (prefers-reduced-motion:reduce) {
        #${BTN_ID}:before,
        #${BTN_ID}:after {
          animation:none!important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function shouldHide() {
    try {
      return Date.now() <
        Number(localStorage.getItem("partnerNewHideUntil") || 0);
    } catch(e) {
      return false;
    }
  }

  function createButton() {
    if (document.getElementById(BTN_ID) || shouldHide()) return;

    const btn = document.createElement("a");
    btn.id = BTN_ID;
    btn.href = LINK;
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";

    btn.innerHTML = `
      <span class="close-btn">×</span>
      <img src="${LOGO_URL}" alt="">
    `;

    document.body.appendChild(btn);

    btn.querySelector(".close-btn").addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();

      btn.remove();

      try {
        localStorage.setItem(
          "partnerNewHideUntil",
          Date.now() + HIDE_TIME
        );
      } catch(err) {}

      setTimeout(createButton, HIDE_TIME + 100);
    });
  }

  function init() {
    injectStyle();
    createButton();
  }

  window.addEventListener("load", function() {
    setTimeout(init, 1200);
  }, {once:true});

})();
