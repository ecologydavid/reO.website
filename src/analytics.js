const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
const publicHosts = ['re-o.co', 'www.re-o.co', 'ecologydavid.github.io'];
let initialized = false;
let lastPage = '';
let milestones = new Set();

// Microsoft Clarity (owner, 2026-12-03, v1.21.0): recordings and heat maps. Same rule as GA: the public site only,
// never the admin, never a local or test build, and fetched after the page has loaded. Clarity hides what is typed
// into fields by default; the inquiry form and its summary are also marked data-clarity-mask, so no name, e-mail,
// telephone or company is recorded.
const clarityId = 'zmuangev8q';
let clarityStarted = false;
function startClarity() {
  if (clarityStarted) return;
  clarityStarted = true;
  window.clarity ||= function () { (window.clarity.q ||= []).push(arguments); };
  let requested = false;
  const request = () => {
    if (requested) return;
    requested = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.clarity.ms/tag/' + clarityId;
    document.head.append(script);
  };
  if (document.readyState === 'complete') setTimeout(request, 1500);
  else { window.addEventListener('load', () => setTimeout(request, 1500), {once: true}); setTimeout(request, 8000); }
}
const onPublicSite = () => import.meta.env?.PROD && typeof location !== 'undefined' &&
  publicHosts.includes(location.hostname) && !/\/admin(?:\/|$)/.test(location.pathname);

function initialize() {
  window.dataLayer ||= [];
  window.gtag ||= function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer ? new URL(document.referrer).origin : ''
  });
  // v1.2.1: fetched once the page has loaded (or after 8s on a slow line), so it never delays the first photos.
  // gtag() calls made before then wait in dataLayer and are sent when the tag arrives.
  let requested = false;
  const request = () => {
    if (requested) return;
    requested = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(script);
  };
  if (document.readyState === 'complete') setTimeout(request, 1200);
  else { window.addEventListener('load', () => setTimeout(request, 1200), {once: true}); setTimeout(request, 8000); }
  // A visitor who leaves before that is still counted.
  window.addEventListener('pagehide', request, {once: true});

  let scheduled = false;
  window.addEventListener('scroll', () => {
    if (scheduled || !window.scrollY) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      if (location.origin + location.pathname !== lastPage || document.hidden || !window.scrollY) return;
      const percent = 100 * (window.scrollY + innerHeight) / document.documentElement.scrollHeight;
      for (const threshold of [25, 50, 75, 90]) {
        if (percent >= threshold && !milestones.has(threshold)) {
          milestones.add(threshold);
          window.gtag('event', 'scroll_depth', {percent_scrolled: threshold, page_location: lastPage});
        }
      }
    });
  }, {passive: true});

  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin !== location.origin || location.origin + location.pathname !== lastPage) return;
    if (!link.pathname.startsWith(import.meta.env.BASE_URL) || /\/admin(?:\/|$)/.test(link.pathname)) return;
    window.gtag('event', 'internal_link_click', {link_path: link.pathname, page_location: lastPage});
  }, true);
  initialized = true;
}

export function recordPage() {
  if (onPublicSite()) startClarity();
  if (!import.meta.env.PROD || !/^G-[A-Z0-9]+$/.test(measurementId || '') ||
      !publicHosts.includes(location.hostname) || /\/admin(?:\/|$)/.test(location.pathname)) return;
  const page = location.origin + location.pathname;
  if (lastPage === page) return;
  if (!initialized) initialize();
  const referrer = lastPage || (document.referrer ? new URL(document.referrer).origin : '');
  lastPage = page;
  milestones = new Set();
  window.gtag('set', {page_location: page, page_referrer: referrer, page_title: document.title});
  window.gtag('event', 'page_view', {page_location: page, page_referrer: referrer, page_title: document.title});
}

// Standard GA4 conversion event for enterprise / public-sector inquiry submissions.
export function recordLead(params = {}) {
  const payload = {
    currency: 'TWD',
    ...params,
    page_location: typeof location !== 'undefined' ? location.origin + location.pathname : ''
  };
  if (import.meta.env?.PROD && /^G-[A-Z0-9]+$/.test(measurementId || '') &&
      typeof location !== 'undefined' && publicHosts.includes(location.hostname) &&
      !/\/admin(?:\/|$)/.test(location.pathname)) {
    if (!initialized) initialize();
    window.gtag('event', 'generate_lead', payload);
  }
  // Clarity: mark the recording so sent inquiries can be found, with where they started (no personal data).
  if (onPublicSite() && window.clarity) {
    window.clarity('event', 'inquiry_sent');
    window.clarity('set', 'inquiry_entry', String(payload.entry || 'direct'));
    window.clarity('set', 'inquiry_type', String(payload.inquiry_type || ''));
  }
  return payload;
}
