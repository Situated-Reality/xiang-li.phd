(() => {
  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Quiet Light / Dark theme toggle (with light/dark logo asset switching)
  const themeBtn = document.querySelector('[data-theme-toggle]');
  const themedImgs = Array.from(document.querySelectorAll('img[data-light-src][data-dark-src]'));
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    const isDark = theme === 'dark';
    if (themeMeta) {
      themeMeta.content = isDark ? '#0c141c' : '#ffffff';
    }
    themedImgs.forEach((img) => {
      const targetSrc = isDark ? img.dataset.darkSrc : img.dataset.lightSrc;
      if (targetSrc && img.getAttribute('src') !== targetSrc) {
        img.setAttribute('src', targetSrc);
      }
    });
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      themeBtn.setAttribute('title', isDark ? 'Light mode' : 'Dark mode');
      themeBtn.textContent = isDark ? '☀' : '☾';
    }
  };
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('xl-theme', next);
      } catch (e) {}
      applyTheme(next);
    });
  }

  // 2. Mobile navigation drawer
  const navToggle = document.querySelector('[data-nav-toggle]');
  const topNav = document.querySelector('[data-top-nav]');
  if (navToggle && topNav) {
    navToggle.addEventListener('click', () => {
      const open = topNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });

    topNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        topNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Portrait photo / illustration: hover automatic (CSS) + tap toggle on touch devices
  const portraitBox = document.querySelector('[data-portrait-box]');
  if (portraitBox) {
    portraitBox.addEventListener('click', () => {
      const isIllus = portraitBox.dataset.mode === 'illustration';
      portraitBox.dataset.mode = isIllus ? 'photo' : 'illustration';
    });
  }

  // 4. Inline email copy
  const copyBtn = document.querySelector('[data-copy-email]');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.copyEmail;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = '[copied]';
        copyBtn.dataset.copied = 'true';
        setTimeout(() => {
          copyBtn.textContent = '[copy]';
          delete copyBtn.dataset.copied;
        }, 1800);
      } catch (e) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 5. Selected works filter (on /research/)
  const filterBtns = Array.from(document.querySelectorAll('[data-pub-filter]'));
  const pubRows = Array.from(document.querySelectorAll('[data-pub-tags]'));
  const pubCount = document.querySelector('[data-pub-count]');
  if (filterBtns.length && pubRows.length) {
    const updateFilter = (filter) => {
      let visible = 0;
      pubRows.forEach((row) => {
        const tags = (row.dataset.pubTags || '').split(/\s+/);
        const show = filter === 'all' || tags.includes(filter);
        row.hidden = !show;
        if (show) visible += 1;
      });
      filterBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.pubFilter === filter));
      });
      if (pubCount) {
        pubCount.textContent =
          filter === 'all'
            ? `${visible} selected works`
            : filter === 'award'
              ? `${visible} award-recognised works`
              : `${visible} first / senior author works`;
      }
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => updateFilter(btn.dataset.pubFilter));
    });
  }

  // 6. Delicate Architectural Spatial Linework Canvas (Background Depth & Parallax)
  const canvas = document.getElementById('spatial-lines');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = 1;

    const target = { x: 0.15, y: -0.1, scroll: 0, rawX: -9999, rawY: -9999, active: false };
    const state = { x: 0.15, y: -0.1, scroll: 0 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    window.addEventListener(
      'pointermove',
      (e) => {
        target.x = (e.clientX / Math.max(1, width) - 0.5) * 2;
        target.y = (e.clientY / Math.max(1, height) - 0.5) * 2;
        target.rawX = e.clientX;
        target.rawY = e.clientY;
        target.active = true;
      },
      { passive: true }
    );

    window.addEventListener(
      'pointerleave',
      () => {
        target.active = false;
      },
      { passive: true }
    );

    window.addEventListener(
      'scroll',
      () => {
        const maxS = Math.max(1, document.documentElement.scrollHeight - height);
        target.scroll = window.scrollY / maxS;
      },
      { passive: true }
    );

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = root.dataset.theme === 'dark';
      const lineBase = isDark ? 'rgba(130, 175, 185, 0.085)' : 'rgba(28, 52, 60, 0.052)';
      const lineTeal = isDark ? 'rgba(43, 212, 200, 0.16)' : 'rgba(0, 143, 134, 0.11)';
      const lineOrange = isDark ? 'rgba(255, 156, 99, 0.24)' : 'rgba(230, 104, 50, 0.18)';

      const marginW = Math.max(0, (width - 840) / 2);
      const vx = width * 0.5 + state.x * 42;
      const vy = height * (0.28 + state.scroll * 0.22) + state.y * 28;

      ctx.lineWidth = 1;

      if (marginW > 44) {
        const leftEdge = Math.round(marginW - 28) + 0.5;
        const rightEdge = Math.round(width - marginW + 28) + 0.5;

        ctx.strokeStyle = lineBase;
        ctx.beginPath();
        ctx.moveTo(leftEdge, 0);
        ctx.lineTo(leftEdge, height);
        ctx.moveTo(rightEdge, 0);
        ctx.lineTo(rightEdge, height);
        ctx.stroke();

        const shiftX = state.x * 10;
        const shiftY = (state.scroll * 120) % 120;

        const rayCount = 6;
        for (let i = 0; i < rayCount; i++) {
          const t = (i + 0.5) / rayCount;
          const anchorY = t * height + (state.scroll - 0.5) * 60;

          ctx.strokeStyle = i % 3 === 1 ? lineTeal : lineBase;
          ctx.beginPath();
          ctx.moveTo(0, anchorY - state.y * 18);
          ctx.lineTo(leftEdge + shiftX * 0.4, anchorY + (vy - anchorY) * 0.22);
          ctx.moveTo(width, anchorY + state.y * 14);
          ctx.lineTo(rightEdge + shiftX * 0.4, anchorY + (vy - anchorY) * 0.22);
          ctx.stroke();
        }

        const planeOffsetY = state.y * 16 - state.scroll * 90;
        const leftPlaneX = Math.max(24, leftEdge * 0.42) + shiftX * 0.8;
        const rightPlaneX = width - Math.max(24, leftEdge * 0.42) + shiftX * 0.8;

        const ly = height * 0.34 + planeOffsetY * 0.45;
        ctx.strokeStyle = lineTeal;
        ctx.beginPath();
        ctx.moveTo(leftPlaneX - 36, ly - 24);
        ctx.lineTo(leftPlaneX + 34, ly - 44);
        ctx.lineTo(leftPlaneX + 46, ly + 42);
        ctx.lineTo(leftPlaneX - 24, ly + 62);
        ctx.closePath();
        ctx.stroke();

        const ry = height * 0.66 - planeOffsetY * 0.38;
        ctx.strokeStyle = lineBase;
        ctx.beginPath();
        ctx.moveTo(rightPlaneX - 42, ry - 32);
        ctx.lineTo(rightPlaneX + 36, ry - 14);
        ctx.lineTo(rightPlaneX + 24, ry + 64);
        ctx.lineTo(rightPlaneX - 54, ry + 46);
        ctx.closePath();
        ctx.stroke();

        for (let y = -120; y < height + 120; y += 120) {
          const ty = Math.round(y - shiftY) + 0.5;
          const isAccent = Math.abs(Math.round(y / 120)) % 3 === 1;
          ctx.strokeStyle = isAccent ? lineOrange : lineTeal;
          ctx.beginPath();
          ctx.moveTo(leftEdge - 6, ty);
          ctx.lineTo(leftEdge + 6, ty);
          ctx.moveTo(rightEdge - 6, ty);
          ctx.lineTo(rightEdge + 6, ty);
          ctx.stroke();
        }
      }

      if (target.active && !prefersReducedMotion) {
        const px = target.rawX;
        const py = target.rawY;
        const inLeftMargin = px < marginW - 10;
        const inRightMargin = px > width - marginW + 10;
        const alphaScale = inLeftMargin || inRightMargin ? 1 : 0.35;

        ctx.save();
        ctx.globalAlpha = alphaScale;
        ctx.strokeStyle = lineOrange;
        ctx.beginPath();
        ctx.moveTo(px - 10, py);
        ctx.lineTo(px + 10, py);
        ctx.moveTo(px, py - 10);
        ctx.lineTo(px, py + 10);
        ctx.stroke();

        if (marginW > 44 && (inLeftMargin || inRightMargin)) {
          const railX = inLeftMargin ? marginW - 28 : width - marginW + 28;
          ctx.strokeStyle = lineTeal;
          ctx.setLineDash([2, 4]);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(railX, py);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      }
    };

    if (prefersReducedMotion) {
      draw();
    } else {
      const tick = () => {
        state.x += (target.x - state.x) * 0.06;
        state.y += (target.y - state.y) * 0.06;
        state.scroll += (target.scroll - state.scroll) * 0.08;
        draw();
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }
})();
