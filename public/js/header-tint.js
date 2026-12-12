// Header takes the colour of the section behind it (white over white, black over black).
// Over photos and video it keeps the normal header.
(function () {
  // The main header, or the small floating one on the product pages
  var nav = document.getElementById('nav') || document.querySelector('.floating-header');
  if (!nav) return;
  var links = nav.querySelector('.nav-links');
  var blocks = [];

  function isFixed(el) {
    for (; el && el !== document.body; el = el.parentElement) {
      if (getComputedStyle(el).position === 'fixed') return true;
    }
    return false;
  }

  // Anything wide enough to sit behind the whole header
  function collect() {
    blocks = Array.prototype.filter.call(document.body.querySelectorAll('*'), function (el) {
      if (nav.contains(el)) return false;
      return el.offsetWidth >= window.innerWidth * 0.9 && el.offsetHeight >= 80 && !isFixed(el);
    });
  }

  function colourBehind() {
    var box = nav.getBoundingClientRect();
    var y = box.top + box.height / 2;
    // Later elements paint on top, so look from the end
    for (var i = blocks.length - 1; i >= 0; i--) {
      var el = blocks[i];
      var r = el.getBoundingClientRect();
      if (r.top > y || r.bottom <= y) continue;
      if (/^(IMG|VIDEO|IFRAME|CANVAS|PICTURE)$/.test(el.tagName)) return null;
      var style = getComputedStyle(el);
      if (style.visibility === 'hidden') continue;
      if (style.backgroundImage.indexOf('url(') !== -1) return null;
      var c = style.backgroundColor.match(/[\d.]+/g);
      if (c && (c.length < 4 || Number(c[3]) > 0.5)) return c.slice(0, 3).map(Number);
    }
    return null;
  }

  function update() {
    var menuOpen = links && links.classList.contains('open');
    var c = menuOpen ? null : colourBehind();
    var light = false, dark = false;
    if (c) {
      var lum = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
      light = lum > 0.6;
      dark = lum < 0.25;
    }
    nav.classList.toggle('on-light', light);
    nav.classList.toggle('on-dark', dark);
    if (light || dark) nav.style.setProperty('--nav-tint', 'rgba(' + c.join(',') + ',0.94)');
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }
  function refresh() { collect(); queue(); }

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', refresh);
  window.addEventListener('load', refresh);
  document.addEventListener('click', function () { setTimeout(refresh, 350); });
  refresh();
})();
