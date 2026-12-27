// Mount Healy. Every state uses the same registered skyline as the V3 print.
(() => {
  'use strict';
  const sky = [307,307,307,307,306,306,306,306,305,305,305,305,304,304,304,304,304,303,303,303,303,302,302,302,302,302,302,302,302,302,302,302,302,302,302,302,302,302,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,301,300,300,299,299,298,298,297,297,296,296,295,295,294,294,295,295,295,295,296,296,296,296,297,297,297,296,296,295,295,294,294,293,293,292,291,290,289,289,288,287,286,285,284,283,282,281,281,280,279,278,277,276,275,274,273,272,272,271,270,269,268,267,265,264,262,261,259,259,258,258,257,257,256,256,255,255,254,254,253,253,252,251,250,250,249,248,247,246,245,245,244,243,243,243,243,243,242,242,242,242,242,245,247,247,247,247,247,248,248,248,248,248,248,248,248,248,249,249,249,249,249,249,249,249,249,249,250,250,250,250,250,250,250,249,249,249,249,249,248,248,248,248,248,247,247,247,246,245,243,242,241,240,238,237,237,238,238,238,239,239,239,239,240,240,241,242,243,244,245,246,247,247,246,246,245,245,244,244,243,243,242,242,241,241,241,240,240,239,239,239,238,238,236,235,233,232,230,229,227,227,226,226,226,225,225,225,224,224,224,223,223,223,222,222,222,221,221,222,223,223,224,225,226,227,227,228,229,228,227,226,225,224,208,207,207,206,206,205,204,204,203,203,203,202,202,202,202,202,202,201,201,201,201,201,201,200,200,200,200,200,200,199,199,199,199,198,198,198,198,197,197,196,194,193,191,191,190,190,190,189,189,189,188,188,188,187,187,187,186,186,186,185,185,185,184,184,184,183,183,183,182,182,182,181,181,181,180,180,180,179,179,178,178,178,177,177,177,176,176,176,176,175,175,175,175,175,175,174,174,174,174,174,173,173,173,172,170,169,167,166,164,163,160,156,153,153,152,152,152,151,151,151,152,152,152,152,153,153,153,153,154,154,154,154,155,155,155,155,156,156,156,155,155,155,155,154,154,154,154,153,153,153,153,152,152,151,151,150,150,149,148,148,147,146,146,145,145,144,144,143,143,142,142,141,141,140,140,132,127,122,102,102,101,101,100,100,99,98,97,95,94,93,92,92,92,92,93,93,93,93,94,94,95,95,96,96,96,96,96,95,95,95,95,95,96,96,97,97,98,99,100,101,101,101,101,101,101,99,96,96,96,96,97,98,99,99,98,98,98,98,97,97,97,97,96,96,95,93,94,94,95,95,96,97,98,99,100,101,102,102,102,103,103,103,104,106,107,108,108,109,109,109,109,110,110,111,112,113,114,115,120,125,130,131,131,132,132,133,133,134,134,135,135,136,136,137,137,138,138,139,139,140,140,140,139,139,139,139,139,139,138,138,138,138,138,137,137,137,137,137,137,137,137,137,137,137,137,138,138,138,139,139,139,139,140,140,140,141,141,142,143,144,144,145,146,147,147,146,146,145,145,144,144,145,146,147,148,149,149,149,149,149,149,150,152,153,155,156,157,159,160,161,161,162,163,163,164,165,167,168,170,171,171,172,172,173,173,173,174,174,174,174,174,174,174,173,173,173,173,173,173,173,173,173,173,173,172,172,172,172,172,172,172,172,172,172,171,171,171,171,173,175,177,179,181,182,183,183,184,185,186,186,187,188,192,195,199,202,202,203,203,203,203,204,204,204,205,205,205,206,206,206,206,207,207,209,210,212,213,215,216,218,218,218,218,217,217,217,217,217,217,217,217,216,216,216,216,217,218,219,220,221,222,223,224,227,229,232,234,237,239,239,240,240,241,241,241,242,242,243,243,245,246,248,250,251,253,255,256,258,258,259,259,259,259,260,260,260,260,261,261,261,262,262,262,262,263,263,263,263,264,264,264,264,265,265,265,265,265,265,264,264,264,264,264,265,265,266,266,267,267,268,268,268,269,269,270,270,271,271,271,272,272,273,273,274,274,275,275,275,275,275,275,275,275,275,275,275,275,275,275,275,275,275,274,274,274,274,274,274,274,274,274,274,274,274,274,274,274,276,278,280,280,280,280,281,281,281,281,281,281,282,282,282,282,282,282,283,283,283,283,283,283,283,284,284,284,284,284,284,285,285,285,285,285,285,286,286,286,286,286,286,286,286,286,286,286,287,287,287,287,287,287,287,287,287,287,287,287,287,287,288,288,288,288,288,288,288,288,287,286,286,285,284,284,284,284,283,283,283,283,283,283,283,283,282,282,282,282,284,285,287,288,290,292,293,295,296,298,298,299,299,300,300,301,301,302,302,303,303,307,311,314,318,318,318,319,319,319,319,319,320,320,320,320,321,321,321,321,321,322,322,322,322,322,322,321,321,321,321,321,321,321,320,320,320,320,320,320,320,319,319,319,319,319,319,319,318,318,318,318,321,323,326,328,328,329,329,330,330,330,331,331,332,332,332,333,333,334,334,337,339,342,344,344,345,345,345,346,346,346,347,347,348,350,351,352,353,355,356,357,358,360,361,362,363,365,366,367,367,368,368,369,370,370,371,371,372,372,373,374,374,375,375,376,377,377,378,378,379,379,380,381,381,382,382,383,384,385,385,386,387,388,389,389,390,391,392,393,394,394,395,396,397,398,398,399,400,401,402,402,403,404,405,406,406,407,408,409,410,410,411,412,413,414,415,415,416,417,418,419,419,420,421,421,422,422,423,423,424,424,425,425,426,426,426,427,427,428,428,429,429];
  const W=1200, H=748, duration=2450;
  const clamp=t=>Math.max(0,Math.min(1,t));
  function step(a,b,t){
    const x=clamp((t-a)/(b-a));
    return x*x*(3-2*x);
  }
  const settle=p=>.55*p+.45*step(0,1,p);

  function travel(top,height,viewport,mastHeight=90){
    // A short screen may reveal the whole print only after the first scroll.
    const bottom=top+height;
    const start=Math.max(0,bottom-viewport+Math.min(28,viewport*.08));
    const finish=Math.max(start+1,bottom-mastHeight);
    return {start,finish};
  }

  function renderer(c,image) {
    // A single reveal mask for both the ink and the paper between points.
    function feather(x1,y1,x2,y2,endAlpha){
      const wash=c.createLinearGradient(x1,y1,x2,y2);
      wash.addColorStop(0,'#000');
      wash.addColorStop(1,'rgba(0,0,0,'+endAlpha+')');
      c.save();
      c.globalCompositeOperation='destination-in';
      c.fillStyle=wash;
      c.fillRect(0,0,W,H);
      c.restore();
    }
    // Keep the accent on the actual mountain, including the notch in the crown.
    function trace(night,k,extent,strength,tip,opacity){
      if(extent<=0 || strength<=0)return;
      const left=42, right=1146, edge=left+(right-left)*extent;
      const y=x=>sky[x]-(night?12:0);
      const line=c.createLinearGradient(left,0,right,0);
      const ink=night?'#e1e6e4':'#343632';
      line.addColorStop(0,'transparent');line.addColorStop(.095,ink);
      line.addColorStop(.9,ink);line.addColorStop(1,'transparent');
      c.strokeStyle=line;
      c.lineWidth=2.15/Math.pow(k,.72);
      c.lineCap='round';c.lineJoin='round';
      c.globalAlpha=strength;
      c.beginPath();c.moveTo(left,y(left));
      for(let x=left+2;x<edge;x+=2)c.lineTo(x,y(x));
      const sample=x=>{
        const i=Math.floor(x);
        return y(i)+(y(i+1)-y(i))*(x-i);
      };
      c.lineTo(edge,sample(edge));c.stroke();
      if(tip>0 && tip<1 && opacity>0){
        const x=left+(right-left)*tip;
        c.globalAlpha=opacity*step(0,.06,tip)*(1-step(.94,1,tip));
        c.fillStyle=night?'#fff7e9':'#912f22';
        c.beginPath();c.arc(x,sample(x),4.6/Math.sqrt(k),0,Math.PI*2);c.fill();
      }
    }

    return function paint({night=false,time=3,progress=0,size=.18,displayScale=1}={}){
      const p=clamp(progress), s=settle(p);
      // Scroll and entry can overlap. Let an early scroll carry the trace
      // forward so a quick swipe always lands on a finished small print.
      const entry=1-(1-clamp(time*1000/duration))*(1-step(0,.36,p));
      const drawn=step(0,.75,entry);
      const inked=step(0,1,entry);
      const k=(1-(1-size)*s)*(1-.042*(1-inked));
      const lift=step(.055,.56,p)*(1-step(.57,.935,p));
      c.clearRect(0,0,W,H);
      c.save();
      // Pin the print to the lower right. In the browser the compositor
      // scales the whole layer, preserving fractional positions.
      c.translate(W*.5*(1+(1-size)*s),H*.5*(1+(1-size)*s));
      c.scale(k,k);
      c.translate(-W*.5,-H*.5);
      if(k<1)c.imageSmoothingQuality='high';
      c.globalAlpha=(.27+.73*inked)*(1-.6*lift);
      c.drawImage(image,0,night?772:0,W,H,0,0,W,H);
      c.globalAlpha=1;
      if(inked<1){
        const edge=1680*inked+20;
        feather(edge-336,0,edge+64,0,.48);
      }
      if(lift>0)feather(0,185,0,590,1-.75*lift);
      // The line remains legible through the turn. As the bookplate
      // opens again the little point retraces the skyline in reverse.
      const line=Math.max(1-step(.69,1,inked),step(.04,.37,p)*(1-.94*step(.635,.94,p)));
      const tip=drawn*(1-step(.2,.90,p));
      const opacity=drawn<1 ? 1 : step(.20,.36,p)*(1-step(.74,.9,p));
      trace(night,k*displayScale,drawn,line,tip,opacity);
      c.restore();
    };
  }
  if(typeof module!=='undefined' && module.exports && typeof document==='undefined'){
    module.exports={renderer,travel,settle,duration};return;
  }

  const box=document.querySelector('.ridge'),mast=document.querySelector('.mast');
  const mark=mast?.querySelector('.mast-ridge');
  if(!box || !mark)return;
  const original=box.querySelector('img');
  const art=box.querySelector('.ridge-art');
  const stacked=matchMedia('(max-width: 50rem)');
  const root=document.documentElement;
  let canvas,paint,frame=0,first=null,done=false,last='',noCanvas=false;
  let position=null,previousTime=0;
  function fallback(){
    noCanvas=true;
    // Keep a keyboard user on the adjacent action if the image fails late.
    if (document.activeElement===mast.querySelector('.motion'))mast.querySelector('.theme')?.focus({preventScroll:true});
    root.classList.add('ridge-fallback');
    showStill();
  }
  function arrival(value){
    const opacity=String(value);
    if(mark.style.getPropertyValue('--arrival')!==opacity)mark.style.setProperty('--arrival',opacity);
    mark.classList.toggle('arrived',value>0);
  }
  function showStill(){
    box.classList.remove('is-drawing','is-docked');
    last='';position=null;
    const rect=box.getBoundingClientRect();
    arrival(original.naturalWidth && rect.width && rect.bottom<=Math.max(0,mast.getBoundingClientRect().bottom)?1:0);
  }
  function update(now){
    frame=0;
    if(document.hidden || !original.complete || !original.naturalWidth)return;
    const rect=box.getBoundingClientRect();
    if(!rect.width || rect.top>=innerHeight){
      position=null;last='';
      arrival(0);
      return;
    }
    // Once docked, the header owns the image. Deep links and fast swipes
    // can jump straight here without creating or repainting a canvas.
    const mastHeight=Math.max(0,mast.getBoundingClientRect().bottom);
    if(rect.bottom<=mastHeight){
      done=true;
      last='';position=null;
      box.classList.add('is-drawing','is-docked');
      arrival(1);
      return;
    }
    if(!paint){
      canvas=document.createElement('canvas');
      canvas.width=W;canvas.height=H;
      const c=canvas.getContext('2d');
      if(!c)return fallback();
      canvas.setAttribute('aria-hidden','true');
      art.prepend(canvas);
      paint=renderer(c,original);
    }
    const target=mark.getBoundingClientRect();
    const {start,finish}=travel(rect.top+scrollY,rect.height,innerHeight,mastHeight);
    const goal=clamp((scrollY-start)/(finish-start));
    // Ease coarse wheel steps over a few frames. Keep the lag bounded,
    // and honor jumps and endpoints immediately without changing page scroll.
    const dt=Math.min(32,now-previousTime);
    previousTime=now;
    if(position===null || goal===0 || Math.abs(goal-position)>.45)position=goal;
    const lag=Math.max(-.06,Math.min(.06,(position-goal)*Math.exp(-dt/45)));
    position=Math.abs(lag)<.0004?goal:goal+lag;
    const p=position;
    if(first===null)first=now;
    if(now-first>=duration || p>=.36)done=true;
    const elapsed=done?duration:Math.max(0,now-first);
    const night=root.dataset.theme==='dark';
    const s=settle(p);
    const scale=1-(1-target.width/rect.width)*s;
    // Interpolate both corners in viewport space so the summit rises in
    // one continuous path. In a two-row header, finish the handoff just
    // before the first ink at the summit would reach the links.
    const direct=!stacked.matches && mastHeight>0;
    const endBottom=direct?target.bottom:mastHeight;
    const startBottom=rect.bottom+Math.max(0,scrollY-start);
    const bottom=startBottom+(endBottom-startBottom)*s;
    const tx=(target.right-rect.right)*s;
    const ty=bottom-rect.bottom;
    const clearance=(bottom-mastHeight)/(rect.height*scale);
    // A header that has scrolled away cannot receive the drawing.
    const reveal=direct || !mastHeight?0:1-step(.90,1.14,clearance);
    const key=[night,p,scale,tx,ty,elapsed,direct,reveal].join('/');
    if(key!==last){
      paint({night,time:elapsed/1000,progress:p,size:1,displayScale:scale});
      art.style.transform=s?'translate3d('+tx+'px,'+ty+'px,0) scale('+scale+')':'none';
      art.style.opacity=String(1-reveal);
      art.classList.toggle('direct',direct);
      arrival(reveal);
      box.classList.remove('is-docked');
      box.classList.add('is-drawing');
      last=key;
    }
    if(!done || p!==goal)request();
  }
  function request(){
    if(document.hidden || !root.classList.contains('ridge-motion') || noCanvas){
      if(frame)cancelAnimationFrame(frame);
      frame=0;
      if(!document.hidden)showStill();
    }else if(!frame)frame=requestAnimationFrame(update);
  }
  window.addEventListener('scroll',request,{passive:true});
  for(const name of ['resize','pageshow','hashchange'])window.addEventListener(name,request);
  document.addEventListener('visibilitychange',request);
  document.addEventListener('ridgemotionchange',request);
  if(window.ResizeObserver){
    const observer=new ResizeObserver(request);
    observer.observe(box);observer.observe(box.parentElement);observer.observe(mast,{box:'border-box'});
  }
  new MutationObserver(request).observe(root,{attributes:true,attributeFilter:['data-theme']});
  original.addEventListener('load',request);
  original.addEventListener('error',fallback);
  root.classList.add('ridge-ready');
  if(original.complete && !original.naturalWidth)fallback();
  else request();
})();
