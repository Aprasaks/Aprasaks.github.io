/* Google Analytics 4 for dechive.app (property "dechive.app"). Described at /privacy/. */
(function () {
  var id = 'G-9FX336WTN4';
  if (window.__dechiveGA || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return;
  window.__dechiveGA = 1;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);
})();
