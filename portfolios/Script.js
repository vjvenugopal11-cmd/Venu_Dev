// Nav scroll state + progress bar
  const nav = document.getElementById('nav');
  const progress = document.getElementById('progress');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    const h = document.documentElement;
    const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progress.style.width = pct + '%';
  });

  // Typewriter role text
  const words = ['Full Stack Developer', 'React & Node.js', 'REST API Builder', 'MongoDB · Express', 'Problem Solver'];
  const typedEl = document.getElementById('typed');
  let wi = 0, ci = 0, deleting = false;
  function typeLoop(){
    const word = words[wi];
    if(!deleting){
      ci++;
      typedEl.textContent = word.slice(0, ci);
      if(ci === word.length){ deleting = true; setTimeout(typeLoop, 1400); return; }
    } else {
      ci--;
      typedEl.textContent = word.slice(0, ci);
      if(ci === 0){ deleting = false; wi = (wi+1) % words.length; }
    }
    setTimeout(typeLoop, deleting ? 40 : 70);
  }
  typeLoop();

  // Scroll reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Subtle hero parallax
  const heroImg = document.getElementById('heroImg');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if(y < window.innerHeight){
      heroImg.style.transform = `scale(1.08) translateY(${y*0.12}px)`;
    }
  });

  // Cursor torch glow
  window.addEventListener('mousemove', (e)=>{
    document.documentElement.style.setProperty('--mx', e.clientX + 'px');
    document.documentElement.style.setProperty('--my', e.clientY + 'px');
  });

  // Scroll zoom: non-hero content blocks breathe in/out around viewport center
  const zoomEls = Array.from(document.querySelectorAll('.zoom-wrap'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MIN_SCALE = 0.94, MAX_SCALE = 1, MIN_OPACITY = 0.6;
  function updateZoom(){
    if(!reduceMotion){
      const vh = window.innerHeight;
      const centerY = vh / 2;
      zoomEls.forEach(el=>{
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const dist = Math.abs(elCenter - centerY);
        const t = 1 - Math.min(dist / (vh * 0.85), 1);
        const scale = MIN_SCALE + (MAX_SCALE - MIN_SCALE) * t;
        const opacity = MIN_OPACITY + (1 - MIN_OPACITY) * t;
        el.style.setProperty('--zs', scale.toFixed(3));
        el.style.setProperty('--zo', opacity.toFixed(3));
      });
    }
    requestAnimationFrame(updateZoom);
  }
  requestAnimationFrame(updateZoom);
