// Local landing pages (SEO audit 2026-12-06).
// The Squarespace site had a page for each of these areas, at these same addresses, and they
// were redirected to the home page with nothing to replace them. Each page here is written for
// its own area so it is not a copy of the others with the place name swapped.
// Facts only from elsewhere on the site (council-regulations, blog, FAQ, process); no new claims.

export type LocationFaq = { q: string; a: string };
export type Location = {
  slug: string;            // URL, same as the old Squarespace page
  area: string;            // short name used in headings
  title: string;           // <title> (brand suffix is added when it fits)
  description: string;     // meta description, under 160 characters
  h1: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
  faqs: LocationFaq[];
  links: { label: string; href: string }[]; // related pages on this site
  areaServed: object;      // schema.org Place for the Service schema
};

export const LOCATIONS: Location[] = [
  {
    slug: 'sunshine-coast-tiny-homes',
    area: 'the Sunshine Coast and Noosa',
    title: 'Tiny Homes & Granny Flats Sunshine Coast and Noosa',
    description: 'Modular granny flats, tiny homes and tiny houses on wheels built in our Noosaville factory for Sunshine Coast and Noosa blocks. QBCC licensed. Free quote.',
    h1: 'Tiny homes, granny flats and modular homes for the Sunshine Coast and Noosa',
    intro: 'Our factory is at 24 Venture Drive, Noosaville, so for Sunshine Coast and Noosa clients your home is built a short drive from where it will stand. You can visit the factory, see homes being built and meet the people building yours.',
    sections: [
      {
        heading: 'Built locally, installed locally',
        body: [
          'Every modular home and granny flat is built under cover in Noosaville while your site works and footings are done. When it is finished we transport it, crane it into place, connect services and hand over the keys. Being close means short delivery runs and a builder who is nearby after handover too.',
          'Our managing director is a Sunshine Coast local with more than 20 years of experience on architectural homes, renovations and extensions across the Sunshine Coast and Brisbane.',
        ],
      },
      {
        heading: 'Councils we work with',
        body: [
          'Most of our local builds are in Noosa Shire, Sunshine Coast Council and Gympie Regional Council areas. A Class 1a modular home or granny flat is approved like any other house: a private certifier handles building and plumbing approval, and we check your zoning, overlays and access before you commit.',
          'Good news for Noosa: from 1 July 2025 Noosa Shire Council scrapped the infrastructure charge on new secondary dwellings, which averaged about $7,000. Tiny houses on wheels follow different rules (they are legally caravans), and each council treats them differently.',
        ],
      },
      {
        heading: 'Visit the factory',
        body: [
          'We are open Monday to Friday, 7:30 am to 4 pm, and on Saturday by appointment. Book a time and we will show you finished homes, builds in progress and the inclusions that come standard.',
        ],
      },
    ],
    faqs: [
      { q: 'Where are your homes built?', a: 'In our own factory at 24 Venture Drive, Noosaville, on the Sunshine Coast. Homes are built under cover and then delivered and installed on your site.' },
      { q: 'Do I need council approval for a granny flat in Noosa or on the Sunshine Coast?', a: 'A Class 1a granny flat needs building and plumbing approval from a private certifier, which we organise. Whether you also need a planning approval depends on your zone and overlays, and we check that before you commit. Noosa Shire Council no longer charges the infrastructure charge on new secondary dwellings (from 1 July 2025).' },
      { q: 'Can I see a home before I buy?', a: 'Yes. Visit our Noosaville factory Monday to Friday, 7:30 am to 4 pm, or on a Saturday by appointment.' },
    ],
    links: [
      { label: 'Noosa scraps the $7,000 granny flat charge', href: '/blog/noosa-council-abolishes-infrastructure-charge/' },
      { label: 'Council rules for tiny houses on wheels', href: '/council-regulations/' },
      { label: 'Foundations for modular homes', href: '/blog/how-foundations-work-for-modular-homes/' },
    ],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Sunshine Coast, Queensland' },
      { '@type': 'AdministrativeArea', name: 'Noosa Shire, Queensland' },
    ],
  },
  {
    slug: 'brisbane-tiny-homes',
    area: 'Brisbane',
    title: 'Granny Flats & Tiny Homes Brisbane',
    description: 'Class 1a modular granny flats and tiny homes for Brisbane blocks, built in Noosaville, delivered and craned in. QBCC licensed builder. Get a free quote.',
    h1: 'Granny flats, tiny homes and modular homes for Brisbane',
    intro: 'We build in our Noosaville factory, about two hours north of Brisbane, then deliver and install the finished home on your block. Because most of the work happens in the factory, there is only about two weeks of work on your site.',
    sections: [
      {
        heading: 'A granny flat for a Brisbane backyard',
        body: [
          'A modular granny flat is a Class 1a dwelling, the same building class as a house: a permanent home for family, a rental or a home office. It is built while your footings are prepared, then craned over the house or down the side on installation day.',
          'Suburban Brisbane blocks often have tight side access, power lines or a steep fall. We look at access, crane position and your foundations before quoting, so the delivery and install cost is part of the plan rather than a surprise.',
        ],
      },
      {
        heading: 'Approvals in Brisbane',
        body: [
          'A private certifier handles building and plumbing approval, and engineering is designed for your soil test and wind rating. Flood and other overlays are common across Brisbane, so we check your property’s zoning and overlays first and tell you plainly what is possible.',
        ],
      },
      {
        heading: 'Seeing a home',
        body: [
          'Our managing director has more than 20 years of experience building across Brisbane and the Sunshine Coast. If you want to see the quality first, the Noosaville factory is an easy day trip: weekdays 7:30 am to 4 pm, or Saturday by appointment.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you build granny flats in Brisbane?', a: 'Yes. We build Class 1a modular granny flats in our Noosaville factory and deliver and install them on Brisbane blocks. Delivery is quoted for your address and access.' },
      { q: 'How long does installation take on my Brisbane block?', a: 'The home is built in the factory while your site works and footings are done. On installation day it is craned into place, then services are connected, with about two weeks on site from start to finish.' },
      { q: 'Will I need council approval in Brisbane?', a: 'A private certifier handles building and plumbing approval, which we organise. Whether you need planning approval as well depends on your zone and overlays, such as flood overlays, and we check that before you commit.' },
    ],
    links: [
      { label: 'How our modular process works', href: '/modular-homes/our-process/' },
      { label: 'Why a granny flat is the ultimate property upgrade', href: '/blog/the-rise-of-modern-modular/' },
      { label: 'Negative gearing and modular homes for investors', href: '/blog/negative-gearing-changes-modular-homes-investors/' },
    ],
    areaServed: { '@type': 'City', name: 'Brisbane' },
  },
  {
    slug: 'gold-coast-tiny-homes',
    area: 'the Gold Coast',
    title: 'Tiny Homes & Granny Flats Gold Coast',
    description: 'Modular granny flats, tiny homes and tiny houses on wheels for Gold Coast properties, built in Noosaville and delivered to your block. QBCC licensed.',
    h1: 'Tiny homes and granny flats for the Gold Coast',
    intro: 'Gold Coast clients get the same factory-built home as our Sunshine Coast clients. We build it in Noosaville, about three hours north, and deliver it complete, whether it is a Class 1a granny flat craned onto your block or a tiny house on wheels towed to site.',
    sections: [
      {
        heading: 'Modular home or tiny house on wheels?',
        body: [
          'A modular home is a Class 1a dwelling: permanent, approved like a house, and something you can usually finance and insure like one. A tiny house on wheels is legally a caravan, which suits people who may move it later, and is treated very differently by councils.',
          'For a tiny house on wheels on the Gold Coast, specific local law schedules apply, so contact Gold Coast City Council about caravan and temporary dwelling permits for your property and zone. For a modular home, a private certifier handles building and plumbing approval, which we organise.',
        ],
      },
      {
        heading: 'Delivery to the Gold Coast',
        body: [
          'We use experienced, fully insured transport contractors and quote each delivery for your build’s size and weight, your address, access and any permits for oversize loads. We coordinate it so you don’t have to.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you deliver to the Gold Coast?', a: 'Yes. Homes are built in our Noosaville factory and delivered by insured transport contractors. Delivery is quoted for your address, access and the size of your build.' },
      { q: 'Can I put a tiny house on wheels on my Gold Coast property?', a: 'Gold Coast City Council has its own local law schedules for caravans and temporary dwellings. Check with the council for your property and zone, or consider a Class 1a modular home, which is approved like a house.' },
      { q: 'What does a granny flat cost?', a: 'Our prices are published, including GST and ex factory. Delivery, site works and connections depend on your site, and we quote those for your block.' },
    ],
    links: [
      { label: 'Tiny house on wheels or Class 1a modular home?', href: '/thow-vs-class-1a-modular/' },
      { label: 'Council rules for tiny houses on wheels', href: '/council-regulations/' },
      { label: 'Delivery Australia-wide', href: '/delivery/' },
    ],
    areaServed: { '@type': 'City', name: 'Gold Coast' },
  },
  {
    slug: 'queensland-tiny-houses',
    area: 'Queensland',
    title: 'Tiny Houses & Modular Homes Queensland',
    description: 'Queensland licensed builder of modular homes, granny flats and tiny houses on wheels. Built in Noosaville, delivered and installed across QLD. Free quote.',
    h1: 'Tiny houses and modular homes, built in Queensland for Queensland',
    intro: 'Sunshine Tiny Houses is a Queensland licensed builder (QBCC 15205110) and Master Builders Queensland member. We design, approve, build and deliver from our Noosaville factory to blocks across the state, from the coast to regional and rural properties.',
    sections: [
      {
        heading: 'Built for Queensland conditions',
        body: [
          'Every modular home is engineered for its own site: foundations are designed from your soil test, and the structure for your site’s wind rating. That is how the same design can suit a coastal suburb or an inland property.',
          'Off-grid options are built in for rural blocks: solar and batteries, rainwater and greywater systems, and composting or incinerating toilets.',
        ],
      },
      {
        heading: 'Regional and rural delivery',
        body: [
          'We deliver across Queensland, including rural and regional areas, through insured transport contractors. Access and lead times vary, so tell us your location and we will quote the delivery and installation for your site.',
        ],
      },
      {
        heading: 'Finance and approvals',
        body: [
          'A Class 1a modular home is approved and generally financed like a standard house, and a private certifier handles building and plumbing approval. Tiny houses on wheels are caravans, so council rules and finance differ, and we explain both before you choose.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you build outside the Sunshine Coast?', a: 'Yes. We build in Noosaville and deliver and install across Queensland and Australia-wide. Delivery is quoted for each site.' },
      { q: 'Are your homes suitable for off-grid properties?', a: 'Yes. We build in solar and battery systems, rainwater and greywater systems and composting or incinerating toilets for off-grid blocks.' },
      { q: 'Are you a licensed Queensland builder?', a: 'Yes. Sunshine Tiny Houses holds QBCC licence 15205110 and is a Master Builders Queensland member.' },
    ],
    links: [
      { label: 'Off-grid tiny homes and modular homes', href: '/off-grid/' },
      { label: 'Finance options', href: '/finance/' },
      { label: 'Price list', href: '/prices/' },
    ],
    areaServed: { '@type': 'State', name: 'Queensland' },
  },
];
