// Cloudflare Pages Function middleware.
//
// IMPORTANT: because this middleware matches every route, Cloudflare Pages
// DISABLES public/_redirects entirely ("Functions take precedence over
// _redirects"). All redirects must therefore live in REDIRECTS below.
// public/_redirects is kept in sync as documentation/fallback only —
// if you change one, change both.
//
// Responsibilities, in order:
//   1. 301 redirects for legacy Squarespace URLs
//   2. Security headers on every response
//   3. Force noindex on every host except the production domain
//      (the same static build is served from the production custom domain
//      AND the bare *.pages.dev subdomain, so only a per-request Host
//      header check can tell them apart)

const PRODUCTION_HOST = 'www.sunshinetinyhouses.com.au';

// Legacy Squarespace URL → new site path (all 301)
const REDIRECTS = {
  '/home-1-1': '/',
  '/our-tiny-houses': '/tiny-houses-on-wheels/',
  '/contact': '/contact/',
  '/gallery': '/gallery/',
  '/faqs': '/faq/',
  '/finance': '/finance/',
  '/delivery': '/delivery/',
  '/offgrid': '/off-grid/',
  '/council-regulations': '/council-regulations/',
  '/about': '/about/',
  '/things-to-know': '/faq/',
  '/modulars': '/modular-homes/',
  '/1770': '/tiny-houses-on-wheels/1770/',
  '/little-cove': '/tiny-houses-on-wheels/little-cove/',
  '/granite-bay': '/tiny-houses-on-wheels/granite-bay/',
  '/boiling-pot': '/tiny-houses-on-wheels/boiling-pot/',
  '/bondi': '/tiny-houses-on-wheels/bondi/',
  '/castaways': '/tiny-houses-on-wheels/castaways/',
  '/lennox': '/tiny-houses-on-wheels/lennox/',
  '/custom-design-build': '/tiny-houses-on-wheels/custom-design-build/',
  '/trailers': 'https://www.tinytrailers.com.au/',
  '/tiny-houses-on-wheels/trailers': 'https://www.tinytrailers.com.au/',
  '/tiny-houses-on-wheels': '/tiny-houses-on-wheels/',
  '/blog/the-rise-of-modern-modular-why-a-granny-flat-is-the-ultimate-property-upgrade': '/blog/the-rise-of-modern-modular/',
  '/blog/noosa-council-abolishes-7000-infrastructure-charge-for-secondary-dwellingsheres-what-that-means-for-you': '/blog/noosa-council-abolishes-infrastructure-charge/',
  '/blog/benefits-pod-tiny-homes-sunshine-coast': '/blog/',
  '/blog/tiny-home-living-sunshine-coast': '/blog/',
  '/blog/boiling-pot-model-cozy-fun-living': '/blog/',
  '/blog/build-your-dream-tiny-home-on-the-sunshine-coast': '/blog/',
  '/blog/a-deep-dive-into-the-tiny-home-1770-model': '/blog/',
  '/blog/customizing-your-dream-tiny-home': '/blog/',
  '/blog/2023-tiny-home-design-trends': '/blog/',
  '/blog/tinyhousedreamhome': '/blog/',
  '/blog/choosingtinyhomeliving': '/blog/',
  '/blog/embracingfreedomtinyhouses': '/blog/',
  // Gaps found 2026-10-03: in the live Squarespace sitemap but unmapped
  '/home': '/',
  '/our-modular-homes': '/modular-homes/',
  '/pod-homes/overview-1': '/modular-homes/',
  '/1-bedroom': '/modular-homes/1-bedroom/',
  '/2-bedroom': '/modular-homes/2-bedroom/',
  '/cabin': '/modular-homes/cabin/',
  '/ensuite': '/modular-homes/ensuite/',
  '/office': '/modular-homes/office/',
  '/retreat': '/modular-homes/retreat/',
  '/entertainment': '/backyard-studios/',
  '/custom-sauna': '/backyard-studios/saunas/',
  '/tiny-house-trailers': 'https://www.tinytrailers.com.au/',
  '/sunshine-coast-tiny-homes': '/sunshine-coast-tiny-homes/',
  '/brisbane-tiny-homes': '/brisbane-tiny-homes/',
  '/gold-coast-tiny-homes': '/gold-coast-tiny-homes/',
  '/queensland-tiny-houses': '/queensland-tiny-houses/', // location pages rebuilt 2026-12-06 (were → /)
  '/portfolio-2': '/gallery/',
  '/portfolio-2/project-one-ephnc-x3a9g': '/gallery/',
  '/portfolio-2/project-two-llrgk-7zt7c': '/gallery/',
  '/portfolio-2/project-three-8zgh7-dn4sa': '/gallery/',
  '/portfolio-2/project-four-yjynj-npz8d': '/gallery/',
  '/portfolio-2/project-five-jkmzy-5nwr7': '/gallery/',
  '/portfolio-2/project-six-sz8wl-wtzg5': '/gallery/',
  // Gaps found 2026-12-06 (Squarespace vs new site comparison)
  '/site-assessment': '/site-assessment/',
  '/blog/negative-gearing-changes-modular-homes-investors': '/blog/negative-gearing-changes-modular-homes-investors/',
  '/tiny-houses-1': '/tiny-houses-on-wheels/',
  // Old posts restored 2026-12-06 because they still get Search Console clicks; old Squarespace pages with clicks and no page
  '/blog/benefits-of-tiny-homes-for-remote-rural-living': '/blog/benefits-of-tiny-homes-for-remote-rural-living/',
  '/blog/tiny-vs-traditional-homes-a-comparative-analysis': '/blog/tiny-vs-traditional-homes-a-comparative-analysis/',
  '/blog/tiny-living-maximizing-small-spaces': '/blog/tiny-living-maximizing-small-spaces/',
  '/blog/the-financial-benefits-of-downsizing-to-a-tiny-house': '/blog/the-financial-benefits-of-downsizing-to-a-tiny-house/',
  '/granny-flats-noosa': '/sunshine-coast-tiny-homes/',
  '/tiny-homes-australia': '/tiny-houses-on-wheels/',
  '/thow-vs-class-1a-modular': '/thow-vs-class-1a-modular/',
};

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const reqHost = context.request.headers.get('host') || '';

  // 0. Bare domain → www (one indexed copy of the site; SEO audit 2026-10-20)
  if (reqHost === 'sunshinetinyhouses.com.au') {
    return Response.redirect(`https://${PRODUCTION_HOST}${url.pathname}${url.search}`, 301);
  }
  // Nat's photo checklist is for preview builds only
  if (reqHost === PRODUCTION_HOST && path === '/photo-spots') {
    return new Response('Not found', { status: 404 });
  }

  // 1. Legacy redirects (exact match, then /modulars/* splat).
  // Guard: `path` has trailing slashes stripped, so a rule like
  // '/contact' → '/contact/' would also match a request for '/contact/'
  // and redirect it to itself in an infinite loop. Never redirect when
  // the request already IS the target.
  // The query string is kept on every internal redirect, so utm_* / gclid / fbclid survive
  // (e.g. the Instagram bio link /contact?utm_source=instagram…, cutover checklist item 16).
  const to = (dest) => {
    const u = new URL(dest, url.origin);
    if (u.origin === url.origin && url.search) u.search = url.search;
    return Response.redirect(u.href, 301);
  };
  const target = REDIRECTS[path];
  if (target && target !== url.pathname) {
    return to(target);
  }
  if (path.startsWith('/modulars/')) {
    // Old /modulars/<page> URLs don't map 1:1 to the new model pages (e.g. Rio is under /1-bedroom/)
    return to('/modular-homes/');
  }
  if (path.startsWith('/blog/tag/') || path.startsWith('/blog/category/')) {
    // Squarespace blog tag/category listings (/blog/tag/granny+flats etc.): the new blog has no tag pages
    return to('/blog/');
  }
  if (path.startsWith('/tiny-houses-1/')) {
    // Squarespace menu folder
    return to('/tiny-houses-on-wheels/');
  }

  const response = await context.next();
  const host = context.request.headers.get('host') || '';
  const headers = new Headers(response.headers);

  // 2. Security headers (all hosts)
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), payment=()');
  if (host === PRODUCTION_HOST) {
    headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }

  // 2b. Browser caching (SEO audit 2026-12-06). Pages' default makes the browser re-check every
  // file on every visit. /_astro/ files have a content hash in their name, so they never change
  // and can be kept for a year. Photos can be replaced under the same name (photo spots), so
  // they are kept a week and refreshed in the background after that.
  if (response.status === 200) {
    if (url.pathname.startsWith('/_astro/')) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (/^\/(images|photos)\//.test(url.pathname)) {
      headers.set('Cache-Control', 'public, max-age=604800, stale-while-revalidate=2592000');
    }
  }

  // 3. Production host: done. Everything else: force noindex.
  if (host === PRODUCTION_HOST) {
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }

  headers.set('X-Robots-Tag', 'noindex, nofollow');

  const contentType = headers.get('content-type') || '';
  if (!contentType.includes('text/html')) {
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }

  return new HTMLRewriter()
    .on('meta[name="robots"]', {
      element(el) {
        el.setAttribute('content', 'noindex, nofollow');
      },
    })
    .transform(new Response(response.body, { status: response.status, statusText: response.statusText, headers }));
}
