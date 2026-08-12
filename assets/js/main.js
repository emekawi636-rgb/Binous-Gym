/* ============================================================
   BINOUS GYM — interaction & motion engine
   ============================================================ */
(function () {
  'use strict';

  const DATA = window.BINOUS_DATA;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- helpers ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const fmt = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  /* ============================================================
     NAV
     ============================================================ */
  const nav = $('#nav');
  const burger = $('#navBurger');
  const mobileMenu = $('#mobileMenu');

  const onScrollNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  const toggleMenu = (open) => {
    const isOpen = open !== undefined ? open : !mobileMenu.classList.contains('is-open');
    mobileMenu.classList.toggle('is-open', isOpen);
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggleMenu());
  $$('.mobile-menu__links a').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleMenu(false); });

  /* ============================================================
     HERO LOAD SEQUENCE
     ============================================================ */
  const hero = $('#hero');
  const heroImg = $('.hero__img', hero);
  let heroLoaded = false;
  const finishHero = () => {
    if (heroLoaded) return;
    heroLoaded = true;
    hero.classList.add('is-loaded');
  };
  if (heroImg && heroImg.complete) finishHero();
  else heroImg.addEventListener('load', finishHero);
  window.addEventListener('load', () => setTimeout(finishHero, reduced ? 0 : 350));
  window.addEventListener('load', () => setTimeout(() => hero.classList.add('hero--settled'), 1700));

  /* ============================================================
     DATA RENDERING
     ============================================================ */

  /* --- Programs --- */
  const programsGrid = $('#programsGrid');
  if (programsGrid) {
    programsGrid.innerHTML = DATA.programs.map((p) => `
      <a href="${p.url}" class="program-card" data-cursor="OPEN" target="_blank" rel="noopener">
        <div class="program-card__media">
          <img class="program-card__img" src="${p.img}" alt="${p.alt}" loading="lazy" />
          <div class="program-card__shade"></div>
        </div>
        <div class="program-card__body">
          <div class="program-card__meta">
            <span class="program-card__tag">${p.level.split(' ')[0]}</span>
            <span class="program-card__kcal">${p.kcal}</span>
          </div>
          <h3 class="program-card__title">${p.name}</h3>
          <p class="program-card__desc">${p.desc}</p>
          <span class="program-card__link">Explore Program <span aria-hidden="true">→</span></span>
        </div>
      </a>`).join('');
  }

  const programStrip = $('#programStrip');
  if (programStrip) {
    programStrip.innerHTML = DATA.programStrip.map((s) => `<span class="strip-chip">${s}</span>`).join('');
  }

  /* --- Trainers --- */
  const trainersGrid = $('#trainersGrid');
  if (trainersGrid) {
    trainersGrid.innerHTML = DATA.trainers.map((t) => `
      <figure class="trainer-card">
        <img class="trainer-card__img" src="${t.img}" alt="${t.alt}" loading="lazy" />
        <div class="trainer-card__shade"></div>
        <span class="trainer-card__accent" aria-hidden="true"></span>
        <figcaption class="trainer-card__body">
          <p class="trainer-card__name">${t.name}</p>
          <p class="trainer-card__role">${t.role}</p>
        </figcaption>
      </figure>`).join('');
  }

  /* --- Facilities --- */
  const facilitiesGrid = $('#facilitiesGrid');
  if (facilitiesGrid) {
    facilitiesGrid.innerHTML = DATA.facilities.map((f, i) => `
      <div class="facility-card" data-cursor="VIEW">
        <img class="facility-card__img" src="${f.img}" alt="${f.alt}" loading="lazy" />
        <div class="facility-card__shade"></div>
        <div class="facility-card__body">
          <h3 class="facility-card__title"><span class="facility-card__num">0${i + 1} /</span> ${f.title}</h3>
          <p class="facility-card__desc">${f.desc}</p>
        </div>
      </div>`).join('');
  }

  const amenities = $('#amenities');
  if (amenities) {
    amenities.innerHTML = DATA.amenities.map((a) => `
      <div class="amenity">
        <span class="amenity__name">${a.name}</span>
        <span class="amenity__note">${a.note}</span>
      </div>`).join('');
  }

  /* --- Gallery --- */
  const galleryGrid = $('#galleryGrid');
  if (galleryGrid) {
    galleryGrid.innerHTML = DATA.gallery.map((g) => `
      <figure class="g-item ${g.cls}" data-parallax data-cursor="VIEW">
        <img src="${g.src}" alt="${g.alt}" loading="lazy" />
      </figure>`).join('');
  }

  /* --- Pricing --- */
  const pricingGrid = $('#pricingGrid');
  if (pricingGrid) {
    pricingGrid.innerHTML = DATA.membership.map((m) => `
      <div class="price-card${m.featured ? ' price-card--featured' : ''}">
        <h3 class="price-card__name">${m.name}</h3>
        <p class="price-card__price"><span class="price-card__currency">AED </span>${fmt(m.price)}</p>
        <p class="price-card__period">${m.period}</p>
        <p class="price-card__note">${m.note}</p>
        <a href="https://binousgym.com/contacts/" class="btn ${m.featured ? 'btn--primary' : 'btn--ghost'}" target="_blank" rel="noopener">Join Now</a>
      </div>`).join('');
  }

  const privateList = $('#privateList');
  if (privateList) {
    privateList.innerHTML = DATA.privateOptions.map((o) => `
      <div class="private-row">
        <span class="private-row__name">${o.name}</span>
        <span class="private-row__note">${o.note}</span>
        <span class="private-row__price">${o.price}</span>
      </div>`).join('');
  }

  const sessionList = $('#sessionList');
  if (sessionList) {
    sessionList.innerHTML = DATA.trainerSessions.map((s) => `
      <div class="session-row">
        <span class="session-row__qty">${s.qty}</span>
        <span class="session-row__price">${s.price}</span>
      </div>`).join('');
  }

  /* --- Reviews --- */
  const reviewsTrack = $('#reviewsTrack');
  const reviewsCarousel = $('#reviewsCarousel');
  const reviewsPrev = $('#reviewsPrev');
  const reviewsNext = $('#reviewsNext');
  const reviewsDots = $('#reviewsDots');

  let reviewIndex = 0;
  let reviewCount = 0;

  if (reviewsTrack) {
    reviewsTrack.innerHTML = DATA.reviews.map((r) => `
      <article class="review-card" draggable="false">
        <p class="review-card__stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}</p>
        <p class="review-card__text">${r.text}</p>
        <div class="review-card__author">
          <p class="review-card__name">${r.name}</p>
          <p class="review-card__detail">${r.detail}</p>
        </div>
      </article>`).join('');
    reviewCount = DATA.reviews.length;
    reviewsDots.innerHTML = DATA.reviews.map((_, i) =>
      `<button class="reviews__dot${i === 0 ? ' is-active' : ''}" data-i="${i}" aria-label="Go to review ${i + 1}"></button>`).join('');
  }

  const setReviewSlide = () => {
    const card = $('.review-card', reviewsTrack);
    if (!card) return;
    const gap = 18;
    const cardWidth = card.getBoundingClientRect().width + gap;
    const maxIndex = Math.max(0, reviewCount - Math.round(reviewsCarousel.clientWidth / cardWidth));
    reviewIndex = Math.max(0, Math.min(reviewIndex, maxIndex));
    reviewsTrack.style.transform = `translateX(-${reviewIndex * cardWidth}px)`;
    $$('.reviews__dot', reviewsDots).forEach((d, i) => d.classList.toggle('is-active', i === reviewIndex));
  };

  const reviewStep = (dir) => {
    const card = $('.review-card', reviewsTrack);
    if (!card) return;
    const cardWidth = card.getBoundingClientRect().width + 18;
    const maxIndex = Math.max(0, reviewCount - Math.round(reviewsCarousel.clientWidth / cardWidth));
    reviewIndex = Math.max(0, Math.min(reviewIndex + dir, maxIndex));
    setReviewSlide();
  };

  if (reviewsPrev) reviewsPrev.addEventListener('click', () => reviewStep(-1));
  if (reviewsNext) reviewsNext.addEventListener('click', () => reviewStep(1));
  if (reviewsDots) reviewsDots.addEventListener('click', (e) => {
    const dot = e.target.closest('.reviews__dot');
    if (!dot) return;
    reviewIndex = Number(dot.dataset.i);
    setReviewSlide();
  });

  /* drag / swipe */
  if (reviewsTrack) {
    let startX = 0, currentX = 0, dragging = false, moved = 0;
    reviewsTrack.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      currentX = e.clientX;
      reviewsTrack.style.transition = 'none';
      reviewsTrack.setPointerCapture(e.pointerId);
    });
    reviewsTrack.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      currentX = e.clientX;
      moved = currentX - startX;
      reviewsTrack.style.transform = `translateX(calc(${moved}px - ${reviewIndex * ($('.review-card', reviewsTrack).getBoundingClientRect().width + 18)}px))`;
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      reviewsTrack.style.transition = '';
      if (moved < -50) reviewStep(1);
      else if (moved > 50) reviewStep(-1);
      else setReviewSlide();
      moved = 0;
    };
    reviewsTrack.addEventListener('pointerup', endDrag);
    reviewsTrack.addEventListener('pointercancel', endDrag);
    reviewsTrack.addEventListener('pointerleave', endDrag);
    window.addEventListener('resize', setReviewSlide);
    setTimeout(setReviewSlide, 150);
  }

  /* ============================================================
     LINK POPULATION
     ============================================================ */
  const setLink = (id, href) => { const el = $(id); if (el) el.href = href; };
  setLink('#reviewsUrl', DATA.business.reviewsUrl);
  setLink('#directionsLink', DATA.business.mapsDirections);
  setLink('#waLink', DATA.business.whatsapp);
  setLink('#ctaWa', DATA.business.whatsapp);
  setLink('#footerWa', DATA.business.whatsapp);

  /* hours */
  const hoursList = $('#hoursList');
  if (hoursList) {
    hoursList.innerHTML = DATA.business.hours.map((h) =>
      `${h.days} <strong>${h.time}</strong>`).join('<br />');
  }

  /* ============================================================
     SCROLL REVEALS
     ============================================================ */
  const staggerGrids = [programsGrid, trainersGrid, facilitiesGrid, galleryGrid, pricingGrid, amenities, $('#statsGrid')];

  staggerGrids.forEach((grid) => {
    if (!grid) return;
    const kids = $$('.reveal, .program-card, .trainer-card, .facility-card, .g-item, .price-card, .amenity, .stat', grid);
    kids.forEach((k, i) => {
      if (grid.id === 'statsGrid') k.style.transitionDelay = `${(i % 4) * 90}ms`;
      else k.style.transitionDelay = `${Math.min(i % 6, 5) * 80}ms`;
    });
  });

  if (reduced) {
    $$('.reveal').forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach((el) => revealObserver.observe(el));
  }

  /* stagger groups: children inside .reveal containers reveal together */
  $$('.reveal[data-group]').forEach((group) => {
    const items = $$('[data-group-item]', group);
    items.forEach((it, i) => {
      it.style.transitionDelay = `${150 + i * 90}ms`;
    });
  });

  /* ============================================================
     COUNTERS
     ============================================================ */
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = reduced ? 0 : 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      const val = target * eased;
      el.textContent = decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!reduced) {
    const statsGrid = $('#statsGrid');
    if (statsGrid) {
      const statObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            $$('.stat__count', statsGrid).forEach(animateCount);
            obs.disconnect();
          }
        });
      }, { threshold: 0.4 });
      statObserver.observe(statsGrid);
    }
  } else {
    $$('.stat__count').forEach((el) => {
      el.textContent = parseFloat(el.dataset.count).toLocaleString();
    });
  }

  /* ============================================================
     PARALLAX
     ============================================================ */
  if (!reduced) {
    const parElems = $$('[data-parallax]');
    let ticking = false;

    const parallax = () => {
      ticking = false;
      const vh = window.innerHeight;
      parElems.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const delta = (center - vh / 2) / vh;
        el.style.transform = `translateY(${delta * -26}px)`;
      });
      // hero
      if (hero) {
        const heroRect = hero.getBoundingClientRect();
        if (heroRect.bottom > 0 && heroRect.top < vh) {
          hero.style.setProperty('--par-y', `${Math.max(-30, Math.min(30, heroRect.top * 0.12))}px`);
          hero.classList.add('hero--parallax');
        }
      }
    };

    const onParScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(parallax);
      }
    };
    window.addEventListener('scroll', onParScroll, { passive: true });
    onParScroll();
  }

  /* ============================================================
     CUSTOM CURSOR
     ============================================================ */
  if (finePointer) {
    const cursor = $('.cursor');
    const label = $('.cursor__label', cursor);
    let x = 0, y = 0, cx = 0, cy = 0;

    window.addEventListener('mousemove', (e) => {
      x = e.clientX;
      y = e.clientY;
      cursor.classList.add('is-on');
    });

    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    const hotSel = 'a, button, .program-card, .trainer-card, .facility-card, .g-item, .price-card, .reviews__arrow, .amenity, .principle, input, textarea';
    document.addEventListener('mouseover', (e) => {
      const labeled = e.target.closest('[data-cursor]');
      const hot = e.target.closest(hotSel);
      cursor.classList.toggle('is-hot', !!hot || !!labeled);
      cursor.classList.toggle('is-labeled', !!labeled);
      label.textContent = labeled ? labeled.dataset.cursor : '';
    });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-on'));
  } else {
    const c = $('.cursor');
    if (c) c.remove();
  }
})();
