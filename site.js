/* Mobile menu and starfield, shared by every page outside the wiki. */
(function(){
  var t = document.getElementById('navToggle');
  var l = document.getElementById('navLinks');
  if(!t || !l) return;
  function close(){ l.classList.remove('open'); t.setAttribute('aria-expanded','false'); t.setAttribute('aria-label','Open menu'); }
  t.addEventListener('click', function(){
    var open = l.classList.toggle('open');
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
    t.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  l.addEventListener('click', function(e){ if(e.target.classList.contains('lnk')) close(); });
})();

(function(){
  var c = document.getElementById('starfield');
  var x = c.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W, H, dpr, parts = [], clusters = [], t = 0, raf = null;

  // triangular-ish gaussian for stipple falloff
  function gauss(){ return (Math.random()+Math.random()+Math.random()-1.5)/1.5; }

  function seed(){
    parts = []; clusters = [];
    var count = Math.min(820, Math.round(W*H/2700));
    var k = 6 + Math.floor(Math.random()*3);
    for (var i=0;i<k;i++){
      clusters.push({
        x: Math.random()*W, y: Math.random()*H,
        r: 90 + Math.random()*240,
        vx: (Math.random()-.5)*.03, vy: (Math.random()-.5)*.03
      });
    }
    for (var j=0;j<count;j++){
      var px, py, cl = null;
      if (Math.random() < .62){
        cl = clusters[Math.floor(Math.random()*clusters.length)];
        var a = Math.random()*6.2832, d = Math.abs(gauss())*cl.r;
        px = cl.x + Math.cos(a)*d; py = cl.y + Math.sin(a)*d;
      } else { px = Math.random()*W; py = Math.random()*H; }
      parts.push({
        x: px, y: py,
        r: .4 + Math.pow(Math.random(),1.6)*1.7,       /* mostly fine dust, few big */
        vx: (Math.random()-.5)*.07, vy: (Math.random()-.5)*.07,
        ph: Math.random()*6.2832,
        tw: .35 + Math.random()*1.7,                    /* twinkle rate */
        red: Math.random() < .02
      });
    }
  }

  function resize(){
    dpr = Math.min(window.devicePixelRatio||1, 2);
    W = window.innerWidth; H = window.innerHeight;
    c.width = W*dpr; c.height = H*dpr;
    x.setTransform(dpr,0,0,dpr,0,0);
    seed();
    if (reduce) draw(); /* static single frame */
  }

  function draw(){
    x.clearRect(0,0,W,H);
    t += .016;
    for (var i=0;i<clusters.length;i++){
      var cl = clusters[i];
      cl.x += cl.vx; cl.y += cl.vy;
      if (cl.x < -cl.r) cl.x = W+cl.r; if (cl.x > W+cl.r) cl.x = -cl.r;
      if (cl.y < -cl.r) cl.y = H+cl.r; if (cl.y > H+cl.r) cl.y = -cl.r;
    }
    for (var j=0;j<parts.length;j++){
      var p = parts[j];
      p.x += p.vx; p.y += p.vy;
      if (p.x < -5) p.x = W+5; if (p.x > W+5) p.x = -5;
      if (p.y < -5) p.y = H+5; if (p.y > H+5) p.y = -5;
      var base = .07 + .27*(p.r/2.1);
      var a = reduce ? base : base*(.34 + .66*Math.sin(t*p.tw + p.ph));
      x.globalAlpha = Math.max(a, .03);
      x.fillStyle = p.red ? '#FC3D21' : '#D9E4F4';
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.fill();
    }
    x.globalAlpha = 1;
  }

  function loop(){ draw(); raf = requestAnimationFrame(loop); }

  /* Animate only while someone is looking: the starfield and the orbit's moving particles repaint the
     page every frame (and the header's backdrop blur with it), which kept a CPU core busy for as long
     as the page was open, even behind other windows. They pause when the tab is hidden or the window
     loses focus, and resume on return; the paused frame stays on screen. */
  var orbits = Array.prototype.filter.call(document.querySelectorAll('svg'),
      function(s){ return s.querySelector('animateMotion') && s.pauseAnimations; });
  function start(){
    orbits.forEach(function(s){ s.unpauseAnimations(); });
    if (!reduce && raf === null) loop();
  }
  function stop(){
    if (raf !== null){ cancelAnimationFrame(raf); raf = null; }
    orbits.forEach(function(s){ s.pauseAnimations(); });
  }
  function update(){ if (!document.hidden && document.hasFocus()) start(); else stop(); }

  document.addEventListener('visibilitychange', update);
  window.addEventListener('focus', update);
  window.addEventListener('blur', stop);

  window.addEventListener('resize', function(){ resize(); if (raf === null) draw(); });
  resize();
  draw();
  update();
})();
