/* ==========================================================================
   ABDULLAH RAZZAQ — PORTFOLIO INTERACTION & MOTION ENGINE
   Stageshow Simulators, Client-System Blueprint SVG, GSAP ScrollTrigger + Lenis
   ========================================================================== */

(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- HERO WORD ROTATOR (Baseline-Locked Vertical Drum Roll) ---------- */
  const heroWordSlot = document.getElementById('heroWordSlot');
  if (heroWordSlot) {
    const words = Array.from(heroWordSlot.querySelectorAll('.word-item'));
    if (words.length > 1) {
      let wordIdx = 0;

      function advanceWord() {
        if (document.hidden) return;
        const prev = words[wordIdx];
        wordIdx = (wordIdx + 1) % words.length;
        const next = words[wordIdx];

        // Snap next word cleanly below baseline before rising
        next.classList.add('is-instant');
        next.classList.remove('is-exit', 'is-active');
        void next.offsetWidth;
        next.classList.remove('is-instant');

        prev.classList.remove('is-active');
        prev.classList.add('is-exit');
        next.classList.add('is-active');
      }

      setInterval(advanceWord, 2600);
    }
  }

  /* ---------- 1. BLUEPRINT GRID SPEC TOGGLE ---------- */
  const specToggle = document.getElementById('specToggle');
  if (specToggle) {
    specToggle.addEventListener('click', function () {
      const isActive = document.body.getAttribute('data-spec-mode') === 'true';
      const next = !isActive;
      document.body.setAttribute('data-spec-mode', next ? 'true' : 'false');
      specToggle.setAttribute('aria-pressed', next ? 'true' : 'false');
    });
  }

  /* ---------- 3. MOBILE NAVIGATION DRAWER ---------- */
  const menuTrigger = document.getElementById('menuTrigger');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawer(open) {
    if (!menuTrigger || !mobileDrawer) return;
    menuTrigger.classList.toggle('is-open', open);
    mobileDrawer.classList.toggle('is-open', open);
    menuTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuTrigger && mobileDrawer) {
    menuTrigger.addEventListener('click', function () {
      setDrawer(!mobileDrawer.classList.contains('is-open'));
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawer(false);
      });
    });
  }

  /* ---------- 4. SLIDING SEGMENTED PILL HELPER ---------- */
  function positionPill(controlEl, pillEl, activeBtn) {
    if (!controlEl || !pillEl || !activeBtn) return;
    if (window.getComputedStyle(pillEl).display === 'none') return;
    const x = activeBtn.offsetLeft - 4;
    const w = activeBtn.offsetWidth;
    pillEl.style.width = `${w}px`;
    pillEl.style.transform = `translateX(${x}px)`;
  }

  /* ---------- 5. HERO STAGESHOW CONSOLE ---------- */
  const stageConsole = document.getElementById('heroStageConsole');
  const stageTabPill = document.getElementById('stageTabPill');
  const stageTelemetry = document.getElementById('stageTelemetry');
  const stageTelemetryMap = {
    web: 'STAGE 01 // WEB ARCHITECTURE',
    ugc: 'STAGE 02 // 9:16 REEL DECK',
    ai: 'STAGE 03 // AI VOICE + N8N'
  };

  if (stageConsole) {
    const tabGroup = stageConsole.querySelector('[role="tablist"]');
    const stageTabs = Array.from(stageConsole.querySelectorAll('[data-stage]'));
    const stagePanels = Array.from(stageConsole.querySelectorAll('[data-scene]'));

    function activateStage(target) {
      let activeBtn = null;
      stageTabs.forEach(function (btn) {
        const match = btn.getAttribute('data-stage') === target;
        btn.classList.toggle('is-active', match);
        btn.setAttribute('aria-selected', match ? 'true' : 'false');
        if (match) activeBtn = btn;
      });
      stagePanels.forEach(function (panel) {
        const match = panel.getAttribute('data-scene') === target;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
      if (stageTelemetry && stageTelemetryMap[target]) {
        stageTelemetry.textContent = stageTelemetryMap[target];
      }
      positionPill(tabGroup, stageTabPill, activeBtn);
    }

    stageTabs.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        activateStage(btn.getAttribute('data-stage'));
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const next = stageTabs[(idx + dir + stageTabs.length) % stageTabs.length];
          next.focus();
          activateStage(next.getAttribute('data-stage'));
        }
      });
    });

    const initialStageBtn = stageTabs.find(function (b) { return b.classList.contains('is-active'); });
    positionPill(tabGroup, stageTabPill, initialStageBtn);
    window.addEventListener('resize', function () {
      const current = stageTabs.find(function (b) { return b.classList.contains('is-active'); });
      positionPill(tabGroup, stageTabPill, current);
    });
  }

  /* Hero Featured Web Showcase Switcher (Stageshow 5-Build Carousel) */
  const heroWebData = [
    {
      tag: '01 // VITALIS',
      id: 'MEr43Q2GdkM',
      videoTitle: 'Precision Focused Healthcare — Website Walkthrough',
      title: 'Precision Focused Healthcare',
      meta: 'Clear patient pathways, clinician trust & direct booking conversion.',
      img: 'https://i.ytimg.com/vi/MEr43Q2GdkM/maxresdefault.jpg',
      alt: 'Precision Focused Healthcare website preview'
    },
    {
      tag: '02 // MINDFUL',
      id: 'wIqwLIjSB2E',
      videoTitle: 'Mindful — Daily Check-In App Showcase',
      title: 'Mindful — Daily Check-In',
      meta: 'Calm product landing page with daily breathwork & mobile framing.',
      img: 'https://i.ytimg.com/vi/wIqwLIjSB2E/maxresdefault.jpg',
      alt: 'Mindful Daily Check-In website preview'
    },
    {
      tag: '03 // MATRL',
      id: 'In9nWHJ5Gxw',
      videoTitle: 'MATRL — Modern Material Supply Chain',
      title: 'MATRL — Material Supply Chain',
      meta: 'Industrial logistics interface engineered for transparent B2B quoting.',
      img: 'https://i.ytimg.com/vi/In9nWHJ5Gxw/maxresdefault.jpg',
      alt: 'MATRL Material Supply Chain website preview'
    },
    {
      tag: '04 // SWARNIM',
      id: 'USwXixnEe1k',
      videoTitle: 'Swarnim — Dental Clinic & Appointment Booking',
      title: 'Swarnim — Dental Clinic & Booking',
      meta: 'Patient intake experience with multi-field appointment scheduling.',
      img: 'https://i.ytimg.com/vi/USwXixnEe1k/maxresdefault.jpg',
      alt: 'Swarnim Dental Clinic website preview'
    },
    {
      tag: '05 // YUNA',
      id: 'wR4eg1iAATs',
      videoTitle: 'YUNA — Autonomous Sales Agent Platform',
      title: 'YUNA — Autonomous Sales Platform',
      meta: 'High-contrast SaaS flagship pairing kinetic type with live analytics.',
      img: 'https://i.ytimg.com/vi/wR4eg1iAATs/maxresdefault.jpg',
      alt: 'YUNA Autonomous Sales Platform website preview'
    }
  ];

  const heroWebFrame = document.getElementById('heroWebFrame');
  const heroWebTag = document.getElementById('heroWebTag');
  const heroWebPlay = document.getElementById('heroWebPlay');
  const heroWebImg = document.getElementById('heroWebImg');
  const heroWebTitle = document.getElementById('heroWebTitle');
  const heroWebMeta = document.getElementById('heroWebMeta');
  const heroWebIndex = document.getElementById('heroWebIndex');
  const heroWebPrev = document.getElementById('heroWebPrev');
  const heroWebNext = document.getElementById('heroWebNext');

  if (heroWebFrame && heroWebImg && heroWebPlay) {
    let webIdx = 0;
    let webHovered = false;
    let webSwapTimer = null;

    function showWebSlide(nextIdx) {
      webIdx = (nextIdx + heroWebData.length) % heroWebData.length;
      const item = heroWebData[webIdx];
      if (!item) return;

      if (webSwapTimer) clearTimeout(webSwapTimer);
      heroWebImg.classList.add('is-swapping');

      webSwapTimer = setTimeout(function () {
        heroWebImg.src = item.img;
        heroWebImg.alt = item.alt;
        if (heroWebTag) heroWebTag.textContent = item.tag;
        if (heroWebTitle) heroWebTitle.textContent = item.title;
        if (heroWebMeta) heroWebMeta.textContent = item.meta;
        if (heroWebIndex) heroWebIndex.textContent = `0${webIdx + 1} / 0${heroWebData.length}`;
        heroWebPlay.setAttribute('data-video-id', item.id);
        heroWebPlay.setAttribute('data-video-title', item.videoTitle);
        heroWebImg.classList.remove('is-swapping');
      }, 120);
    }

    if (heroWebPrev) {
      heroWebPrev.addEventListener('click', function () {
        showWebSlide(webIdx - 1);
      });
    }
    if (heroWebNext) {
      heroWebNext.addEventListener('click', function () {
        showWebSlide(webIdx + 1);
      });
    }

    heroWebFrame.addEventListener('mouseenter', function () { webHovered = true; });
    heroWebFrame.addEventListener('mouseleave', function () { webHovered = false; });
    heroWebFrame.addEventListener('focusin', function () { webHovered = true; });
    heroWebFrame.addEventListener('focusout', function () { webHovered = false; });

    if (!prefersReduced) {
      setInterval(function () {
        const webTab = document.getElementById('tabWeb');
        const isWebActive = !webTab || webTab.classList.contains('is-active');
        if (!webHovered && !document.hidden && isWebActive && document.body.style.overflow !== 'hidden') {
          showWebSlide(webIdx + 1);
        }
      }, 4800);
    }
  }

  /* Hero Phone Reel Switcher */
  const heroReelData = [
    {
      id: '7E-zWxOlALw',
      tag: 'HAIR OIL // 9:16',
      title: 'Application & Texture Reel',
      img: 'https://i.ytimg.com/vi/7E-zWxOlALw/maxresdefault.jpg'
    },
    {
      id: 'NwsMC_wqVPM',
      tag: 'TIMEPIECE // 9:16',
      title: 'Dynamic Wrist Roll Reel',
      img: 'https://i.ytimg.com/vi/NwsMC_wqVPM/maxresdefault.jpg'
    },
    {
      id: '5fAPOmSdLy0',
      tag: 'FRAGRANCE // 9:16',
      title: 'Atomizer Mist & Aesthetics',
      img: 'https://i.ytimg.com/vi/5fAPOmSdLy0/maxresdefault.jpg'
    }
  ];

  const heroUgcSelector = document.getElementById('heroUgcSelector');
  const heroPhoneImg = document.getElementById('heroPhoneImg');
  const heroPhoneTag = document.getElementById('heroPhoneTag');
  const heroPhoneTitle = document.getElementById('heroPhoneTitle');
  const heroPhonePlayBtn = document.getElementById('heroPhonePlayBtn');

  if (heroUgcSelector && heroPhoneImg && heroPhonePlayBtn) {
    const reelChips = Array.from(heroUgcSelector.querySelectorAll('[data-reel-idx]'));
    reelChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        const idx = Number(chip.getAttribute('data-reel-idx'));
        const item = heroReelData[idx];
        if (!item) return;

        reelChips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
        heroPhoneImg.src = item.img;
        heroPhoneImg.alt = item.title;
        if (heroPhoneTag) heroPhoneTag.textContent = item.tag;
        if (heroPhoneTitle) heroPhoneTitle.textContent = item.title;
        heroPhonePlayBtn.setAttribute('data-video-id', item.id);
        heroPhonePlayBtn.setAttribute('data-video-title', item.title);
      });
    });
  }

  /* Hero Interactive AI Call Simulator */
  const simulateCallBtn = document.getElementById('simulateCallBtn');
  const aiPulseDot = document.getElementById('aiPulseDot');
  const aiStateText = document.getElementById('aiStateText');
  const aiWaveform = document.getElementById('aiWaveform');
  const aiTranscript = document.getElementById('aiTranscript');
  const aiMiniNodes = document.getElementById('aiMiniNodes');
  let simTimers = [];

  function clearSimTimers() {
    simTimers.forEach(function (t) { clearTimeout(t); });
    simTimers = [];
  }

  if (simulateCallBtn && aiTranscript && aiMiniNodes) {
    const miniNodes = Array.from(aiMiniNodes.querySelectorAll('[data-step]'));

    function appendTranscript(role, msg, isAgent) {
      const row = document.createElement('div');
      row.className = 'tx-line';
      const roleSpan = document.createElement('span');
      roleSpan.className = isAgent ? 'tx-role is-agent' : 'tx-role';
      roleSpan.textContent = role;
      const msgSpan = document.createElement('span');
      msgSpan.className = 'tx-msg';
      msgSpan.textContent = msg;
      row.appendChild(roleSpan);
      row.appendChild(msgSpan);
      aiTranscript.appendChild(row);
      requestAnimationFrame(function () {
        row.classList.add('is-visible');
      });
      aiTranscript.scrollTop = aiTranscript.scrollHeight;
    }

    function setMiniStep(stepIdx) {
      miniNodes.forEach(function (n, idx) {
        n.classList.toggle('is-done', idx <= stepIdx);
      });
    }

    simulateCallBtn.addEventListener('click', function () {
      clearSimTimers();
      aiTranscript.innerHTML = '';
      setMiniStep(0);
      if (aiPulseDot) aiPulseDot.classList.add('is-calling');
      if (aiWaveform) aiWaveform.classList.add('is-live');
      if (aiStateText) aiStateText.textContent = 'LIVE CALL // Capturing caller intent';
      simulateCallBtn.textContent = 'Running Simulation...';

      appendTranscript('CALLER', 'Hi, we need a redesign plus an automated booking flow.', false);

      simTimers.push(setTimeout(function () {
        setMiniStep(1);
        if (aiStateText) aiStateText.textContent = 'AI QUALIFY // Extracting scope & timeline';
        appendTranscript('AI AGENT', 'Got it — qualifying website scope and Calendly routing now.', true);
      }, 950));

      simTimers.push(setTimeout(function () {
        setMiniStep(2);
        if (aiStateText) aiStateText.textContent = 'N8N CRM // Writing lead payload via webhook';
        appendTranscript('N8N SYNC', 'Lead logged to CRM pipeline with scope tags + time zone.', false);
      }, 1900));

      simTimers.push(setTimeout(function () {
        setMiniStep(3);
        if (aiPulseDot) aiPulseDot.classList.remove('is-calling');
        if (aiWaveform) aiWaveform.classList.remove('is-live');
        if (aiStateText) aiStateText.textContent = 'COMPLETE // 30-min Calendly slot confirmed';
        appendTranscript('CALENDLY', 'Booked 30-min discovery call — confirmation dispatched.', true);
        simulateCallBtn.textContent = 'Replay Simulation';
      }, 2850));
    });
  }

  /* ---------- 6. UGC FILTERABLE CURVED REEL CAROUSEL ---------- */
  const ugcFilterBar = document.querySelector('.ugc-filter-bar');
  const ugcFilterPill = document.getElementById('ugcFilterPill');
  const ugcDeck = document.getElementById('ugcDeck');
  const ugcCountLabel = document.getElementById('ugcCountLabel');
  const ugcDeckPrev = document.getElementById('ugcDeckPrev');
  const ugcDeckNext = document.getElementById('ugcDeckNext');

  if (ugcFilterBar && ugcDeck) {
    const filterBtns = Array.from(ugcFilterBar.querySelectorAll('[data-ugc-filter]'));
    const baseReelCards = Array.from(ugcDeck.querySelectorAll('.reel-card'));
    let ringCards = [];

    const PITCH = 196;
    const AUTO_SPEED = 50; // u per second, right -> left
    let scrollOffset = 0;
    let velocity = 0; // extra fling velocity in u/s
    let isDragging = false;
    let dragMoved = false;
    let suppressNextClick = false;
    let startX = 0;
    let lastX = 0;
    let activePointerId = null;

    const clockAnim = document.documentElement.animate(
      [{ '--ugc-clock': 0 }, { '--ugc-clock': 1 }],
      { duration: 1e9, iterations: Infinity }
    );
    let lastTime = null;

    function buildRoundedQuadPath(pw, yLT, yRT, yRB, yLB, r) {
      const pts = [
        { x: 0, y: yLT },
        { x: pw, y: yRT },
        { x: pw, y: yRB },
        { x: 0, y: yLB }
      ];
      let d = '';
      for (let i = 0; i < 4; i++) {
        const prev = pts[(i + 3) % 4];
        const curr = pts[i];
        const next = pts[(i + 1) % 4];
        const vx1 = curr.x - prev.x;
        const vy1 = curr.y - prev.y;
        const len1 = Math.hypot(vx1, vy1) || 1;
        const vx2 = next.x - curr.x;
        const vy2 = next.y - curr.y;
        const len2 = Math.hypot(vx2, vy2) || 1;
        const ri = Math.min(r, len1 * 0.45, len2 * 0.45);
        const sx = curr.x - (vx1 / len1) * ri;
        const sy = curr.y - (vy1 / len1) * ri;
        const ex = curr.x + (vx2 / len2) * ri;
        const ey = curr.y + (vy2 / len2) * ri;
        d += (i === 0 ? `M${sx.toFixed(2)},${sy.toFixed(2)}` : `L${sx.toFixed(2)},${sy.toFixed(2)}`);
        d += `Q${curr.x.toFixed(2)},${curr.y.toFixed(2)} ${ex.toFixed(2)},${ey.toFixed(2)}`;
      }
      return d + 'Z';
    }

    function renderCarousel() {
      const W = ugcDeck.clientWidth;
      const H = ugcDeck.clientHeight;
      const count = ringCards.length;
      if (!W || !H || count === 0) return;

      const isMobile = W <= 820;
      const u = isMobile ? W / 640 : W / 1440;
      const center = (W / u) / 2;
      const halfSpan = Math.max(center - 14, 120);
      const baseYc = (H / u) * 0.52;
      const totalSpan = count * PITCH;
      const halfLoop = totalSpan / 2;
      const cornerRadius = 15 * u;

      for (let i = 0; i < count; i++) {
        const card = ringCards[i];
        let t = ((i * PITCH - scrollOffset) % totalSpan + totalSpan) % totalSpan;
        if (t > halfLoop) t -= totalSpan;

        const normT = t / halfSpan;
        const x = center + t * (1 + 0.083 * normT * normT);
        const d = Math.abs(x - center) / halfSpan;
        const w = 170 + 48 * d * d;

        const xL = x - w / 2;
        const xR = x + w / 2;
        const qL = Math.abs(xL - center) / halfSpan;
        const qR = Math.abs(xR - center) / halfSpan;

        const hL = 280 + 92 * Math.pow(qL, 2.6);
        const hR = 280 + 92 * Math.pow(qR, 2.6);
        const yc = baseYc - 12 * d * d;

        const pxL = xL * u;
        const pw = w * u;
        const pxR = pxL + pw;

        if (pxR < -60 || pxL > W + 60) {
          card.style.visibility = 'hidden';
          card.style.pointerEvents = 'none';
          continue;
        }

        const pyLT = (yc - hL / 2) * u;
        const pyLB = (yc + hL / 2) * u;
        const pyRT = (yc - hR / 2) * u;
        const pyRB = (yc + hR / 2) * u;

        const topPx = Math.min(pyLT, pyRT);
        const boxH = Math.max(pyLB, pyRB) - topPx;
        const pathStr = buildRoundedQuadPath(
          pw,
          pyLT - topPx,
          pyRT - topPx,
          pyRB - topPx,
          pyLB - topPx,
          cornerRadius
        );

        card.style.visibility = 'visible';
        card.style.pointerEvents = 'auto';
        card.style.width = `${pw.toFixed(2)}px`;
        card.style.height = `${boxH.toFixed(2)}px`;
        card.style.transform = `translate3d(${pxL.toFixed(2)}px, ${topPx.toFixed(2)}px, 0)`;
        card.style.clipPath = `path('${pathStr}')`;
        card.style.zIndex = String(100 - Math.round(d * 40));
      }
    }

    function tickCarousel(rafNow) {
      const animTime = typeof clockAnim.currentTime === 'number' ? clockAnim.currentTime : null;
      const now = animTime !== null && animTime > 0 ? animTime : (rafNow || performance.now());
      if (lastTime === null) lastTime = now;
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;

      if (!isDragging) {
        if (!prefersReduced) {
          scrollOffset += (AUTO_SPEED + velocity) * dt;
        } else if (Math.abs(velocity) > 0.5) {
          scrollOffset += velocity * dt;
        }
        // Decay fling velocity ~95% per second
        velocity *= Math.pow(0.05, dt);
        if (Math.abs(velocity) < 0.25) velocity = 0;
      }

      renderCarousel();
      requestAnimationFrame(tickCarousel);
    }

    function applyUgcFilter(cat, activeBtn) {
      ugcDeck.querySelectorAll('.reel-card[data-clone="true"]').forEach(function (el) {
        el.remove();
      });

      const visibleCards = [];
      baseReelCards.forEach(function (card) {
        const cardCat = card.getAttribute('data-category');
        const show = cat === 'all' || cardCat === cat;
        card.classList.remove('is-entering');
        card.classList.toggle('is-hidden', !show);
        if (show) {
          card.style.animationDelay = `${Math.min(visibleCards.length, 6) * 35}ms`;
          void card.offsetWidth;
          card.classList.add('is-entering');
          visibleCards.push(card);
        }
      });

      ringCards = visibleCards.slice();
      if (visibleCards.length > 0 && visibleCards.length < 10) {
        let idx = 0;
        while (ringCards.length < 10) {
          const clone = visibleCards[idx % visibleCards.length].cloneNode(true);
          clone.setAttribute('data-clone', 'true');
          clone.setAttribute('aria-hidden', 'true');
          clone.setAttribute('tabindex', '-1');
          ugcDeck.appendChild(clone);
          ringCards.push(clone);
          idx++;
        }
      }

      scrollOffset = 0;
      velocity = 0;
      renderCarousel();

      filterBtns.forEach(function (btn) {
        const isCurrent = btn === activeBtn;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });

      positionPill(ugcFilterBar, ugcFilterPill, activeBtn);
      if (ugcCountLabel) {
        ugcCountLabel.textContent = `${visibleCards.length} SHORT-FORM FILMS // SELECT ANY REEL TO WATCH IN 9:16`;
      }
    }

    ugcDeck.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      dragMoved = false;
      suppressNextClick = false;
      activePointerId = e.pointerId;
      startX = e.clientX;
      lastX = e.clientX;
      velocity = 0;
    });

    ugcDeck.addEventListener('pointermove', function (e) {
      if (!isDragging || e.pointerId !== activePointerId) return;
      const dx = e.clientX - lastX;
      const totalDx = Math.abs(e.clientX - startX);
      if (!dragMoved && totalDx > 6) {
        dragMoved = true;
        suppressNextClick = true;
        ugcDeck.classList.add('is-dragging');
        try { ugcDeck.setPointerCapture(e.pointerId); } catch (_) {}
      }
      if (dragMoved) {
        const W = ugcDeck.clientWidth || 1440;
        const u = W <= 820 ? W / 640 : W / 1440;
        const du = -dx / u;
        scrollOffset += du;
        // Instantaneous velocity estimate in u/s (~60fps frame)
        velocity = velocity * 0.4 + (du * 60) * 0.6;
        renderCarousel();
      }
      lastX = e.clientX;
    });

    function endDrag(e) {
      if (!isDragging || e.pointerId !== activePointerId) return;
      isDragging = false;
      ugcDeck.classList.remove('is-dragging');
      if (dragMoved) {
        try { ugcDeck.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      activePointerId = null;
    }

    ugcDeck.addEventListener('pointerup', endDrag);
    ugcDeck.addEventListener('pointercancel', endDrag);
    ugcDeck.addEventListener('click', function (e) {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressNextClick = false;
      }
    }, true);

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyUgcFilter(btn.getAttribute('data-ugc-filter'), btn);
      });
    });

    const initialFilter = filterBtns.find(function (b) { return b.classList.contains('is-active'); }) || filterBtns[0];
    applyUgcFilter(initialFilter ? initialFilter.getAttribute('data-ugc-filter') : 'all', initialFilter);
    requestAnimationFrame(tickCarousel);

    window.addEventListener('resize', function () {
      const current = filterBtns.find(function (b) { return b.classList.contains('is-active'); });
      positionPill(ugcFilterBar, ugcFilterPill, current);
      renderCarousel();
    });

    if (ugcDeckPrev) {
      ugcDeckPrev.addEventListener('click', function () {
        if (prefersReduced) {
          scrollOffset -= PITCH;
          renderCarousel();
        } else {
          velocity = -620;
        }
      });
    }
    if (ugcDeckNext) {
      ugcDeckNext.addEventListener('click', function () {
        if (prefersReduced) {
          scrollOffset += PITCH;
          renderCarousel();
        } else {
          velocity = 620;
        }
      });
    }
  }

  /* ---------- 7. AI SYSTEMS INTERACTIVE TOPOLOGY ---------- */
  const topoData = [
    {
      tag: 'STAGE 01 // TRIGGER',
      title: 'Inbound Customer Touchpoint',
      desc: 'Calls, website forms, or social DMs enter a unified webhook endpoint with zero dropped inquiries—even after business hours.',
      protocol: 'REST Webhook / Voice SIP',
      output: 'Structured Lead Payload'
    },
    {
      tag: 'STAGE 02 // INTAKE',
      title: '24/7 AI Voice Receptionist',
      desc: 'Conversational front-desk agent greets callers naturally, answers baseline service questions, and collects contact & timeline details.',
      protocol: 'Low-Latency Voice Stream',
      output: 'Verified Caller Intent'
    },
    {
      tag: 'STAGE 03 // COGNITION',
      title: 'Autonomous AI Agent',
      desc: 'Evaluates project requirements against your offer criteria, extracts structured variables, and routes edge cases to a human handoff.',
      protocol: 'n8n Tool-Calling Agent',
      output: 'Qualified Brief Object'
    },
    {
      tag: 'STAGE 04 // LOGIC',
      title: 'Deterministic Decision Routing',
      desc: 'Conditional workflow branches determine priority tier, matching timezone slots, and appropriate discovery calendar links.',
      protocol: 'n8n Conditional Router',
      output: 'Priority & Action Path'
    },
    {
      tag: 'STAGE 05 // PERSISTENCE',
      title: 'Connected CRM Architecture',
      desc: 'Automatically creates or updates deal cards, attaches full call transcripts, and keeps pipeline stages synchronized without manual typing.',
      protocol: 'Bi-Directional CRM API',
      output: 'Synced Pipeline Record'
    },
    {
      tag: 'STAGE 06 // ACTION',
      title: 'Scheduled Booking & Follow-Up',
      desc: 'Confirms a 30-minute Calendly slot, fires confirmation emails/SMS reminders, and triggers timely follow-up if no slot is selected.',
      protocol: 'Calendly + Notification Hook',
      output: 'Confirmed Calendar Event'
    }
  ];

  const topoNodes = Array.from(document.querySelectorAll('.topo-node[data-node]'));
  const topoTag = document.getElementById('topoTag');
  const topoTitle = document.getElementById('topoTitle');
  const topoDesc = document.getElementById('topoDesc');
  const topoProtocol = document.getElementById('topoProtocol');
  const topoOutput = document.getElementById('topoOutput');

  if (topoNodes.length > 0 && topoTitle) {
    const topoReadout = document.getElementById('topoReadout');

    function selectTopo(idx) {
      const item = topoData[idx];
      if (!item) return;
      topoNodes.forEach(function (n) {
        const active = Number(n.getAttribute('data-node')) === idx;
        n.classList.toggle('is-active', active);
        n.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (topoTag) topoTag.textContent = item.tag;
      topoTitle.textContent = item.title;
      if (topoDesc) topoDesc.textContent = item.desc;
      if (topoProtocol) topoProtocol.textContent = item.protocol;
      if (topoOutput) topoOutput.textContent = item.output;

      if (topoReadout) {
        topoReadout.classList.remove('is-updating');
        void topoReadout.offsetWidth;
        topoReadout.classList.add('is-updating');
      }
    }

    topoNodes.forEach(function (node, idx) {
      node.addEventListener('click', function () {
        selectTopo(Number(node.getAttribute('data-node')));
      });
      node.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const next = topoNodes[(idx + dir + topoNodes.length) % topoNodes.length];
          next.focus();
          selectTopo(Number(next.getAttribute('data-node')));
        }
      });
    });
  }

  /* ---------- 8. DIMENSIONAL DRAWING SVG ENGINE (Client Delivery Blueprint) ---------- */
  function renderDimensionalSheet() {
    const svg = document.getElementById('blueprintSvg');
    if (!svg) return;
    const NS = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';

    function mk(tag, attrs, parent) {
      const el = document.createElementNS(NS, tag);
      for (const k in attrs) {
        if (attrs[k] !== null && attrs[k] !== undefined) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
      (parent || svg).appendChild(el);
      return el;
    }

    function tx(x, y, text, cls, attrs) {
      const el = mk('text', Object.assign({ x: x, y: y, class: cls || 'bp-dt' }, attrs || {}));
      el.textContent = text;
      return el;
    }

    // Defs: Arrow marker & 45-deg hatch pattern
    const defs = mk('defs', {});
    const marker = mk('marker', {
      id: 'bpArrow',
      viewBox: '0 0 10 10',
      refX: 10,
      refY: 5,
      markerWidth: 7,
      markerHeight: 7,
      orient: 'auto-start-reverse',
      markerUnits: 'userSpaceOnUse'
    }, defs);
    mk('path', { d: 'M0,1.7 L10,5 L0,8.3 z', class: 'bp-arrow' }, marker);

    const pat = mk('pattern', {
      id: 'bpHatch',
      width: 6,
      height: 6,
      patternUnits: 'userSpaceOnUse',
      patternTransform: 'rotate(45)'
    }, defs);
    mk('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: '#B9BAC0', 'stroke-width': 0.9 }, pat);

    // Outer Sheet Border
    mk('rect', { x: 16, y: 16, width: 1368, height: 508, rx: 14, class: 'bp-border' });

    // VIEW 1: CLIENT ACQUISITION PIPELINE PLAN (Left)
    tx(48, 56, '01 · ACQUISITION & CONVERSION FLOW', 'bp-vt');
    tx(48, 74, 'SCHEMATIC 1:1 · LEAD CAPTURE PIPELINE', 'bp-sl');

    mk('rect', { x: 86, y: 118, width: 420, height: 320, rx: 16, fill: 'url(#bpHatch)', stroke: '#767A85', 'stroke-width': 0.8, 'stroke-dasharray': '8 3 2 3' });
    mk('rect', { x: 102, y: 134, width: 388, height: 288, rx: 14, class: 'bp-obj' });

    // 3 Client System Stages
    mk('rect', { x: 122, y: 156, width: 348, height: 68, rx: 8, class: 'bp-well' });
    mk('rect', { x: 134, y: 168, width: 212, height: 44, rx: 4, class: 'bp-slot' });
    tx(144, 194, '01 · 9:16 UGC INBOUND', 'bp-sl');
    mk('rect', { x: 356, y: 170, width: 102, height: 40, rx: 20, class: 'bp-hug' });
    tx(407, 194, '3S HOOK', 'bp-sl', { 'text-anchor': 'middle' });

    mk('rect', { x: 122, y: 240, width: 348, height: 84, rx: 8, class: 'bp-well' });
    mk('rect', { x: 134, y: 254, width: 214, height: 56, rx: 4, class: 'bp-slot' });
    tx(144, 286, '02 · WEB FLAGSHIP · QUALIFY', 'bp-sl');
    mk('rect', { x: 360, y: 262, width: 98, height: 40, rx: 8, class: 'bp-hug' });
    tx(409, 286, 'BOOK CALL', 'bp-sl', { 'text-anchor': 'middle' });

    mk('rect', { x: 122, y: 340, width: 348, height: 62, rx: 8, class: 'bp-well' });
    tx(138, 375, '03 · AI VOICE + N8N CRM SYNC · 24/7', 'bp-sl');

    // Flow Centerline
    mk('line', { x1: 296, y1: 110, x2: 296, y2: 448, class: 'bp-cl' });

    // System Scope Callouts (Zero CSS/PX leaks)
    mk('line', { x1: 102, y1: 130, x2: 102, y2: 96, class: 'bp-ext' });
    mk('line', { x1: 490, y1: 130, x2: 490, y2: 96, class: 'bp-ext' });
    mk('line', { x1: 102, y1: 103, x2: 490, y2: 103, class: 'bp-dl', 'marker-start': 'url(#bpArrow)', 'marker-end': 'url(#bpArrow)' });
    tx(296, 97, 'E1 · FULL-FUNNEL ACQUISITION SPAN', 'bp-dt', { 'text-anchor': 'middle' });

    mk('line', { x1: 98, y1: 134, x2: 52, y2: 134, class: 'bp-ext' });
    mk('line', { x1: 98, y1: 422, x2: 52, y2: 422, class: 'bp-ext' });
    mk('line', { x1: 58, y1: 134, x2: 58, y2: 422, class: 'bp-dl', 'marker-start': 'url(#bpArrow)', 'marker-end': 'url(#bpArrow)' });
    tx(50, 278, 'S1 = 06 DELIVERY PHASES', 'bp-dt', { 'text-anchor': 'middle', transform: 'rotate(-90 50 278)' });

    mk('line', { x1: 102, y1: 426, x2: 102, y2: 460, class: 'bp-ext' });
    mk('line', { x1: 122, y1: 404, x2: 122, y2: 460, class: 'bp-ext' });
    mk('line', { x1: 80, y1: 454, x2: 102, y2: 454, class: 'bp-dl', 'marker-end': 'url(#bpArrow)' });
    mk('line', { x1: 144, y1: 454, x2: 122, y2: 454, class: 'bp-dl', 'marker-end': 'url(#bpArrow)' });
    tx(168, 458, 'T1 = 30 MIN STRATEGY INTAKE', 'bp-dt');

    mk('circle', { cx: 484, cy: 140, r: 2.2, fill: '#111216' });
    mk('polyline', { points: '484,140 510,114 526,114', class: 'bp-dl' });
    tx(530, 118, '24/7 SLA', 'bp-dt');

    // VIEW 2: EXPLODED STACK LAYERS (Top 01 -> Bottom 04)
    tx(576, 56, '02 · EXPLODED DELIVERY LAYERS', 'bp-vt');
    tx(576, 74, 'AXONOMETRIC · ATTENTION TO CRM', 'bp-sl');

    const layerSpecs = [
      { z: 204, fill: '#FFFFFF', label: '01 · 9:16 UGC FILM', code: '11 REELS · PRODUCT HOOKS' },
      { z: 136, fill: '#FFFFFF', label: '02 · WEB CONVERSION', code: '5 PRODUCTION BUILDS' },
      { z: 68, fill: '#F4F3EF', label: '03 · AI VOICE & N8N', code: 'TRIAGE · CALENDLY BOOKING' },
      { z: 0, fill: '#E7E4DC', label: '04 · CRM PIPELINE', code: 'PERSISTENT DEAL RECORDS' }
    ];

    layerSpecs.forEach(function (layer) {
      const baseY = 392 - layer.z;
      const g = mk('g', { transform: `translate(610, ${baseY})`, class: 'bp-iso-layer' });
      const plate = mk('g', { class: 'bp-iso-plate' }, g);
      mk('polygon', {
        points: '0,0 172,-34 220,16 48,50',
        fill: layer.fill,
        stroke: '#111216',
        'stroke-width': 1.4,
        'stroke-linejoin': 'round'
      }, plate);
      mk('line', { x1: 220, y1: 16, x2: 252, y2: 16, class: 'bp-dl' }, plate);
      mk('circle', { cx: 220, cy: 16, r: 2, fill: '#111216' }, plate);
      const t1 = mk('text', { x: 260, y: 13, class: 'bp-dt' }, plate);
      t1.textContent = layer.label;
      const t2 = mk('text', { x: 260, y: 27, class: 'bp-sl' }, plate);
      t2.textContent = layer.code;
    });

    // VIEW 3: DELIVERABLE SPECIFICATION TABLE (Right)
    tx(1140, 56, '03 · DELIVERY SPECIFICATIONS', 'bp-vt');
    tx(1140, 74, 'PRACTICES & OUTPUTS', 'bp-sl');

    const rows = [
      ['CODE', 'PRACTICE', 'DELIVERABLE'],
      ['P1', 'web-builds', '5 DEMOS'],
      ['P2', 'ugc-films', '11 REELS'],
      ['P3', 'ai-agents', '3 SYSTEMS'],
      ['D1', 'intake', 'CALENDLY'],
      ['T1', 'call-slot', '30 MIN'],
      ['S1', 'roadmap', '6 PHASES'],
      ['A1', 'voice-ai', '24/7 LIVE'],
      ['A2', 'workflow', 'N8N + CRM'],
      ['R1', 'scope', 'WORLDWIDE'],
      ['C1', 'certified', '2 VERIFIED']
    ];

    let ty = 104;
    rows.forEach(function (row, idx) {
      const rowH = idx === 0 ? 28 : 30;
      mk('rect', {
        x: 1140,
        y: ty,
        width: 216,
        height: rowH,
        fill: idx === 0 ? '#111216' : (idx % 2 === 1 ? '#FAF9F6' : '#FFFFFF'),
        stroke: '#111216',
        'stroke-width': 0.8
      });
      const fillCol = idx === 0 ? '#FFFFFF' : '#111216';
      const c1 = mk('text', { x: 1150, y: ty + 19, class: 'bp-sl', style: `fill:${fillCol};font-weight:600;` });
      c1.textContent = row[0];
      const c2 = mk('text', { x: 1200, y: ty + 19, class: 'bp-sl', style: `fill:${fillCol};` });
      c2.textContent = row[1];
      const c3 = mk('text', { x: 1346, y: ty + 19, class: 'bp-sl', 'text-anchor': 'end', style: `fill:${fillCol};font-weight:600;` });
      c3.textContent = row[2];
      ty += rowH;
    });

    tx(48, 498, 'NOTE: EVERY ENGAGEMENT INTEGRATES CLEAR MESSAGING, PRODUCT MEDIA, AND AUTOMATED INTAKE INTO ONE MEASURABLE SYSTEM.', 'bp-sl');
  }
  renderDimensionalSheet();

  /* ---------- 9. ACCESSIBLE VIDEO & CERTIFICATE MODALS ---------- */
  const videoModal = document.getElementById('videoModal');
  const modalContainer = document.getElementById('modalContainer');
  const modalVideoFrame = document.getElementById('modalVideoFrame');
  const modalTitle = document.getElementById('modalTitle');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  const certModal = document.getElementById('certModal');
  const certModalImgWrap = document.getElementById('certModalImgWrap');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalIssuer = document.getElementById('certModalIssuer');
  const certModalId = document.getElementById('certModalId');
  const certModalDate = document.getElementById('certModalDate');
  const certModalSignatory = document.getElementById('certModalSignatory');
  const certModalDirectLink = document.getElementById('certModalDirectLink');
  const certModalCloseBtn = document.getElementById('certModalCloseBtn');

  let lastFocusEl = null;
  const siteHeader = document.getElementById('siteHeader');
  const mainContent = document.getElementById('mainContent');

  function setPageInert(isInert) {
    if (siteHeader) siteHeader.inert = isInert;
    if (mainContent) mainContent.inert = isInert;
  }

  function openVideoModal(videoId, title, isPortrait) {
    if (!videoModal || !modalVideoFrame) return;
    lastFocusEl = document.activeElement;
    setPageInert(true);
    if (modalTitle) modalTitle.textContent = title || 'Project Walkthrough';
    if (modalContainer) modalContainer.classList.toggle('is-portrait', Boolean(isPortrait));

    modalVideoFrame.innerHTML =
      `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&modestbranding=1&playsinline=1" ` +
      `title="${(title || 'Video Demo').replace(/"/g, '&quot;')}" ` +
      `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;

    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) setTimeout(function () { modalCloseBtn.focus(); }, 40);
  }

  function closeVideoModal() {
    if (!videoModal || !modalVideoFrame || !videoModal.classList.contains('is-open')) return;
    videoModal.classList.remove('is-open');
    videoModal.setAttribute('aria-hidden', 'true');
    modalVideoFrame.innerHTML = '';
    setPageInert(false);
    document.body.style.overflow = '';
    if (lastFocusEl && typeof lastFocusEl.focus === 'function') lastFocusEl.focus();
  }

  function openCertModal(btn) {
    if (!certModal || !certModalImgWrap) return;
    lastFocusEl = document.activeElement;
    setPageInert(true);
    const imgSrc = btn.getAttribute('data-cert-img') || '';
    const origSrc = btn.getAttribute('data-cert-orig') || imgSrc;
    const title = btn.getAttribute('data-cert-title') || 'Credential Preview';

    certModalImgWrap.innerHTML = '';
    if (imgSrc) {
      const img = document.createElement('img');
      img.src = imgSrc;
      img.alt = title;
      certModalImgWrap.appendChild(img);
    }

    if (certModalTitle) certModalTitle.textContent = title;
    if (certModalIssuer) certModalIssuer.textContent = btn.getAttribute('data-cert-issuer') || 'OFFICIAL CREDENTIAL';
    if (certModalId) certModalId.textContent = btn.getAttribute('data-cert-id') || '';
    if (certModalDate) certModalDate.textContent = btn.getAttribute('data-cert-date') || '';
    if (certModalSignatory) certModalSignatory.textContent = btn.getAttribute('data-cert-signatory') || '';
    if (certModalDirectLink) certModalDirectLink.href = origSrc || '#';

    certModal.classList.add('is-open');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (certModalCloseBtn) setTimeout(function () { certModalCloseBtn.focus(); }, 40);
  }

  function closeCertModal() {
    if (!certModal || !certModal.classList.contains('is-open')) return;
    certModal.classList.remove('is-open');
    certModal.setAttribute('aria-hidden', 'true');
    if (certModalImgWrap) certModalImgWrap.innerHTML = '';
    setPageInert(false);
    document.body.style.overflow = '';
    if (lastFocusEl && typeof lastFocusEl.focus === 'function') lastFocusEl.focus();
  }

  document.addEventListener('click', function (e) {
    const videoTrigger = e.target.closest('[data-video-id]');
    if (videoTrigger) {
      e.preventDefault();
      const id = videoTrigger.getAttribute('data-video-id');
      const title = videoTrigger.getAttribute('data-video-title') || 'Project Demo';
      const portrait = videoTrigger.getAttribute('data-portrait') === 'true';
      if (id) openVideoModal(id, title, portrait);
      return;
    }

    const certTrigger = e.target.closest('[data-cert-img]');
    if (certTrigger) {
      e.preventDefault();
      openCertModal(certTrigger);
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeVideoModal);
  if (videoModal) {
    videoModal.addEventListener('click', function (e) {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  if (certModalCloseBtn) certModalCloseBtn.addEventListener('click', closeCertModal);
  if (certModal) {
    certModal.addEventListener('click', function (e) {
      if (e.target === certModal) closeCertModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setDrawer(false);
      closeVideoModal();
      closeCertModal();
    }
  });

  /* ---------- 10. GSAP + SCROLLTRIGGER + LENIS SMOOTH SCROLL ---------- */
  if (typeof window.gsap !== 'undefined') {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    if (!prefersReduced && typeof window.Lenis !== 'undefined') {
      const lenis = new window.Lenis({
        duration: 1.05,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }
      });

      if (ScrollTrigger) {
        lenis.on('scroll', ScrollTrigger.update);
      }
      gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);

      document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
          const href = anchor.getAttribute('href');
          if (!href || href === '#') return;
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -68 });
          }
        });
      });
    }

    // Hero Entrance Choreography (Lead -> Support -> Stage, under 650ms)
    gsap.from('.title-reveal', {
      yPercent: 100,
      opacity: 0,
      duration: 0.56,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.from(['.hero-workspace .stage-console', '.hero-workspace .portrait-dossier'], {
      y: 20,
      opacity: 0,
      duration: 0.52,
      stagger: 0.1,
      delay: 0.10,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (ScrollTrigger) {
      // Razor Top Scroll Progress Bar
      const scrollProgress = document.getElementById('scrollProgress');
      if (scrollProgress) {
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: function (self) {
            scrollProgress.style.transform = `scaleX(${self.progress})`;
          }
        });
      }

      // Clipped Optical Depth Parallax inside Hero Stage & Portrait Well
      const heroPortraitImg = document.querySelector('.hero .portrait-img');
      if (heroPortraitImg) {
        gsap.fromTo(heroPortraitImg, { y: 12, scale: 1.08 }, {
          y: -48,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5
          }
        });
      }

      const heroBrowserShot = document.querySelector('.hero .browser-shot');
      if (heroBrowserShot) {
        gsap.fromTo(heroBrowserShot, { y: -10, scale: 1.06 }, {
          y: 36,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5
          }
        });
      }

      const pinStage = document.getElementById('stackPinStage');
      const chapters = Array.from(document.querySelectorAll('.stack-chapter'));
      const plates = Array.from(document.querySelectorAll('.layer-plate'));
      const progressFill = document.getElementById('stackProgressFill');

      function setActiveStack(activeIdx, progressVal) {
        chapters.forEach(function (ch, idx) {
          ch.classList.toggle('is-active', idx === activeIdx);
        });
        plates.forEach(function (pl, idx) {
          pl.classList.toggle('is-active', idx === activeIdx);
        });
        if (progressFill && typeof progressVal === 'number') {
          progressFill.style.transform = `scaleX(${Math.max(0.18, Math.min(1, progressVal))})`;
        }
      }

      if (plates.length) plates[0].classList.add('is-active');

      chapters.forEach(function (ch, idx) {
        ch.addEventListener('click', function () {
          setActiveStack(idx, (idx + 1) / chapters.length);
        });
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px)', function () {
        const layerTop = document.querySelector('.layer-plate-top');
        const layerMid = document.querySelector('.layer-plate-mid');
        const layerBot = document.querySelector('.layer-plate-bot');

        if (!pinStage || !layerTop || !layerMid || !layerBot) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinStage,
            start: 'top top+=68',
            end: '+=140%',
            pin: true,
            scrub: 0.55,
            onUpdate: function (self) {
              const p = self.progress;
              const activeIdx = p < 0.34 ? 0 : (p < 0.68 ? 1 : 2);
              setActiveStack(activeIdx, p);
            }
          }
        });

        tl.to(layerTop, { y: -116, scale: 1.03, ease: 'none' }, 0)
          .to(layerMid, { y: 0, scale: 1.0, ease: 'none' }, 0)
          .to(layerBot, { y: 116, scale: 0.97, ease: 'none' }, 0);
      });

      mm.add('(max-width: 959px)', function () {
        if (!pinStage) return;

        ScrollTrigger.create({
          trigger: pinStage,
          start: 'top 72%',
          end: 'bottom 35%',
          scrub: 0.4,
          onUpdate: function (self) {
            const p = self.progress;
            const activeIdx = p < 0.34 ? 0 : (p < 0.68 ? 1 : 2);
            setActiveStack(activeIdx, p);
          }
        });

        plates.forEach(function (plate, idx) {
          gsap.fromTo(plate, { y: 28 + idx * 10, scale: 0.96 }, {
            y: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: plate,
              start: 'top 95%',
              end: 'top 56%',
              scrub: 0.45
            }
          });
        });
      });

      gsap.utils.toArray('.section-head').forEach(function (head) {
        gsap.from(head, {
          y: 16,
          duration: 0.44,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: head,
            start: 'top 92%',
            once: true
          }
        });
      });

      gsap.utils.toArray('.editorial-card').forEach(function (card, idx) {
        gsap.from(card, {
          y: 16,
          duration: 0.42,
          delay: (idx % 3) * 0.04,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            once: true
          }
        });
      });

      gsap.utils.toArray('.process-phase').forEach(function (step, idx) {
        gsap.from(step, {
          y: 14,
          duration: 0.38,
          delay: (idx % 3) * 0.04,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: step,
            start: 'top 92%',
            once: true
          }
        });
      });

      gsap.utils.toArray('.principle-item, .cert-card').forEach(function (item, idx) {
        gsap.from(item, {
          y: 14,
          duration: 0.40,
          delay: (idx % 2) * 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: item,
            start: 'top 92%',
            once: true
          }
        });
      });

      // Dimensional Drawing Isometric Stack Lift Reveal
      const blueprintWrap = document.getElementById('blueprintSvg');
      if (blueprintWrap) {
        const isoPlates = Array.from(blueprintWrap.querySelectorAll('.bp-iso-plate'));
        if (isoPlates.length) {
          gsap.from(isoPlates, {
            y: 14,
            duration: 0.48,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: blueprintWrap,
              start: 'top 88%',
              once: true
            }
          });
        }
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          ScrollTrigger.refresh();
        });
      }
    }
  }
})();
