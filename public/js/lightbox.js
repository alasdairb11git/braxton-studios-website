// Click any image in a [data-lightbox] gallery to view it large, with arrows, swipe and Esc.
(function () {
  var groups = document.querySelectorAll('[data-lightbox]');
  if (!groups.length) return;

  var lb = document.createElement('div');
  lb.className = 'gl';
  lb.hidden = true;
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Photo viewer');
  lb.innerHTML =
    '<button type="button" class="gl-close" aria-label="Close">&times;</button>' +
    '<button type="button" class="gl-nav gl-prev" aria-label="Previous photo">&#8249;</button>' +
    '<img class="gl-img" alt="">' +
    '<button type="button" class="gl-nav gl-next" aria-label="Next photo">&#8250;</button>' +
    '<span class="gl-count"></span>';
  document.body.appendChild(lb);

  var big = lb.querySelector('.gl-img');
  var count = lb.querySelector('.gl-count');
  var imgs = [], i = 0, lastFocus = null, startX = null;

  function show(n) {
    i = (n + imgs.length) % imgs.length;
    big.src = imgs[i].currentSrc || imgs[i].src;
    big.alt = imgs[i].alt;
    count.textContent = imgs.length > 1 ? (i + 1) + ' / ' + imgs.length : '';
    lb.classList.toggle('gl-single', imgs.length < 2);
  }
  function open(list, n) {
    imgs = list;
    lastFocus = document.activeElement;
    show(n);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.querySelector('.gl-close').focus();
  }
  function close() {
    lb.hidden = true;
    big.removeAttribute('src');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  // Images have pointer-events: none site-wide, so listen on the element around each one
  groups.forEach(function (g) {
    var list = Array.prototype.slice.call(g.querySelectorAll('img'));
    list.forEach(function (img, n) {
      var box = img.parentElement;
      box.classList.add('gl-item');
      box.tabIndex = 0;
      box.setAttribute('role', 'button');
      box.setAttribute('aria-label', 'Open photo: ' + img.alt);
      box.addEventListener('click', function () { open(list, n); });
      box.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(list, n); }
      });
    });
  });

  lb.querySelector('.gl-close').addEventListener('click', close);
  lb.querySelector('.gl-prev').addEventListener('click', function () { show(i - 1); });
  lb.querySelector('.gl-next').addEventListener('click', function () { show(i + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'ArrowRight') show(i + 1);
  });
  lb.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
    startX = null;
  });
})();
