/* Harriz O/C curvature diagram: the C and O buttons, or a click on the
   drawing itself, switch which letter is shown solid */
(function () {
  document.querySelectorAll('.curve-compare').forEach(function (fig) {
    var svg = fig.querySelector('svg');
    var caption = fig.querySelector('figcaption');
    var buttons = fig.querySelectorAll('[data-letter]');

    function show(letter) {
      fig.dataset.show = letter;
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.letter === letter));
      });
      if (caption && caption.dataset[letter]) caption.textContent = caption.dataset[letter];
      var label = svg.getAttribute('data-label-' + letter);
      if (label) svg.setAttribute('aria-label', label);
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { show(b.dataset.letter); });
    });
    svg.addEventListener('click', function () {
      show(fig.dataset.show === 'o' ? 'c' : 'o');
    });
  });
})();
