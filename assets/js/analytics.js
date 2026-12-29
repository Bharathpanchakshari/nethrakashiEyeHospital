/**
 * Google Analytics 4 for nethrakashi.com
 *
 * The Measurement ID comes from Analytics > Admin > Data streams. If it is
 * empty, nothing is loaded and nothing is tracked.
 */
(function() {
  "use strict";

  const MEASUREMENT_ID = 'G-VB9FCCNGR6';

  if (!MEASUREMENT_ID) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function() { window.dataLayer.push(arguments); };

  // Google does not allow health advertisers to build remarketing audiences,
  // so visits are measured but never used to personalise ads.
  gtag('set', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
  document.head.appendChild(tag);

  // Count the actions that lead to a patient getting in touch
  document.addEventListener('click', function(e) {
    const link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');

    if (href.startsWith('tel:')) {
      gtag('event', 'phone_click');
    } else if (link.hostname === 'wa.me') {
      gtag('event', 'whatsapp_click');
    } else if (link.hostname === location.hostname && /\/booking(\.html)?$/.test(link.pathname)) {
      gtag('event', 'book_appointment_click');
    }
  }, true);

  // The booking form is a Google Form in an iframe. Its first load is the empty
  // form; it loads again when the visitor sends it. Listening on the document
  // from the start catches a first load that finishes before the page is ready.
  let formLoads = 0;
  document.addEventListener('load', function(e) {
    if (!e.target.matches || !e.target.matches('iframe[src*="docs.google.com/forms"]')) return;
    formLoads += 1;
    if (formLoads === 2) gtag('event', 'booking_form_submit');
  }, true);
})();
