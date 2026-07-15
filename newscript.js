/*!
 * Tunisian Wedding Invitation — script.js
 * Developed by: Usama Ghaffar — Frontend Developer
 * Tunisian Design Template
 */
(function () {
  'use strict';

  /* ========================================================
     CONFIG
     ======================================================== */
  var WEDDING_DATE_ISO = '2026-10-24T16:00:00'; // {{WEDDING_DATE_TIME}}
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================
     UTILITY
     ======================================================== */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rand(min, max) { return min + Math.random() * (max - min); }

  /* ========================================================
     ENVELOPE INTRO
     ======================================================== */
  var envScreen = $('#envelope-screen');
  var envWrap = $('#envelope-wrap');
  var envSeal = $('#env-seal');
  var envBody = $('#env-body');
  var siteNav = $('#site-nav');
  var siteContent = $('#site-content');

  // Lock scroll until site revealed
  document.body.style.overflow = 'hidden';

  function openEnvelope() {
    if (!envWrap || envWrap.classList.contains('env-open')) return;
    envWrap.classList.add('env-open');
  }

  function enterSite() {
    // Smooth zoom + fade out — consistent pace, no sudden burst
    envWrap.classList.add('zoom-exit');
    envScreen.classList.add('zoom-exit');

    // Wait for zoom-exit to finish (1.1s) before hiding
    setTimeout(function () {
      envScreen.classList.add('hide');
      document.body.style.overflow = '';
      siteNav.classList.add('show');
      // Burst jasmine flowers on hero reveal
      burstJasmine('corners');
      // Start petal rain
      startPetals();
    }, 900);

    setTimeout(function () {
      envScreen.style.display = 'none';
    }, 1600);
  }

  if (envSeal) envSeal.addEventListener('click', openEnvelope);

  // Click anywhere on envelope to open
  if (envWrap) {
    envWrap.addEventListener('click', function (e) {
      if (!envWrap.classList.contains('env-open')) {
        openEnvelope();
      } else {
        // If already open, entering the site on second click
        enterSite();
      }
    });
  }

  // Auto open after delay (accessibility fallback)
  setTimeout(function () {
    if (envWrap && !envWrap.classList.contains('env-open')) openEnvelope();
  }, 4500);

  // Auto enter after open
  var autoEnterTimer;
  if (envWrap) {
    envWrap.addEventListener('transitionend', function (e) {
      if (e.propertyName === 'transform' && envWrap.classList.contains('env-open')) {
        autoEnterTimer = setTimeout(enterSite, 2200);
      }
    });
  }
  // Manual enter cancels auto
  if (envWrap) {
    envWrap.addEventListener('click', function () {
      clearTimeout(autoEnterTimer);
    });
  }

  /* ========================================================
     JASMINE FLOWER SYSTEM
     ======================================================== */
  var jasmineLayer = $('#jasmine-layer');
  var jasmineFl = [];
  var JASMINE_COUNT = 18;

  // Target positions for each mode
  var cornerTargets = [
    { x: -5, y: -5 },   // TL
    { x: 52, y: -8 },   // TC
    { x: 107, y: -5 },  // TR
    { x: -8, y: 50 },   // ML
    { x: 108, y: 50 },  // MR
    { x: -5, y: 107 },  // BL
    { x: 52, y: 110 },  // BC
    { x: 107, y: 107 }, // BR
    // Scattered mid
    { x: 18, y: 10 },
    { x: 82, y: 10 },
    { x: 10, y: 85 },
    { x: 90, y: 85 },
    { x: 30, y: -5 },
    { x: 70, y: -5 },
    { x: -5, y: 30 },
    { x: 107, y: 70 },
    { x: 25, y: 108 },
    { x: 75, y: 108 },
  ];

  function createJasmineFlowers() {
    if (!jasmineLayer || reduceMotion) return;
    for (var i = 0; i < JASMINE_COUNT; i++) {
      var el = document.createElement('div');
      el.className = 'jasmine-flower';
      el.innerHTML = '<img src="assets/jasmine.svg" alt="" draggable="false">';
      // Random initial rotation for spin variation
      var spinDur = rand(8, 18);
      el.querySelector('img').style.animationDuration = spinDur + 's';
      el.querySelector('img').style.animationDirection = Math.random() > .5 ? 'normal' : 'reverse';
      // Random size variation
      var sz = rand(32, 56);
      el.style.width = sz + 'px';
      el.style.height = sz + 'px';
      jasmineLayer.appendChild(el);
      jasmineFl.push(el);
    }
  }
  createJasmineFlowers();

  function burstJasmine(mode) {
    if (reduceMotion) return;
    jasmineFl.forEach(function (el, i) {
      el.classList.remove('retract');
      var target = cornerTargets[i % cornerTargets.length];
      var jitter = { x: rand(-7, 7), y: rand(-7, 7) };
      var tx = target.x + jitter.x;
      var ty = target.y + jitter.y;
      var rot = rand(-180, 180);
      var scale = rand(0.6, 1);

      // Stagger delay
      var delay = i * 55;
      setTimeout(function () {
        el.style.transition =
          'transform 1.3s cubic-bezier(.2,.9,.3,1), opacity 1s ease';
        el.style.transform =
          'translate(calc(' + tx + 'vw - 50%), calc(' + ty + 'vh - 50%)) rotate(' + rot + 'deg) scale(' + scale + ')';
        el.style.opacity = rand(0.55, 0.9).toFixed(2);
        el.classList.add('burst');
      }, delay);
    });
  }

  function retractJasmine(cb) {
    if (reduceMotion) { if (cb) cb(); return; }
    jasmineFl.forEach(function (el, i) {
      var delay = i * 35;
      setTimeout(function () {
        el.style.transition =
          'transform .75s cubic-bezier(.55,.055,.675,.19), opacity .55s ease';
        el.style.transform = 'translate(-50%, -50%) scale(0)';
        el.style.opacity = '0';
        el.classList.remove('burst');
      }, delay);
    });
    var maxDelay = JASMINE_COUNT * 35 + 800;
    if (cb) setTimeout(cb, maxDelay);
  }

  /* ========================================================
     HERITAGE STARS
     ======================================================== */
  function buildHeritageStars() {
    var cont = $('#heritage-stars');
    if (!cont) return;
    var starData = [
      { x: 8, y: 12, r: 2.2, lo: .3, hi: .9, d: 3.2, delay: 0 },
      { x: 18, y: 7, r: 1.5, lo: .2, hi: .7, d: 4.1, delay: .8 },
      { x: 32, y: 15, r: 1.8, lo: .35, hi: .85, d: 2.8, delay: 1.5 },
      { x: 48, y: 9, r: 2, lo: .25, hi: .8, d: 3.6, delay: .4 },
      { x: 62, y: 5, r: 1.6, lo: .3, hi: .75, d: 4.4, delay: 2.1 },
      { x: 75, y: 13, r: 2.4, lo: .4, hi: .95, d: 2.5, delay: .7 },
      { x: 88, y: 8, r: 1.8, lo: .28, hi: .78, d: 3.9, delay: 1.3 },
      { x: 12, y: 25, r: 1.4, lo: .2, hi: .65, d: 5.1, delay: 2.8 },
      { x: 55, y: 18, r: 1.9, lo: .32, hi: .82, d: 3.3, delay: .5 },
      { x: 95, y: 20, r: 2.2, lo: .38, hi: .88, d: 2.9, delay: 1.8 },
      { x: 25, y: 30, r: 1.3, lo: .25, hi: .72, d: 4.7, delay: .3 },
      { x: 68, y: 28, r: 2, lo: .35, hi: .88, d: 3.1, delay: 2.2 },
      { x: 40, y: 22, r: 1.7, lo: .28, hi: .78, d: 3.8, delay: 1.1 },
      { x: 82, y: 32, r: 1.5, lo: .22, hi: .68, d: 4.5, delay: .6 },
      { x: 5, y: 35, r: 1.9, lo: .33, hi: .83, d: 3.4, delay: 1.7 },
    ];
    starData.forEach(function (s) {
      var el = document.createElement('div');
      el.className = 'hstar';
      el.style.cssText =
        'left:' + s.x + '%;top:' + s.y + '%;width:' + (s.r * 2) + 'px;height:' + (s.r * 2) + 'px;' +
        '--lo:' + s.lo + ';--hi:' + s.hi + ';--d:' + s.d + 's;--delay:' + s.delay + 's;';
      cont.appendChild(el);
    });
  }
  buildHeritageStars();

  /* ========================================================
     HERITAGE FLOATING JASMINE
     ======================================================== */
  function buildHeritageJasmine() {
    var cont = $('#heritage-content');
    if (!cont || reduceMotion) return;
    var positions = [
      { left: '5%', top: '10%', delay: '0s', dur: '6s', r0: '-15deg', r1: '10deg' },
      { left: '88%', top: '8%', delay: '.8s', dur: '7s', r0: '20deg', r1: '-10deg' },
      { left: '3%', top: '65%', delay: '1.5s', dur: '5.5s', r0: '0deg', r1: '25deg' },
      { left: '92%', top: '60%', delay: '.4s', dur: '6.5s', r0: '-20deg', r1: '15deg' },
      { left: '45%', top: '2%', delay: '2s', dur: '8s', r0: '10deg', r1: '-15deg' },
    ];
    positions.forEach(function (p) {
      var el = document.createElement('img');
      el.className = 'her-jasmine';
      el.src = 'assets/jasmine.svg';
      el.alt = '';
      el.draggable = false;
      el.style.cssText =
        'left:' + p.left + ';top:' + p.top + ';--d:' + p.dur + ';--delay:' + p.delay +
        ';--r0:' + p.r0 + ';--r1:' + p.r1 + ';position:absolute;opacity:.5;';
      cont.appendChild(el);
    });
  }
  buildHeritageJasmine();

  /* ========================================================
     SCROLL PARALLAX — Hero + Heritage
     ======================================================== */
  var scrollStories = $('#scroll-stories');
  var sceneHero = $('#scene-hero');
  var sceneHeritage = $('#scene-heritage');
  var mainContent = $('#site-content');

  var heritageVisible = false;

  function updateParallax() {
    if (!scrollStories || !sceneHero || !sceneHeritage) return;

    var rect = scrollStories.getBoundingClientRect();
    var containerH = scrollStories.offsetHeight;
    var vh = window.innerHeight;
    var scrolled = -rect.top;
    var totalScroll = containerH - vh;
    if (totalScroll <= 0) return;
    var p = clamp(scrolled / totalScroll, 0, 1);

    // ─── Hero: visible 0–0.25, fades out 0.18–0.30 ───
    var heroOp = clamp(1 - (p - 0.18) / 0.12, 0, 1);
    if (p <= 0.18) heroOp = 1;
    sceneHero.style.opacity = heroOp;
    // Disable pointer events when hero is invisible
    sceneHero.style.pointerEvents = heroOp < 0.01 ? 'none' : 'auto';

    // ─── Heritage: rises from below ───
    // Phase 1 — Enter: p 0.22 → 0.38 (slides from 100% to 0%)
    var enterStart = 0.22, enterEnd = 0.38;
    var exitStart = 0.72, exitEnd = 1.0;

    var herY;
    var herOp;

    if (p < enterStart) {
      // Completely off-screen below
      herY = 100;
      herOp = 0;
    } else if (p < enterEnd) {
      // Sliding up into view
      var t = (p - enterStart) / (enterEnd - enterStart);
      herY = lerp(100, 0, easeOutCubic(t));
      herOp = clamp(t * 2.5, 0, 1); // fades in quickly
    } else if (p < exitStart) {
      // Fully visible
      herY = 0;
      herOp = 1;
    } else {
      // Fully visible all the way through — no manual fade-out.
      // The sticky pin naturally releases at p=1 and #story slides
      // up over it, so we don't need to fade it ourselves.
      herY = 0;
      herOp = 1;
    }
    // } else {
    //   // Fading out / sliding up
    //   var t2 = (p - exitStart) / (exitEnd - exitStart);
    //   herY   = lerp(0, -40, easeInCubic(t2));
    //   herOp  = clamp(1 - t2 * 1.4, 0, 1);
    // }

    sceneHeritage.style.transform = 'translateY(' + herY + '%)';
    sceneHeritage.style.opacity = herOp;
    // Keep heritage off GPU when invisible to avoid bleed-through
    sceneHeritage.style.visibility = herOp < 0.01 ? 'hidden' : 'visible';

    // ─── Jasmine sync with heritage visibility ───
    var nowVisible = herOp > 0.5;
    if (nowVisible && !heritageVisible) {
      heritageVisible = true;
      retractJasmine(function () {
        // Jasmine gently float while on heritage (no burst needed)
      });
    } else if (!nowVisible && heritageVisible && p > exitStart) {
      heritageVisible = false;
      // Re-burst jasmine as heritage fades
      burstJasmine('corners');
    }
  }

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInCubic(t) { return t * t * t; }

  /* ========================================================
     HERITAGE CINEMATIC REVEAL + PARALLAX
     Two motions layered together:
       1) ENTRANCE (first ~40% of the section's scroll pass) —
          background does a slow Ken Burns zoom + brightens,
          the text block un-blurs and settles in, the couple
          illustration scales up from slightly small/rotated
          into place, and a soft gold glow blooms behind them.
       2) DRIFT (continues the whole time the section is on
          screen) — background/text/couple glide at different
          speeds for depth, reversing smoothly if you scroll
          back up.
     ======================================================== */
  var heritageBgImg = $('#heritage-bg-img');
  var heritageTextBlock = $('.heritage-text-block');
  var coupleSvgWrap = $('#couple-svg-wrap');
  var heritageContentEl = $('#heritage-content');
  var heritageGlow = null;

  function buildHeritageGlow() {
    if (!heritageContentEl || reduceMotion) return;
    heritageGlow = document.createElement('div');
    heritageGlow.className = 'heritage-glow';
    heritageContentEl.insertBefore(heritageGlow, heritageContentEl.firstChild);
  }
  buildHeritageGlow();

  var heritageTarget = {
    bgY: 0, bgScale: 1.18, bgBright: 0.65,
    textY: 0, textBlur: 10, textOp: 0, textScale: 0.92,
    coupleY: 0, coupleScale: 0.8, coupleRot: -5, coupleOp: 0,
    glowOp: 0
  };
  var heritageCurrent = {
    bgY: 0, bgScale: 1.18, bgBright: 0.65,
    textY: 0, textBlur: 10, textOp: 0, textScale: 0.92,
    coupleY: 0, coupleScale: 0.8, coupleRot: -5, coupleOp: 0,
    glowOp: 0
  };

  function computeHeritageTargets() {
    if (!sceneHeritage) return;
    var rect = sceneHeritage.getBoundingClientRect();
    var vh = window.innerHeight;

    // progress: 0 = section just entering from bottom, 1 = section has scrolled past top
    var raw = (vh - rect.top) / (vh + rect.height);
    var progress = clamp(raw, 0, 1);

    // entrance plays out early (0 → 0.4 of the section's pass), then holds
    var entry = easeOutCubic(clamp(progress / 0.4, 0, 1));

    // continuous depth drift across the whole pass (independent of entry)
    heritageTarget.bgY = lerp(-45, 45, progress);
    heritageTarget.textY = lerp(18, -12, progress);
    heritageTarget.coupleY = lerp(30, -10, progress);

    // entrance-only motion (settles once and stays)
    heritageTarget.bgScale = lerp(1.18, 1.06, entry);
    heritageTarget.bgBright = lerp(0.62, 1, entry);
    heritageTarget.textBlur = lerp(10, 0, entry);
    heritageTarget.textOp = clamp(entry * 1.3, 0, 1);
    heritageTarget.textScale = lerp(0.92, 1, entry);
    heritageTarget.coupleScale = lerp(0.8, 1, entry);
    heritageTarget.coupleRot = lerp(-5, 0, entry);
    heritageTarget.coupleOp = clamp(entry * 1.4, 0, 1);
    heritageTarget.glowOp = lerp(0.15, 0.55, entry);
  }

  function renderHeritageParallax() {
    if (reduceMotion) return;

    // Ease current values toward target each frame — this is what makes it feel smooth
    var k = 0.09;
    for (var key in heritageTarget) {
      heritageCurrent[key] = lerp(heritageCurrent[key], heritageTarget[key], k);
    }

    if (heritageBgImg) {
      heritageBgImg.style.transform =
        'translateY(' + heritageCurrent.bgY.toFixed(2) + 'px) scale(' + heritageCurrent.bgScale.toFixed(3) + ')';
      heritageBgImg.style.filter = 'brightness(' + heritageCurrent.bgBright.toFixed(3) + ')';
    }
    if (heritageTextBlock) {
      heritageTextBlock.style.transform =
        'translateY(' + heritageCurrent.textY.toFixed(2) + 'px) scale(' + heritageCurrent.textScale.toFixed(3) + ')';
      heritageTextBlock.style.filter = 'blur(' + heritageCurrent.textBlur.toFixed(2) + 'px)';
      heritageTextBlock.style.opacity = heritageCurrent.textOp.toFixed(3);
    }
    if (coupleSvgWrap) {
      coupleSvgWrap.style.transform =
        'translateY(' + heritageCurrent.coupleY.toFixed(2) + 'px) ' +
        'scale(' + heritageCurrent.coupleScale.toFixed(3) + ') ' +
        'rotate(' + heritageCurrent.coupleRot.toFixed(2) + 'deg)';
      coupleSvgWrap.style.opacity = heritageCurrent.coupleOp.toFixed(3);
    }
    if (heritageGlow) {
      heritageGlow.style.opacity = heritageCurrent.glowOp.toFixed(3);
    }

    requestAnimationFrame(renderHeritageParallax);
  }

  if (!reduceMotion) requestAnimationFrame(renderHeritageParallax);

  // Throttled scroll handler using rAF
  var rafPending = false;
  window.addEventListener('scroll', function () {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(function () {
        // updateParallax();
        updateProgress();
        updateNav();
        updateToTop();
        computeHeritageTargets();
        rafPending = false;
      });
    }
  }, { passive: true });

  window.addEventListener('resize', computeHeritageTargets);

  /* ========================================================
     PROGRESS BAR + NAV + TO-TOP
     ======================================================== */
  var progressBar = $('#progress');
  var toTop = $('#to-top');

  function updateProgress() {
    if (!progressBar) return;
    var h = document.documentElement;
    var scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
    progressBar.style.width = scrolled + '%';
  }

  function updateNav() {
    if (!siteNav) return;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollY > 80) siteNav.classList.add('solid');
    else siteNav.classList.remove('solid');
  }

  function updateToTop() {
    if (!toTop) return;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollY > 200) toTop.classList.add('show');
    else toTop.classList.remove('show');
  }

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================================================
     SECTION REVEAL — IntersectionObserver
     ======================================================== */
  var revealEls = $$('.reveal, .stagger');
  // var revealObserver = new IntersectionObserver(function (entries) {
  //   entries.forEach(function (entry) {
  //     if (entry.isIntersecting) {
  //       entry.target.classList.add('is-visible');
  //       revealObserver.unobserve(entry.target);
  //     }
  //   });
  // }, { threshold: .15 });
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px 300px 0px' });

  revealEls.forEach(function (el) { revealObserver.observe(el); });

  /* ========================================================
     GALLERY FAN-IN
     ======================================================== */
  var tiles = $$('.tile');
  var gallerySection = $('#gallery');

  // Assign random scattered initial positions (far from center)
  tiles.forEach(function (tile, i) {
    if (reduceMotion) { tile.classList.add('fan-in'); return; }
    var angle = (i / tiles.length) * Math.PI * 2 + rand(-0.3, 0.3);
    var radius = rand(280, 440);
    var tx = Math.cos(angle) * radius;
    var ty = Math.sin(angle) * radius * 0.6;
    var rot = rand(-45, 45);
    tile.style.transform = 'translateX(' + tx + 'px) translateY(' + ty + 'px) rotate(' + rot + 'deg) scale(.35)';
    tile.style.transitionDelay = (i * 0.12) + 's';
  });

  var galleryObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        tiles.forEach(function (tile, i) {
          setTimeout(function () {
            tile.style.transition =
              'transform 1s cubic-bezier(.2,.85,.2,1) ' + (i * 0.12) + 's, ' +
              'opacity .8s ease ' + (i * 0.12) + 's, ' +
              'box-shadow .4s ease';
            tile.style.transform = 'translateX(0) translateY(0) rotate(0deg) scale(1)';
            tile.classList.add('fan-in');
          }, i * 60);
        });
        galleryObserver.disconnect();
      }
    });
  }, { threshold: .12 });

  if (gallerySection) galleryObserver.observe(gallerySection);

  /* ========================================================
     AMBIENT JASMINE DRIFT (corner flowers gently move)
     ======================================================== */
  if (!reduceMotion) {
    setInterval(function () {
      if (heritageVisible) return;
      jasmineFl.forEach(function (el, i) {
        if (!el.classList.contains('burst')) return;
        var driftX = rand(-4, 4);
        var driftY = rand(-4, 4);
        var current = el.style.transform;
        // Slight drift from current position
        el.style.transition = 'transform 3s ease-in-out';
      });
    }, 4000);
  }

  /* ========================================================
     PETAL RAIN
     ======================================================== */
  var petalHost = $('#petals');
  var maxPetals = window.innerWidth < 640 ? 10 : 20;

  function spawnPetal() {
    if (reduceMotion || !petalHost) return;
    var p = document.createElement('div');
    p.className = 'petal';
    var sz = rand(5, 11);
    p.style.width = sz + 'px';
    p.style.height = sz + 'px';
    p.style.left = rand(0, 100) + 'vw';
    // Mix terracotta and gold petals
    var colors = [
      'var(--terracotta)', 'var(--gold)', 'var(--gold-bright)',
      'rgba(201,146,58,.6)', 'rgba(192,82,42,.5)'
    ];
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.borderRadius = Math.random() > .5 ? '100% 0 100% 0' : '50%';
    var fall = rand(8, 16);
    var sway = rand(2.5, 4.5);
    p.style.animationDuration = fall + 's, ' + sway + 's';
    p.style.opacity = rand(0.3, 0.7).toFixed(2);
    petalHost.appendChild(p);
    setTimeout(function () { p.remove(); }, fall * 1000 + 300);
  }

  function startPetals() {
    if (reduceMotion) return;
    for (var i = 0; i < maxPetals; i++) {
      setTimeout(spawnPetal, i * 600);
    }
    setInterval(function () {
      if (petalHost && petalHost.childElementCount < maxPetals) spawnPetal();
    }, 1200);
  }

  /* ========================================================
     RSVP FORM
     ======================================================== */
  var attendBtns = $$('.attend-opt');
  var rsvpForm = $('#rsvp-form');
  var thankyou = $('#thankyou');

  attendBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      attendBtns.forEach(function (b) { b.classList.remove('selected'); });
      btn.classList.add('selected');
    });
  });

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (thankyou) {
        thankyou.classList.add('show');
        rsvpForm.querySelectorAll('input,textarea,select').forEach(function (el) {
          el.disabled = true;
        });
        var submitBtn = $('#rsvp-submit');
        if (submitBtn) submitBtn.style.opacity = '.5';
        thankyou.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ========================================================
     COUNTDOWN
     ======================================================== */
  var weddingTs = new Date(WEDDING_DATE_ISO).getTime();
  var dEl = $('#cd-days'), hEl = $('#cd-hours'), mEl = $('#cd-mins'), sEl = $('#cd-secs');

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    var diff = Math.max(0, weddingTs - Date.now());
    if (dEl) dEl.textContent = pad(Math.floor(diff / 86400000));
    if (hEl) hEl.textContent = pad(Math.floor(diff % 86400000 / 3600000));
    if (mEl) mEl.textContent = pad(Math.floor(diff % 3600000 / 60000));
    if (sEl) sEl.textContent = pad(Math.floor(diff % 60000 / 1000));
  }
  tick();
  setInterval(tick, 1000);

  /* ========================================================
     LANGUAGE / RTL TOGGLE
     ======================================================== */
  var TRANSLATIONS = {
    en: {
      brand: '{{COUPLE_NAMES}}',
      nav_story: 'Our Story', nav_details: 'Details', nav_gallery: 'Gallery', nav_rsvp: 'RSVP',
      hero_eyebrow: 'Together with their families',
      groom: '{{GROOM_NAME}}', bride: '{{BRIDE_NAME}}',
      hero_date: '{{WEDDING_DAY}}, <b>{{WEDDING_DATE}}</b> · {{LOCATION}}',
      hero_blessing: 'بسم الله والبركات',
      scroll_cue: 'Scroll',
      heritage_eyebrow: 'Tunisian Heritage',
      heritage_title: 'A Love Rooted in Tradition',
      heritage_arabic: 'حُبٌّ يعانق الأصالة',
      story_eyebrow: 'A Little Backstory',
      story_title: 'How It Began',
      story_p1: 'What started as a quiet afternoon in the medina, browsing through Tunisian crafts and jasmine garlands, grew into something extraordinary. They found each other among the saffron and henna, the call to prayer and the sea breeze — and knew.',
      story_p2: 'Six seasons later, surrounded by the warmth of family and the fragrance of jasmine, they now invite you to witness the beginning of forever.',
      story_arabic: 'قصتنا بدأت في الياسمين',
      details_eyebrow: 'Save The Date',
      details_title: 'Wedding Day Schedule',
      t1_time: '{{T1_TIME}}', t1_title: 'Aqd al-Nikah (Ceremony)',
      t1_desc: '{{VENUE_NAME}} — Traditional Tunisian ceremony with recitation and blessings.',
      t2_time: '{{T2_TIME}}', t2_title: 'Zaffa & Celebration',
      t2_desc: 'The joyful procession of the bride, with mzwed music and ululations.',
      t3_time: '{{T3_TIME}}', t3_title: 'Banquet & Festivities',
      t3_desc: 'A lavish dinner with Tunisian cuisine, music and dancing until dawn.',
      t4_time: 'Dress Code', t4_title: 'Traditional Elegance',
      t4_desc: 'Traditional Tunisian attire welcomed and celebrated. Semi-formal also welcomed.',
      venue_eyebrow: 'Venue', venue_name: '{{VENUE_NAME}}',
      venue_address: '{{VENUE_ADDRESS}}', venue_btn: 'Get Directions',
      gallery_eyebrow: 'Our Moments', gallery_title: 'Gallery',
      g1: 'The Proposal', g2: 'Engagement (Khotba)', g3: 'Together', g4: 'Forever Starts Here',
      rsvp_eyebrow: 'Kindly Reply', rsvp_title: 'RSVP',
      rsvp_note: 'We would be honoured by your presence — please respond by {{RSVP_DEADLINE}}.',
      f_name: 'Full Name', f_name_ph: 'Your name', f_email: 'Email',
      f_attend: 'Will you attend?', f_yes: 'Joyfully Accept', f_no: 'Regretfully Decline',
      f_guests: 'Number of Guests', f_msg: 'Message for the Couple (optional)',
      f_submit: 'Send RSVP',
      thanks_title: 'Shukran! Thank you!',
      thanks_body: 'Your response has been received with joy. We cannot wait to celebrate with you.',
      hashtag: '#{{HASHTAG}}',
      cd_days: 'Days', cd_hours: 'Hours', cd_mins: 'Minutes', cd_secs: 'Seconds'
    },
    ar: {
      brand: '{{COUPLE_NAMES_AR}}',
      nav_story: 'قصتنا', nav_details: 'التفاصيل', nav_gallery: 'معرض الصور', nav_rsvp: 'الحضور',
      hero_eyebrow: 'بمشاركة عائلتينا الكريمتين',
      groom: '{{GROOM_NAME_AR}}', bride: '{{BRIDE_NAME_AR}}',
      hero_date: '{{WEDDING_DAY_AR}}، <b>{{WEDDING_DATE_AR}}</b> · {{LOCATION_AR}}',
      hero_blessing: 'بسم الله والبركات',
      scroll_cue: 'مرر للأسفل',
      heritage_eyebrow: 'التراث التونسي',
      heritage_title: 'حبٌّ يعانق الأصالة',
      heritage_arabic: 'جمعنا الياسمين وجمعكم بنا القدر',
      story_eyebrow: 'بداية الحكاية',
      story_title: 'كيف بدأت القصة',
      story_p1: 'بدأت القصة في ظل أزقة المدينة العتيقة، بين روائح الياسمين والزعفران، وأصوات الأذان وهمسات البحر. التقيا بمحض الصدفة، وتعلّقت قلوبهما بإرادة السماء.',
      story_p2: 'بعد مواسم من الانتظار والحنين، يدعوانكم اليوم لتكونوا شهود على بداية أبديتهما.',
      story_arabic: 'قصتنا بدأت في الياسمين',
      details_eyebrow: 'احفظوا الموعد',
      details_title: 'برنامج يوم الزفاف',
      t1_time: '{{T1_TIME}}', t1_title: 'عقد القران',
      t1_desc: '{{VENUE_NAME}} — مراسم الزواج التقليدية مع التلاوات والدعاء.',
      t2_time: '{{T2_TIME}}', t2_title: 'الزفّة وليلة الفرح',
      t2_desc: 'موكب العروسة مع موسيقى المزود والزغاريد.',
      t3_time: '{{T3_TIME}}', t3_title: 'العشاء والاحتفال',
      t3_desc: 'عشاء فاخر من المطبخ التونسي، مع موسيقى ورقص حتى الفجر.',
      t4_time: 'قواعد اللباس', t4_title: 'الأناقة التقليدية',
      t4_desc: 'اللباس التونسي التقليدي مرحّب به ومحتفى بصاحبه.',
      venue_eyebrow: 'المكان', venue_name: '{{VENUE_NAME_AR}}',
      venue_address: '{{VENUE_ADDRESS_AR}}', venue_btn: 'احصل على الاتجاهات',
      gallery_eyebrow: 'لحظاتنا', gallery_title: 'معرض الصور',
      g1: 'لحظة الخطبة', g2: 'يوم الخطوبة', g3: 'معًا', g4: 'هنا تبدأ الأبدية',
      rsvp_eyebrow: 'يسعدنا ردكم', rsvp_title: 'تأكيد الحضور',
      rsvp_note: 'يشرّفنا حضوركم — يرجى الرد قبل {{RSVP_DEADLINE_AR}}.',
      f_name: 'الاسم الكامل', f_name_ph: 'اسمك', f_email: 'البريد الإلكتروني',
      f_attend: 'هل ستحضر؟', f_yes: 'يسعدني الحضور', f_no: 'أعتذر عن الحضور',
      f_guests: 'عدد الضيوف', f_msg: 'رسالة للعروسين (اختياري)', f_submit: 'إرسال التأكيد',
      thanks_title: '!شكرًا جزيلاً',
      thanks_body: 'وصلنا ردّكم بفرحة. لا نطيق الانتظار للاحتفال معكم.',
      hashtag: '#{{HASHTAG_AR}}',
      cd_days: 'يوم', cd_hours: 'ساعة', cd_mins: 'دقيقة', cd_secs: 'ثانية'
    }
  };

  var btnEn = $('#lang-en');
  var btnAr = $('#lang-ar');
  var currentLang = 'en';

  function applyLang(lang) {
    currentLang = lang;
    var dict = TRANSLATIONS[lang];
    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (btnEn) btnEn.classList.toggle('active', lang === 'en');
    if (btnAr) btnAr.classList.toggle('active', lang === 'ar');
  }

  if (btnEn) btnEn.addEventListener('click', function () { applyLang('en'); });
  if (btnAr) btnAr.addEventListener('click', function () { applyLang('ar'); });

  /* ========================================================
     INITIAL SETUP — run after full page load
     ======================================================== */
  window.addEventListener('load', function () {
    // updateParallax();
    updateProgress();
    computeHeritageTargets();
  });

})();