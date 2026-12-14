/* Click any image in the page content to see it larger.
   Opens a modal <dialog>; previous/next, the arrow keys and the count only
   move through the images in the same section. Esc closes. */
(function () {
  var imgs = Array.prototype.slice.call(
    document.querySelectorAll('main img')
  ).filter(function (img) { return !img.closest('a, button, .carousel__btn'); });
  if (!imgs.length || !window.HTMLDialogElement) return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Enlarged image');
  dialog.innerHTML =
    '<figure class="lightbox__figure"><img class="lightbox__img" alt="">' +
    '<figcaption class="lightbox__caption"></figcaption></figure>' +
    '<button type="button" class="lightbox__btn lightbox__close" aria-label="Close">&times;</button>' +
    '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous image">&#8249;</button>' +
    '<button type="button" class="lightbox__btn lightbox__next" aria-label="Next image">&#8250;</button>' +
    '<p class="lightbox__count" aria-live="polite"></p>';
  document.body.appendChild(dialog);

  var big = dialog.querySelector('.lightbox__img');
  var caption = dialog.querySelector('.lightbox__caption');
  var count = dialog.querySelector('.lightbox__count');
  var prevBtn = dialog.querySelector('.lightbox__prev');
  var nextBtn = dialog.querySelector('.lightbox__next');
  var group = imgs;
  var index = 0;
  var opener = null;

  function groupOf(img) {
    var section = img.closest('section.card') || document.querySelector('main');
    return imgs.filter(function (other) { return section.contains(other); });
  }

  function show(i) {
    index = (i + group.length) % group.length;
    var img = group[index];
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    var fig = img.closest('figure');
    var cap = fig && fig.querySelector('figcaption');
    caption.textContent = cap ? cap.textContent : '';
    caption.hidden = !cap;
    count.textContent = (index + 1) + ' / ' + group.length;
  }

  function open(img) {
    opener = img;
    group = groupOf(img);
    var single = group.length < 2;
    prevBtn.hidden = single;
    nextBtn.hidden = single;
    count.hidden = single;
    show(group.indexOf(img));
    dialog.showModal();
    document.documentElement.classList.add('lightbox-open');
  }

  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('lightbox-open');
    if (opener) opener.focus();
  });

  dialog.querySelector('.lightbox__close').addEventListener('click', function () { dialog.close(); });
  prevBtn.addEventListener('click', function () { show(index - 1); });
  nextBtn.addEventListener('click', function () { show(index + 1); });

  // Clicking the dark backdrop (not the image or buttons) closes it
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog || e.target.classList.contains('lightbox__figure')) dialog.close();
  });

  dialog.addEventListener('keydown', function (e) {
    if (group.length < 2) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });

  imgs.forEach(function (img) {
    img.classList.add('lightbox-trigger');
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'View larger: ' + (img.alt || 'image'));
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });
})();
