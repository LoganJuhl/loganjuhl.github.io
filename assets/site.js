// The page and the single-file preview both need a reading reference when
// a line of text moves to another column. Store numbers only, never the text.
const readingLine = {
  blocks(section){return section.querySelectorAll('h1,h2,h3,p,li,.link,summary')},
  mark(section,edge){
    const y=edge+44;
    let next;
    for (const [index,block] of this.blocks(section).entries()){
      const box=block.getBoundingClientRect();
      if (box.top<=y && box.bottom>y)return {index,fraction:(y-box.top)/box.height};
      // In a paragraph gap, follow the next line instead of the old URL.
      if (!next && box.height && box.top>y && box.top<=y+44)next={index,fraction:0};
    }
    return next;
  },
  locate(section,mark,edge){
    if (!mark)return;
    const box=this.blocks(section)[mark.index]?.getBoundingClientRect();
    if (!box?.height)return;
    const point=box.top+mark.fraction*box.height;
    // A visible sliver of a long paragraph needn't contain the saved line.
    return {delta:point-edge-44,visible:point>=edge && point<=innerHeight-32};
  }
};
// Resolve the device preference or an explicit choice before the first paint.
(() => {
  'use strict';
  const root = document.documentElement;
  // Cancel even while the illustration or local fonts are still loading.
  function untilInput(){
    const stop=new AbortController();
    for (const type of ['wheel','pointerdown','touchstart','keydown','resize','hashchange','pagehide'])
      window.addEventListener(type,()=>stop.abort(),{passive:true,signal:stop.signal});
    return stop;
  }
  let arrival=location.hash ? untilInput() : null;
  const storageKey = 'logan-palette';
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const meta = document.querySelector('meta[name="theme-color"]');
  let palette;
  function applyTheme() {
    const dark = palette ? palette === 'dark' : systemDark.matches;
    const theme = dark ? 'dark' : 'light';
    if (root.dataset.theme !== theme) root.dataset.theme = theme;
    meta.content = dark ? '#0d0f10' : '#faf9f5';
    const button = document.querySelector('.theme');
    if (button) {
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label',label);
      button.title = dark === systemDark.matches ? label : label + ' and follow device settings';
    }
  }
  function restoreTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      palette = saved === 'dark' || saved === 'light' ? saved : null;
    } catch {} // A blocked store still allows changes for this page.
    applyTheme();
  }
  restoreTheme();
  systemDark.addEventListener('change',applyTheme);
  window.addEventListener('storage',event => {
    if (event.key === storageKey || event.key === null) restoreTheme();
  });
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.theme');
    const motion = document.querySelector('.motion');
    const mark = document.querySelector('.mast-ridge');
    // Keep keyboard traversal aligned with the two-line header on narrow screens.
    const narrow = matchMedia('(max-width: 50rem)');
    const nav = document.querySelector('.mast nav');
    function placeControls() {
      const focused = document.activeElement;
      const controls = [mark,motion,btn];
      if (narrow.matches) nav.before(...controls);
      else nav.after(...controls);
      if (controls.includes(focused)) focused.focus({preventScroll:true});
    }
    placeControls();
    narrow.addEventListener('change',placeControls);
    btn.hidden = false;
    // One preference covers the opening trace and scroll motion.
    const still = new URLSearchParams(location.search).has('static');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const forced = matchMedia('(forced-colors: active)');
    // The ridge link can disappear before the media change event fires.
    mark.addEventListener('blur',event=>{
      if (!event.relatedTarget && (forced.matches || getComputedStyle(mark).visibility==='hidden'))
        document.querySelector('.logo')?.focus({preventScroll:true});
    });
    const pauseKey = 'logan-ridge-paused';
    let paused = false;
    function syncMotion() {
      const hidden = still || reduced.matches || forced.matches;
      if (hidden && document.activeElement===motion)btn.focus({preventScroll:true});
      motion.hidden = hidden;
      motion.classList.toggle('paused',paused);
      motion.title = paused ? 'Resume ridgeline animation' : 'Pause ridgeline animation';
      motion.setAttribute('aria-label',motion.title);
      root.classList.toggle('ridge-motion',!motion.hidden && !paused);
      document.dispatchEvent(new Event('ridgemotionchange'));
    }
    function restoreMotion() {
      try { paused = localStorage.getItem(pauseKey)==='yes'; } catch {}
      syncMotion();
    }
    motion.addEventListener('click',()=>{
      paused = !paused;
      try { localStorage.setItem(pauseKey,paused?'yes':'no'); } catch {}
      syncMotion();
    });
    for (const query of [reduced,forced]) query.addEventListener('change',syncMotion);
    window.addEventListener('pageshow',restoreMotion);
    restoreMotion();
    // Match fragment navigation and sidebars to the actual header,
    // including wrapped labels, enlarged type and the mobile second row.
    const mast = document.querySelector('.mast');
    const contents = document.querySelector('.contents');
    const sidebarSelector = '.contents, .role-meta';
    const sidebars = document.querySelectorAll(sidebarSelector);
    // The sticky index follows the article being read, even after scrolling
    // away from the last link. A static list is just an index.
    const entries=Array.from(contents?.querySelectorAll('a') || [],
      link=>[link,document.getElementById(link.hash.slice(1))]);
    let currentNote;
    function locateNote(){
      let next;
      if (contents.offsetWidth && getComputedStyle(contents).position==='sticky' &&
          scrollY+innerHeight<root.scrollHeight-1){
        const edge=Math.max(0,mast.getBoundingClientRect().bottom);
        next=entries.find(([,note])=>{
          const rect=note.getBoundingClientRect();
          return rect.top<=edge+44 && rect.bottom>edge;
        })?.[0];
      }
      if (next===currentNote)return;
      currentNote?.removeAttribute('aria-current');
      next?.setAttribute('aria-current','location');
      currentNote=next;
    }
    if (contents){
      window.addEventListener('scroll',locateNote,{passive:true});
      window.addEventListener('pageshow',locateNote);
      window.addEventListener('hashchange',locateNote);
    }
    function measureMast() {
      const height = mast.offsetHeight;
      const pin = height * 2 < innerHeight;
      mast.style.position = pin ? 'sticky' : 'relative';
      root.style.setProperty('--mast-height',(pin ? height : 0)+'px');
      for (const sidebar of sidebars) {
        // Keep unmeasured sidebars, including hidden offline pages, in normal flow.
        const size = sidebar.offsetHeight;
        const top = parseFloat(getComputedStyle(sidebar).top);
        sidebar.classList.toggle('fits-viewport',size > 0 && top + size + 8 <= innerHeight);
      }
      if (contents) locateNote();
    }
    measureMast();
    window.addEventListener('resize',()=>{
      measureMast();
      const focus = document.activeElement;
      if (!focus?.matches(':focus-visible') || !(mast.contains(focus) || focus.closest(sidebarSelector)))return;
      const rect = focus.getBoundingClientRect();
      const inset = mast.contains(focus) ? 0 : Math.max(0,mast.getBoundingClientRect().bottom);
      if (rect.top<inset || rect.bottom>innerHeight)focus.scrollIntoView({block:'nearest'});
    });
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(measureMast);
      observer.observe(mast,{box:'border-box'});
      for (const sidebar of sidebars) observer.observe(sidebar,{box:'border-box'});
    }
    applyTheme();
    btn.addEventListener('click', () => {
      const dark = root.dataset.theme !== 'dark';
      // Switching back to the device's current appearance restores automatic mode.
      palette = dark === systemDark.matches ? null : (dark ? 'dark' : 'light');
      try {
        if (palette) localStorage.setItem(storageKey,palette);
        else localStorage.removeItem(storageKey);
      } catch {}
      applyTheme();
    });
    const navigation=performance.getEntriesByType?.('navigation')[0]?.type;
    // Only a visible fragment is a useful landmark if the next page rotates.
    window.addEventListener('pagehide',()=>{
      if (root.classList.contains('routing'))return;
      const target=document.querySelector('main :target');
      if (!target)return;
      const rect=target.getBoundingClientRect();
      const edge=Math.max(0,mast.getBoundingClientRect().bottom);
      const margin=parseFloat(getComputedStyle(target).scrollMarginTop) || edge;
      const reading=rect.top<=margin+2 && rect.bottom>edge ? {
        hash:location.hash, width:innerWidth, y:scrollY, passage:readingLine.mark(target,edge),
        depth:rect.top<edge-2 ? (edge-rect.top)/rect.height : 0
      } : null;
      try { history.replaceState({...history.state,reading},''); } catch {}
    });
    window.addEventListener('pageshow', event => {
      restoreTheme();
      const initial=arrival;
      arrival=null;
      const direct=initial && navigation==='navigate' && document.getElementById(location.hash.slice(1))?.closest('main');
      if (root.classList.contains('routing') || (!direct && !event.persisted && navigation!=='back_forward')){
        initial?.abort();
        return;
      }
      // WebKit can apply #top after restoring y, or reuse an old pixel
      // offset after rotation. Correct once unless the reader has moved on.
      const y=scrollY, saved=history.state?.reading;
      const home=!event.persisted && y>0 && location.hash==='#top' && document.body.classList.contains('home');
      if (!direct && !home && (saved?.hash!==location.hash || (saved.width===innerWidth && !saved.depth))){
        initial?.abort();
        return;
      }
      const stop=initial || untilInput();
      function restore(){
        if (stop.signal.aborted)return;
        stop.abort();
        if (home){
          if (!scrollY && location.hash==='#top')window.scrollTo(0,y);
          return;
        }
        const target=document.querySelector('main :target');
        if (!target)return;
        const rect=target.getBoundingClientRect();
        const edge=Math.max(0,mast.getBoundingClientRect().bottom);
        if (direct){
          // A font swap can put the opening heading beneath the mast.
          if (rect.top>=0 && rect.top<edge-2)target.scrollIntoView({block:'start'});
          return;
        }
        if (saved.hash!==location.hash)return;
        const prior=Math.min(saved.y,document.documentElement.scrollHeight-innerHeight);
        const margin=parseFloat(getComputedStyle(target).scrollMarginTop) || edge;
        const reset=Math.abs(rect.top-margin)<=2;
        if (saved.width===innerWidth){
          if (reset && Math.abs(scrollY-prior)>2)window.scrollTo(0,prior);
          return;
        }
        const passage=readingLine.locate(target,saved.passage,edge);
        if (!reset && Math.abs(scrollY-prior)>2){
          if (saved.depth && passage){
            if (passage.visible)return;
          }else if (scrollY!==y || (saved.depth && rect.top<innerHeight && rect.bottom>edge))return;
        }
        if (saved.depth){
          const change=passage?.delta ?? (rect.top-edge+rect.height*saved.depth);
          if (Math.abs(change)>2)window.scrollTo(0,scrollY+change);
        }else if (rect.top<edge-2 || rect.top>=innerHeight)
          target.scrollIntoView({block:'start'});
      }
      // Native history can reapply the obsolete pixels on the first frame.
      if (home)setTimeout(restore,0);
      else requestAnimationFrame(()=>requestAnimationFrame(restore));
    });

    const copy = document.querySelector('.copy');
    if (navigator.clipboard?.writeText) {
      const status = document.querySelector('.copy-status');
      let reset;
      copy.hidden = false;
      copy.addEventListener('click',async () => {
        clearTimeout(reset);
        try {
          await navigator.clipboard.writeText(document.querySelector('.address a').textContent);
          status.textContent = 'Email copied';
        } catch {
          status.textContent = 'Select the address to copy it manually.';
        }
        reset = setTimeout(() => {status.textContent = '';},3000);
      });
    }

    for(const controls of document.querySelectorAll('.switch')) {
      const options = Array.from(controls.querySelectorAll('button'));
      const report = controls.closest('.report');
      let current;
      function show(option) {
        // Read the native state before hiding the current panel. A toggle event
        // can still be queued when someone moves straight to the next view.
        if (report && current) {
          for (const line of current.querySelectorAll('details[data-line]')) {
            for (const peer of report.querySelectorAll('details[data-line="'+line.dataset.line+'"]')) {
              if (peer !== line) peer.open = line.open;
            }
          }
        }
        current = document.getElementById(option.dataset.view);
        for(const button of options) {
          button.setAttribute('aria-pressed',String(option===button));
          document.getElementById(button.dataset.view).hidden = option!==button;
        }
      }
      for(const button of options) button.addEventListener('click',()=>show(button));
      show(options[0]);
      controls.hidden = false;
    }

    const select = document.querySelector('#rows select');
    if(select) {
      const rows = document.querySelectorAll('#rows tbody tr');
      const total = document.querySelector('#rows .sum span');
      const dollars = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
      function filter() {
        let amount = 0;
        for(const row of rows) {
          row.hidden = !!select.value && row.cells[0].textContent !== select.value;
          if(!row.hidden) amount += Number(row.cells[2].textContent.replace(/[$,]/g,''));
        }
        const formatted = dollars.format(amount);
        if (total.textContent !== formatted) total.textContent = formatted;
      }
      select.parentElement.hidden = false;
      select.addEventListener('change',filter);
      window.addEventListener('pageshow',filter);
      filter();
    }
  });
})();
