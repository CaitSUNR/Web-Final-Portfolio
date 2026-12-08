/*
  Justified text: never hyphenate two lines in a row.
  Chrome and Firefox don't support `hyphenate-limit-lines`, so after
  layout this finds a word hyphenated on the line right after another
  hyphenated word and stops that second word from breaking. It reruns
  when the page width changes, since line breaks change with the width.
*/
(function () {
  var NOHYPH = 'nohyph';

  function justified() {
    return Array.prototype.filter.call(document.querySelectorAll('p'), function (el) {
      return getComputedStyle(el).textAlign === 'justify';
    });
  }

  // Each word in el that is split across two lines, with the top of its first line
  function splitWords(el) {
    var out = [];
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (node.parentNode.classList && node.parentNode.classList.contains(NOHYPH)) continue;
      var re = /\S+/g, m;
      while ((m = re.exec(node.data))) {
        var r = document.createRange();
        r.setStart(node, m.index);
        r.setEnd(node, m.index + m[0].length);
        var tops = [];
        Array.prototype.forEach.call(r.getClientRects(), function (rect) {
          if (rect.width > 0) {
            var t = Math.round(rect.top);
            if (tops.indexOf(t) === -1) tops.push(t);
          }
        });
        if (tops.length > 1) out.push({ node: node, start: m.index, end: m.index + m[0].length, top: tops[0], bottom: tops[1] });
      }
    }
    return out;
  }

  function protect(w) {
    var range = document.createRange();
    range.setStart(w.node, w.start);
    range.setEnd(w.node, w.end);
    var span = document.createElement('span');
    span.className = NOHYPH;
    span.style.hyphens = 'none';
    span.style.webkitHyphens = 'none';
    range.surroundContents(span);
  }

  function fix(el) {
    for (var guard = 0; guard < 20; guard++) {
      var words = splitWords(el);
      var hit = null;
      for (var i = 1; i < words.length; i++) {
        // the second word starts on the line where the first word's tail ended
        if (words[i].top === words[i - 1].bottom) { hit = words[i]; break; }
      }
      if (!hit) return;
      protect(hit);
    }
  }

  function reset() {
    Array.prototype.forEach.call(document.querySelectorAll('span.' + NOHYPH), function (span) {
      var parent = span.parentNode;
      parent.replaceChild(document.createTextNode(span.textContent), span);
      parent.normalize();
    });
  }

  function run() {
    reset();
    justified().forEach(fix);
  }

  // Only rerun when the layout width changes. Phones fire "resize" while
  // pinch-zooming and when the address bar slides in or out; neither
  // changes the line breaks, and rerunning then makes the text jump.
  var lastWidth = document.documentElement.clientWidth;
  var timer;
  function schedule() {
    var width = document.documentElement.clientWidth;
    if (width === lastWidth) return;
    lastWidth = width;
    clearTimeout(timer);
    timer = setTimeout(run, 150);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(run);
  } else {
    window.addEventListener('load', run);
  }
  window.addEventListener('resize', schedule);
})();
