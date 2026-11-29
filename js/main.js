/*
 * Small, dependency-free enhancements. The page works without this file.
 *  1. Light/dark toggle that remembers the visitor's choice.
 *  2. Highlights the section you're reading in the desktop nav.
 *  3. Keeps the footer year current.
 */
(() => {
  'use strict';

  const root = document.documentElement;

  /* ---------- 1. Theme toggle ---------- */

  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const toggle = document.querySelector('.theme-toggle');
  const themeColors = { light: '#faf9f7', dark: '#0c0a09' };

  const currentTheme = () => root.dataset.theme || (darkQuery.matches ? 'dark' : 'light');

  const syncTheme = () => {
    const theme = currentTheme();
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    // Match the mobile browser bar to the page.
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute('content', themeColors[theme]);
    });
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem('theme', next);
      } catch (error) {
        // Storage can be blocked (private mode); the toggle still works for this visit.
      }
      syncTheme();
    });
  }

  darkQuery.addEventListener('change', syncTheme);
  syncTheme();

  /* ---------- 2. Current-section highlight ---------- */

  const links = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const sections = links
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter(Boolean);

  let lockedId = null; // set briefly after a nav click so the clicked item stays lit
  let unlockTimer = 0;
  let frame = 0;

  // On very small phones the menu scrolls sideways; keep the current link in view.
  const revealInNav = (link) => {
    const nav = link.closest('.nav');
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;
    const navBox = nav.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    if (box.left < navBox.left) nav.scrollBy({ left: box.left - navBox.left - 8, behavior: 'smooth' });
    else if (box.right > navBox.right) nav.scrollBy({ left: box.right - navBox.right + 8, behavior: 'smooth' });
  };

  let currentId = null;
  const setCurrent = (id) => {
    if (id === currentId) return;
    currentId = id;
    links.forEach((link) => {
      if (link.hash === `#${id}`) {
        link.setAttribute('aria-current', 'true');
        revealInNav(link);
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const update = () => {
    frame = 0;
    if (lockedId || sections.length === 0) return;

    const marker = window.innerHeight * 0.3;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    // The last section is often too short to reach the marker, so treat "scrolled to the end" as it.
    let current = sections[0];
    if (atBottom) {
      current = sections[sections.length - 1];
    } else {
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) current = section;
      });
    }
    setCurrent(current.id);
  };

  const requestUpdate = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  const unlock = () => {
    lockedId = null;
    window.clearTimeout(unlockTimer);
  };

  links.forEach((link) => {
    link.addEventListener('click', () => {
      lockedId = link.hash.slice(1);
      setCurrent(lockedId);
      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(unlock, 1200);
    });
  });

  window.addEventListener('scrollend', unlock);
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  update();

  /* ---------- 3. Footer year ---------- */

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
