/*
  Carousel for comparison sections. The slides are a horizontal
  scroll-snap strip, so they can be swiped or scrolled with no script.
  This adds previous/next buttons and dots, and
  labels each slide for screen readers.
*/
(function () {
  var ARROW_LEFT = '<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  var ARROW_RIGHT = '<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    var track = carousel.querySelector('.carousel__track');
    var slides = Array.prototype.slice.call(track.querySelectorAll(':scope > .carousel__slide'));
    if (slides.length < 2) return;

    track.setAttribute('tabindex', '0');
    slides.forEach(function (slide, i) {
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', (i + 1) + ' of ' + slides.length);
    });

    var controls = document.createElement('div');
    controls.className = 'carousel__controls';

    var prev = button('carousel__btn', 'Previous slide', ARROW_LEFT);
    var next = button('carousel__btn', 'Next slide', ARROW_RIGHT);

    var dots = document.createElement('div');
    dots.className = 'carousel__dots';
    var dotButtons = slides.map(function (_, i) {
      var d = button('carousel__dot', 'Go to slide ' + (i + 1), '');
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d);
      return d;
    });

    controls.append(prev, dots, next);
    carousel.appendChild(controls);

    function button(cls, label, text) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.setAttribute('aria-label', label);
      // arrows are drawn as SVG so they sit exactly in the middle of the
      // circle, whatever font the page uses
      if (text) b.innerHTML = text;
      return b;
    }

    function gap() {
      return parseFloat(getComputedStyle(track).columnGap) || 0;
    }

    // Distance from one slide to the next
    function step() {
      return slides[0].getBoundingClientRect().width + gap();
    }

    // How many slides fit in view at once (1, or 2 for .carousel--two)
    function perView() {
      return Math.max(1, Math.round((track.clientWidth + gap()) / step()));
    }

    // Index of the last position the strip can scroll to
    function last() {
      return Math.max(0, slides.length - perView());
    }

    function current() {
      return Math.max(0, Math.min(last(), Math.round(track.scrollLeft / step())));
    }

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function go(i) {
      i = Math.max(0, Math.min(last(), i));
      track.scrollTo({ left: i * step(), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }

    function update() {
      var i = current();
      var shown = perView();
      var lastShown = Math.min(slides.length, i + shown);
      prev.disabled = i === 0;
      next.disabled = i >= last();
      // Fill the dots of every slide currently in view
      dotButtons.forEach(function (d, j) {
        if (j >= i && j < lastShown) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
      fitHeight(i, lastShown);
    }

    // The strip is as tall as the slides in view, so a short slide
    // (like a wide diagram) doesn't leave a gap sized for a tall one
    function fitHeight(first, end) {
      var h = 0;
      for (var j = first; j < end; j++) h = Math.max(h, slides[j].offsetHeight);
      if (h) track.style.height = h + 'px';
    }

    prev.addEventListener('click', function () { go(current() - 1); });
    next.addEventListener('click', function () { go(current() + 1); });

    var ticking = false;
    track.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }
    }, { passive: true });
    window.addEventListener('resize', update);
    // Slide heights change as images load and the page resizes
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { update(); });
      slides.forEach(function (slide) { ro.observe(slide); });
    }
    update();
  });
})();
