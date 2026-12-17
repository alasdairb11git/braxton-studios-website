// Ask before loading Google Analytics. The answer is remembered on this device.
(function () {
  var KEY = 'bs-analytics';
  var ID = 'G-TM7DNYP906';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  // Remove Analytics cookies left from before, or from an earlier yes
  function clearCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0 && name !== '_gid') return;
      var gone = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = gone;
      document.cookie = gone + '; domain=.' + host;
    });
  }

  function showBanner() {
    if (document.querySelector('.cookie-bar')) return;
    var bar = document.createElement('div');
    bar.className = 'cookie-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookie choice');
    bar.innerHTML =
      '<p>This website uses cookies to understand how it\'s used and give you the best experience. <a href="/cookie-policy">Cookie Policy</a></p>' +
      '<div><button type="button" data-choice="no">Decline</button><button type="button" data-choice="yes">Accept</button></div>';
    bar.addEventListener('click', function (e) {
      var choice = e.target.getAttribute('data-choice');
      if (!choice) return;
      var before = read();
      save(choice);
      bar.remove();
      if (choice === 'yes') loadAnalytics();
      else {
        clearCookies();
        if (before === 'yes') location.reload();
      }
    });
    document.body.appendChild(bar);
  }

  var choice = read();
  if (choice === 'yes') loadAnalytics();
  else {
    clearCookies();
    if (choice !== 'no') showBanner();
  }

  // "Change my cookie choice" button on the Cookie Policy page
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-cookie-settings]')) showBanner();
  });
})();
