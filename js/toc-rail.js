/*
  Contents rail (pages with .layout-mag).
  1. Marks the Content link for the section being read with
     aria-current="true": the last main section whose top has passed
     a line 30% down the window.
  2. Adds a Hide/Show button so the Content list can be collapsed.
     The choice is remembered across pages.
  3. Adds .toc-past-title to <main> once the page title has scrolled
     out of view; in the rail layout the list stays hidden until then.
*/
(function () {
  var main = document.querySelector('main.layout-mag');
  var nav = main && main.querySelector(':scope > nav.card');
  if (!nav) return;

  /* ---- Current section ---- */
  var links = Array.prototype.slice.call(nav.querySelectorAll('.toc > li > div > a'));
  var targets = links.map(function (a) {
    var id = decodeURIComponent((a.getAttribute('href') || '').slice(1));
    return id ? document.getElementById(id) : null;
  });

  var title = main.querySelector('h1');
  var header = document.querySelector('.site-header');
  main.classList.add('toc-js');

  function mark() {
    // Past the title once its bottom has gone under the sticky header
    var headerBottom = header ? header.getBoundingClientRect().bottom : 0;
    main.classList.toggle('toc-past-title', !title || title.getBoundingClientRect().bottom <= headerBottom);

    var line = window.innerHeight * 0.3;
    var current = -1;
    targets.forEach(function (el, i) {
      if (el && el.getBoundingClientRect().top <= line) current = i;
    });
    links.forEach(function (a, i) {
      if (i === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; mark(); }); }
  }, { passive: true });
  window.addEventListener('resize', mark);
  mark();

  /* ---- Hide / show ---- */
  var KEY = 'contentsHidden';
  var list = nav.querySelector('.toc');
  if (!list.id) list.id = 'contents-list';

  var toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'toc-toggle';
  toggle.setAttribute('aria-controls', list.id);
  nav.insertBefore(toggle, nav.firstChild);

  function setHidden(hidden) {
    main.classList.toggle('toc-hidden', hidden);
    toggle.setAttribute('aria-expanded', String(!hidden));
    toggle.textContent = hidden ? 'Show contents' : 'Hide contents';
    try { localStorage.setItem(KEY, hidden ? '1' : '0'); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  setHidden(saved === '1');

  toggle.addEventListener('click', function () {
    setHidden(!main.classList.contains('toc-hidden'));
  });
})();
