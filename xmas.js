```javascript
(function(){
  if(window.gsXmasStarted)return;
  window.gsXmasStarted=true;

  const style=document.createElement("style");
  style.textContent=`
    .gs-snow{
      position:absolute;
      top:-25px;
      color:white;
      text-shadow:0 0 7px #dffaff;
      animation:gsSnow linear infinite;
    }

    @keyframes gsSnow{
      0%{transform:translateY(-5vh);opacity:0}
      10%{opacity:.8}
      90%{opacity:.7}
      100%{transform:translate(35px,110vh) rotate(300deg);opacity:0}
    }

    .gs-edge-snow{
      position:absolute;
      color:#f4ffff;
      text-shadow:0 0 5px #fff,0 0 12px #a8eaff;
      opacity:0;
      animation:gsEdgeSnow 4s ease-in-out infinite;
    }

    @keyframes gsEdgeSnow{
      0%,100%{opacity:.15;transform:scale(.8)}
      50%{opacity:.85;transform:scale(1.2)}
    }

    .gs-crystal{
      position:fixed;
      pointer-events:none;
      z-index:1000000;
      color:#e5faff;
      text-shadow:0 0 6px white,0 0 14px #8deaff;
      animation:gsCrystal .85s ease-out forwards;
    }

    @keyframes gsCrystal{
      0%{transform:translate(-50%,-50%) scale(.2);opacity:0}
      25%{opacity:1}
      100%{
        transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.5) rotate(120deg);
        opacity:0
      }
    }
  `;
  document.head.appendChild(style);

  const layer=document.createElement("div");
  layer.id="gs-xmas-layer";
  Object.assign(layer.style,{
    position:"fixed",
    inset:"0",
    pointerEvents:"none",
    overflow:"hidden",
    zIndex:"999990"
  });
  document.body.appendChild(layer);

  for(let i=0;i<(innerWidth<600?18:28);i++){
    const s=document.createElement("span");
    s.className="gs-snow";
    s.textContent=["❄","❅","❆"][i%3];
    s.style.left=Math.random()*100+"%";
    s.style.fontSize=(9+Math.random()*10)+"px";
    s.style.animationDuration=(10+Math.random()*12)+"s";
    s.style.animationDelay=(-Math.random()*20)+"s";
    layer.appendChild(s);
  }

  for(let i=0;i<22;i++){
    const e=document.createElement("span");
    e.className="gs-edge-snow";
    e.textContent=["❄","✧","❅"][i%3];
    e.style.fontSize=(10+Math.random()*14)+"px";
    e.style.animationDelay=Math.random()*4+"s";

    if(i<6){
      e.style.top="2px";
      e.style.left=(i*18)+"%";
    }else if(i<12){
      e.style.bottom="2px";
      e.style.left=((i-6)*18)+"%";
    }else if(i<17){
      e.style.left="3px";
      e.style.top=((i-12)*22)+"%";
    }else{
      e.style.right="3px";
      e.style.top=((i-17)*22)+"%";
    }
    layer.appendChild(e);
  }

  let lastTouch=0;

  document.addEventListener("pointerdown",function(e){
    if(e.pointerType==="touch"){
      const now=Date.now();
      if(now-lastTouch<120)return;
      lastTouch=now;
    }

    function crystal(symbol,size,angle,distance){
      const c=document.createElement("span");
      c.className="gs-crystal";
      c.textContent=symbol;
      c.style.left=e.clientX+"px";
      c.style.top=e.clientY+"px";
      c.style.fontSize=size+"px";
      c.style.setProperty("--x",Math.cos(angle)*distance+"px");
      c.style.setProperty("--y",Math.sin(angle)*distance+"px");
      document.body.appendChild(c);
      setTimeout(()=>c.remove(),900);
    }

    crystal("❄",30,0,0);

    for(let i=0;i<8;i++){
      crystal(i%2?"✧":"❅",15,Math.PI*2*i/8,30);
    }
  },{passive:true});

})();
```
