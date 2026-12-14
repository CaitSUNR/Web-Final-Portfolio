/*
  Carousel for comparison sections. The slides are a horizontal
  scroll-snap strip, so they can be swiped or scrolled with no script.
  This adds previous/next buttons, a "2 / 4" counter (or "2–3 / 5"
  when two slides show at once) and dots, and
  labels each slide for screen readers.
*/
(function () {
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

    var prev = button('carousel__btn', 'Previous slide', '←');
    var next = button('carousel__btn', 'Next slide', '→');
    var count = document.createElement('p');
    count.className = 'carousel__count';
    count.setAttribute('aria-live', 'polite');

    var dots = document.createElement('div');
    dots.className = 'carousel__dots';
    var dotButtons = slides.map(function (_, i) {
      var d = button('carousel__dot', 'Go to slide ' + (i + 1), '');
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d);
      return d;
    });

    controls.append(prev, dots, count, next);
    carousel.appendChild(controls);

    function button(cls, label, text) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.setAttribute('aria-label', label);
      b.textContent = text;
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
      count.textContent = (shown > 1 ? (i + 1) + '–' + lastShown : (i + 1)) + ' / ' + slides.length;
      prev.disabled = i === 0;
      next.disabled = i >= last();
      // Fill the dots of every slide currently in view
      dotButtons.forEach(function (d, j) {
        if (j >= i && j < lastShown) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
    }

    prev.addEventListener('click', function () { go(current() - 1); });
    next.addEventListener('click', function () { go(current() + 1); });

    var ticking = false;
    track.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
})();
