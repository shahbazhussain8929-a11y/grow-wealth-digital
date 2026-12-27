const express = require("express");
const fs = require("node:fs");
const path = require("path");

const envFile = path.join(__dirname, ".env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*?)\s*$/);
    if (!match || process.env[match[1]] !== undefined) continue;
    const value = match[2].replace(/^(["'])(.*)\1$/, "$2");
    process.env[match[1]] = value;
  }
}

const app = express();
const PORT = process.env.PORT || 3000;
const SITE_URL = (process.env.SITE_URL || `http://localhost:${PORT}`).replace(/\/$/, "");
const EMAIL = "singjitender146@gmail.com";
const PHONE = "+918929790712";
const WHATSAPP = "https://wa.me/918929790712?text=Hi%20Grow%20Wealth%20Digital%2C%20I%27d%20like%20a%20free%20proposal%20for%20my%20business.";
const SERVICES = [
  {
    slug: "google-ads",
    title: "Google Ads",
    short: "Reach customers at the exact moment they're searching.",
    summary: "For businesses ready to turn high-intent searches into measurable leads and sales.",
    intro: "We build and manage Google Ads campaigns around real commercial intent, so your budget reaches the people most likely to become customers.",
    included: [
      ["Account audit & setup", "We review account structure, bidding history, conversion actions and policy health, then set up clean campaigns around your goals."],
      ["Keyword & audience research", "Search terms are grouped by intent, match type and location. We add negative keywords to keep irrelevant clicks out."],
      ["Ads & campaign builds", "We write and test responsive search ads, and build Shopping or Display campaigns when your offer and assets are a fit."],
      ["Conversion measurement", "We configure meaningful lead and purchase events, check attribution, and validate that tracking records real outcomes."],
      ["Weekly optimization", "We review search terms, bids, budgets and creative each week, making evidence-led improvements rather than set-and-forget changes."]
    ],
    process: [["Week 1", "Access, account audit and goal alignment"], ["Week 2", "Keyword map, tracking plan and campaign build"], ["Week 3", "Quality checks and launch"], ["Ongoing", "Weekly optimization and monthly reporting"]],
    deliverables: ["Weekly optimization notes", "Live campaign and conversion tracking", "Monthly performance report with spend, leads and next actions", "A monthly review of budget pacing and opportunities"],
    faqs: [["How soon can campaigns launch?", "Most accounts launch within two to three weeks after access and creative approvals."], ["Is the ad spend included?", "No. Your media budget is paid directly to Google and is separate from our management fee."], ["Do you guarantee leads?", "No agency can honestly guarantee a result controlled by demand, competition and platform auctions. We guarantee the agreed work and transparent reporting."], ["Can you take over an existing account?", "Yes. We audit your existing setup first and preserve useful history wherever possible."]]
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    short: "Make Facebook and Instagram work across your funnel.",
    summary: "For brands that want to find, nurture and convert customers on Facebook and Instagram.",
    intro: "From first impression to repeat purchase, we connect thoughtful creative testing with audiences and measurement that help Meta campaigns improve over time.",
    included: [
      ["Full-funnel campaign planning", "We map prospecting, consideration and retargeting campaigns to the decisions your customers need to make."],
      ["Creative & message testing", "We test hooks, formats and offers using your brand assets, then use results to guide the next round of creative."],
      ["Audience building", "We define prospecting groups, exclusions and first-party audiences based on your business and consented customer data."],
      ["Pixel & catalog setup", "We check Meta Pixel and Conversions API events where available, and connect product catalogs for eligible businesses."],
      ["Retargeting & optimization", "We re-engage relevant visitors and customers while monitoring frequency, lead quality and cost—not just clicks."]
    ],
    process: [["Week 1", "Business, audience and asset review"], ["Week 2", "Tracking, campaign plan and creative briefs"], ["Week 3", "Campaign launch and quality review"], ["Ongoing", "Weekly testing and monthly learning review"]],
    deliverables: ["Campaign and audience management", "Creative test plan and learnings", "Pixel and event health checks", "Monthly results report with recommendations"],
    faqs: [["Do you create all the ad content?", "We develop concepts and briefs and can adapt supplied assets. Filming and large-scale production are scoped separately."], ["Do you manage Instagram and Facebook?", "Yes. We plan eligible placements across Meta platforms based on your audience and campaign objective."], ["Is ad spend included?", "No. Meta media spend is paid separately to Meta."], ["Can you work with our existing pixel?", "Yes. We audit access and events before recommending changes, to avoid disrupting useful measurement."]]
  },
  {
    slug: "seo",
    title: "SEO",
    short: "Build visibility that compounds beyond the ad budget.",
    summary: "For businesses that want to earn more qualified organic visits and be easier to find.",
    intro: "We improve the technical foundations, useful content and local relevance that help search engines and people understand why your business is the right choice.",
    included: [
      ["Technical audit", "We identify crawlability, indexation, duplication, structured data and site quality issues, prioritized by impact."],
      ["Keyword & content strategy", "We map real search demand to pages and build a practical roadmap that fits your expertise and sales journey."],
      ["Content pages & on-page SEO", "We improve page structure, titles, headings and helpful copy, and plan new pages around distinct search intent."],
      ["Local SEO & mentions", "We strengthen location relevance, business information consistency and credible links or brand mentions."],
      ["GEO & multilingual readiness", "We make brand facts easier to interpret and cite in AI-assisted discovery, and adapt SEO foundations for target languages where needed."]
    ],
    process: [["Weeks 1–2", "Technical audit, access and baseline"], ["Weeks 3–4", "Keyword map and prioritized roadmap"], ["Month 2 onward", "Implement fixes and publish improvements"], ["Monthly", "Measure visibility, leads and next opportunities"]],
    deliverables: ["Monthly technical and content priorities", "Optimized pages or content briefs", "Search visibility and organic lead reporting", "Documented changes and next-month plan"],
    faqs: [["When will SEO results appear?", "SEO compounds over time. Early technical wins may be visible sooner, while competitive growth often takes several months."], ["Do you guarantee rankings?", "No. Algorithms and competitors are outside anyone's control. We guarantee the agreed work, deadlines and transparent metrics."], ["Do you build backlinks?", "We focus on relevant, credible links and mentions; we do not sell bulk or manipulative link packages."], ["What is GEO?", "Generative Engine Optimization means improving clear, credible brand information so AI assistants can better understand and reference your business."]]
  },
  {
    slug: "google-business-profile",
    title: "Google Business Profile",
    short: "Show up clearly when nearby customers look for you.",
    summary: "For local businesses that need a complete, trustworthy presence on Google Maps and Search.",
    intro: "We create or improve your Google Business Profile so local customers can find accurate details, useful updates and a clear path to contact you.",
    included: [
      ["Creation & verification guidance", "We prepare a complete profile and guide you through Google's verification steps. Verification remains subject to Google."],
      ["Categories & business details", "We select relevant primary and secondary categories and align services, hours, contact details and description."],
      ["Photos & regular posts", "We organize your real business photos and publish useful updates, offers or event information to keep the profile current."],
      ["Review strategy", "We create a practical, policy-compliant process for asking genuine customers for feedback and responding thoughtfully."],
      ["Local map visibility", "We improve controllable relevance signals and monitor profile performance without promising map positions."]
    ],
    process: [["Days 1–3", "Ownership access and profile audit"], ["Week 1", "Setup, categories, services and content"], ["Week 2", "Verification support and quality checks"], ["Monthly", "Updates, review guidance and insight review"]],
    deliverables: ["Optimized profile information", "Photo and post recommendations", "Review response and request guidance", "Monthly profile insights summary"],
    faqs: [["Do you guarantee verification?", "No. Google controls verification and may request additional proof. We prepare the profile and guide your response."], ["Can you remove negative reviews?", "We can flag reviews that appear to violate policy, but Google makes the decision. We never promise removal."], ["Do you need our business address?", "Service-area businesses can often hide a residential address and define service areas, subject to Google's current guidelines."], ["Will this guarantee top Maps placement?", "No. Local rankings depend on multiple factors, including proximity, competition and Google's systems."]]
  },
  {
    slug: "website-seo",
    title: "Website SEO",
    short: "Make your website faster, clearer and easier to discover.",
    summary: "For businesses whose website needs a stronger technical and on-page foundation.",
    intro: "We turn your website into a clearer, faster destination for both visitors and search engines—with prioritized fixes your team can maintain.",
    included: [
      ["Core Web Vitals & speed", "We assess loading, responsiveness and visual stability, then prioritize practical image, script and rendering improvements."],
      ["Mobile usability", "We check key journeys on smaller screens and document layout, navigation and tap-target issues that impede conversion."],
      ["Site structure & crawl paths", "We clarify page hierarchy, navigation, URL patterns and internal links so important pages are easier to reach."],
      ["Metadata & structured data", "We improve titles, descriptions and relevant schema markup, validating that the markup matches visible page content."],
      ["On-page improvements", "We tune headings, page intent, image descriptions and internal linking to help people find the right next step."]
    ],
    process: [["Week 1", "Crawl, performance and template audit"], ["Week 2", "Prioritized fixes and implementation plan"], ["Weeks 3–4", "Implement or coordinate approved changes"], ["Monthly", "Re-test key pages and report progress"]],
    deliverables: ["Technical audit with prioritized issues", "SEO-ready page and template recommendations", "Core Web Vitals and mobile checks", "Change log and monthly progress report"],
    faqs: [["Do you edit our website directly?", "Where access and platform allow, yes. Otherwise we provide implementation-ready tickets for your developer."], ["Will a faster site rank first?", "Speed is one part of a broader experience and ranking picture; no single fix guarantees a ranking."], ["Can you work with any CMS?", "We can audit most common platforms. Implementation scope depends on your CMS and access."], ["Is a redesign required?", "Usually not. We start with the smallest useful fixes and recommend a redesign only when evidence supports it."]]
  },
  {
    slug: "lead-generation",
    title: "Lead generation",
    short: "Build a measurable path from attention to qualified enquiry.",
    summary: "For businesses that need a better system for attracting and converting sales-ready leads.",
    intro: "We connect a clear offer, focused landing pages and a reliable handoff so you can understand which marketing creates qualified conversations.",
    included: [
      ["Offer & audience strategy", "We clarify who the offer is for, the problem it solves and what proof or reassurance helps people take action."],
      ["Landing page design", "We structure focused pages with clear messaging, accessible forms and a deliberate next step for each campaign."],
      ["Funnel & channel alignment", "We connect ads, landing pages and follow-up into a consistent path, with testing priorities based on business goals."],
      ["CRM handoff", "We map form fields and routing into your CRM or approved process, including consent and lead source where supported."],
      ["Lead quality measurement", "We track qualified outcomes and cost per lead, then use sales feedback to improve targeting and conversion."]
    ],
    process: [["Week 1", "Sales journey, offer and lead audit"], ["Week 2", "Funnel map and landing page plan"], ["Weeks 3–4", "Build, tracking and CRM handoff"], ["Ongoing", "Lead quality review and conversion testing"]],
    deliverables: ["Funnel and offer recommendations", "Campaign landing page(s) per agreed scope", "Lead source and quality tracking", "Monthly cost-per-lead and conversion report"],
    faqs: [["Are landing pages included in every plan?", "One campaign landing page is included in the Growth plan. Additional page work is scoped separately or included in Scale."], ["Can you guarantee a cost per lead?", "No. Costs change with audience, offer, competition and sales process. We report honestly and optimize against agreed targets."], ["Which CRMs can you connect?", "We can work with common CRMs and form tools, subject to access and technical compatibility."], ["What counts as a qualified lead?", "We agree the definition with you before launch, using criteria your sales team can consistently apply."]]
  }
];

const PLANS = [
  {
    name: "Launch", price: 24999, best: "For new and small businesses building momentum.",
    services: ["Google Business Profile setup & optimisation", "Website SEO basics", "One ad channel: Google OR Meta", "Monthly report", "WhatsApp support"],
    links: ["google-business-profile", "website-seo", "google-ads", "meta-ads"],
    schemaDescription: "Monthly digital marketing plan for new and small businesses."
  },
  {
    name: "Growth", price: 49999, best: "For growing teams ready to scale acquisition.", popular: true,
    services: ["Everything in Launch", "Google Ads AND Meta Ads management", "Full technical and content SEO", "One campaign landing page", "Lead tracking & bi-weekly strategy calls"],
    links: ["google-ads", "meta-ads", "seo", "lead-generation"],
    schemaDescription: "Monthly multi-channel marketing plan for growing businesses."
  },
  {
    name: "Scale", price: 99999, best: "For ambitious brands ready to grow across channels.",
    services: ["Everything in Growth", "Lead generation funnel design", "Multi-landing-page testing", "GEO (AI assistant visibility)", "Priority support & monthly strategy session"],
    links: ["lead-generation", "seo"],
    schemaDescription: "Monthly full-funnel marketing plan for scaling businesses."
  }
];
const ADD_ONS = [
  ["Marketing audit", 14999, "A focused review of your channels, measurement and next-step priorities."],
  ["Website SEO overhaul", 29999, "A one-off technical and on-page improvement sprint for your website."],
  ["Extra landing page", 9999, "One additional campaign landing page, scoped to your existing website."]
];

app.use(express.urlencoded({ extended: false, limit: "30kb" }));
app.use(express.static(path.join(__dirname, "public"), { maxAge: "1h" }));

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function jsonLd(value) {
  return `<script type="application/ld+json">${JSON.stringify(value).replace(/</g, "\\u003c")}</script>`;
}
function organizationSchema() {
  return {
    "@context": "https://schema.org", "@type": "Organization",
    name: "Grow Wealth Digital", email: EMAIL, telephone: PHONE,
    url: SITE_URL, address: { "@type": "PostalAddress", addressCountry: "IN" },
    areaServed: "Worldwide", description: "Digital marketing agency based in India serving clients worldwide."
  };
}
function waLink(label = "Chat on WhatsApp", extra = "") {
  return `<a class="${extra} wa-link" href="${WHATSAPP}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}">${waIcon()}<span>${escapeHtml(label)}</span></a>`;
}
function header() {
  return `<header class="site-header">
    <a class="wordmark" href="/" aria-label="Grow Wealth Digital home">Grow <span>W</span>ealth<br><small>Digital</small></a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu"><span></span><span></span></button>
    <nav class="main-nav" id="main-nav" aria-label="Main navigation">
      <a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/results">Results</a><a href="/about">About</a><a href="/contact">Contact</a>
      <label class="header-currency"><span class="sr-only">Choose display currency</span><select class="currency-select" aria-label="Choose display currency"><option value="INR">INR ₹</option><option value="USD">USD $</option><option value="GBP">GBP £</option><option value="AUD">AUD A$</option><option value="CAD">CAD C$</option><option value="EUR">EUR €</option></select></label>
      <a class="button button-orange nav-cta" href="/contact">Get started <span aria-hidden="true">↗</span></a>
      <a class="nav-wa" href="${WHATSAPP}" target="_blank" rel="noopener noreferrer" aria-label="Chat with Grow Wealth Digital on WhatsApp">${waIcon()}</a>
    </nav>
  </header>`;
}
function waIcon() {
  return `<svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.5 4.1 1.6 5.9L0 24l6.5-1.7a11.8 11.8 0 0 0 5.6 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4ZM12.1 21.7c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.9 1 1-3.8-.2-.4a9.8 9.8 0 1 1 8.2 4.7Zm5.4-7.3c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.6-1-2.1c-.3-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.1 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4Z"/></svg>`;
}
function footer() {
  return `<footer class="site-footer">
    <div class="footer-top"><div><a class="footer-wordmark" href="/">Grow Wealth<br>Digital<span>.</span></a><p class="footer-tagline">Turn searches into conversations.</p></div>
      <div class="footer-links"><p class="eyebrow">Explore</p><a href="/services">All services</a><a href="/pricing">Pricing</a><a href="/results">Results</a><a href="/about">About</a><a href="/contact">Contact</a></div>
      <div class="footer-links"><p class="eyebrow">Services</p>${SERVICES.map(s => `<a href="/services/${s.slug}">${s.title}</a>`).join("")}</div>
      <div class="footer-links footer-contact"><p class="eyebrow">Start a conversation</p><a href="mailto:${EMAIL}">${EMAIL}</a>${waLink(PHONE)}<span>Based in India · Serving worldwide</span></div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} Grow Wealth Digital</span><span>Independent thinking. Measurable growth.</span><span>India · Online worldwide</span></div>
  </footer>
  <a class="floating-wa" href="${WHATSAPP}" target="_blank" rel="noopener noreferrer" aria-label="Chat with Grow Wealth Digital on WhatsApp">${waIcon()}</a>
  <div class="cursor" aria-hidden="true"><span>VIEW</span></div>`;
}
function page({ title, description, path: route = "/", body, extraHead = "", pageClass = "" }) {
  const canonical = `${SITE_URL}${route}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}">
    <link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:site_name" content="Grow Wealth Digital">
    <meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:url" content="${canonical}">
    <meta name="theme-color" content="#0A0A0A"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230A0A0A'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%23FF5A00' font-family='Georgia,serif' font-size='42'%3EW%3C/text%3E%3C/svg%3E"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/styles.css?v=5">${extraHead}${jsonLd(organizationSchema())}<script defer src="/site.js"></script></head>
    <body class="${pageClass}"><div class="preloader" aria-hidden="true"><div class="preloader-name">GROW WEALTH DIGITAL</div><p>Turn searches into conversations.</p><div class="preload-count">0<span>%</span></div><div class="preload-line"><i></i></div></div>${header()}<main>${body}</main>${footer()}</body></html>`;
}
function sectionLabel(number, label) {
  return `<div class="section-label"><span>${number}</span><p>${label}</p></div>`;
}
function serviceRows() {
  return SERVICES.map((s, i) => `<a class="service-row view-target" href="/services/${s.slug}" data-cursor="VIEW">
    <span class="row-number">0${i + 1}</span><span class="row-copy"><strong>${s.title}</strong><small>${s.short}</small></span><span class="row-arrow" aria-hidden="true">↗</span>
    <img class="row-image" src="${photoFor(i)}" alt="${s.title} marketing campaign workspace" loading="lazy"></a>`).join("");
}
function photoFor(index) {
  const ids = ["3184436", "590016", "3183150", "3182773", "669615", "3861969"];
  return `https://images.pexels.com/photos/${ids[index % ids.length]}/pexels-photo-${ids[index % ids.length]}.jpeg?auto=compress&cs=tinysrgb&w=1000`;
}
function planCards(compact = false) {
  return PLANS.map((p) => `<article class="plan-card ${p.popular ? "plan-popular" : ""}">
    ${p.popular ? '<span class="popular-tag">Most popular</span>' : ""}
    <div class="plan-head"><h3>${p.name}</h3><p>${p.best}</p></div>
    <p class="plan-price"><span data-price="${p.price}">₹${p.price.toLocaleString("en-IN")}</span><small>/ month</small></p>
    <p class="plan-for">Per business · billed monthly</p>
    <ul>${p.services.map((item, idx) => {
      const slug = p.links[Math.min(idx, p.links.length - 1)];
      return `<li><a href="/services/${slug}">${item}</a></li>`;
    }).join("")}</ul>
    <a class="button ${p.popular ? "button-orange" : "button-outline"}" href="/contact?plan=${p.name}">Get started <span aria-hidden="true">↗</span></a>
  </article>`).join("");
}
function pricingBand() {
  return `<section class="pricing-band light-section"><div class="content-wrap">${sectionLabel("04", "Straightforward monthly plans")}
    <div class="section-heading"><h2>Clarity before<br><em>commitment.</em></h2><a class="text-link" href="/pricing">See full pricing details <span>↗</span></a></div>
    <div class="plan-grid">${planCards(true)}</div></div></section>`;
}
function faqMarkup(items) {
  return items.map(([q, a]) => `<details class="faq-item"><summary>${q}<span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join("");
}
const HOME_FAQS = [
  ["What currency are your prices billed in?", "All plans are billed in Indian Rupees (INR). The currency selector shows approximate conversions for reference only."],
  ["How long before we see results?", "Paid campaigns can begin generating data soon after launch. SEO is a longer-term investment; timelines depend on your site, market and competition."],
  ["Do you require long contracts?", "Our monthly plans are billed monthly with the scope and notice terms clearly set out in your contract."],
  ["Do you guarantee rankings or leads?", "No. Search algorithms, auctions and customer decisions are outside anyone's control. We guarantee the agreed work, deadlines and transparent measurement."],
  ["What reporting do you provide?", "You receive a monthly report with activity, performance, lead or conversion quality where available, and clear next steps."],
  ["How do we get started?", "Choose a plan or share your goals through the contact form. We’ll reply within 15 minutes during working hours to arrange a free proposal."],
  ["Who do you work with?", "We work online with businesses in India and worldwide, from local service providers to growing multi-channel brands."]
];

app.get("/", (req, res) => {
  const body = `<section class="hero dark-section">
    <div class="hero-top"><span class="eyebrow">DIGITAL MARKETING AGENCY — INDIA</span><span class="hero-index">01 / 06</span></div>
    <div class="hero-title-wrap"><h1 class="hero-title">Turn searches<br>into <em>conversations.</em></h1><div class="hero-side-note"><span>01 — 06</span><p>Clear strategy.<br>Measurable growth.<br>Worldwide, online.</p></div></div>
    <div class="hero-bottom"><div class="hero-actions"><a class="button button-orange" href="/contact">Get a free proposal <span>↗</span></a>${waLink("Chat on WhatsApp", "button button-outline light-outline")}</div><a href="#intro" class="scroll-cue"><span>Scroll to explore</span><i></i></a><span class="hero-location">BASED IN INDIA · SERVING WORLDWIDE</span></div>
  </section>
  <div class="marquee" aria-label="Our services"><div class="marquee-track">${Array.from({length: 2}, () => SERVICES.map(s => `<span>${s.title}</span><i>✳</i>`).join("")).join("")}</div></div>
  <section class="intro light-section" id="intro"><div class="content-wrap intro-grid">${sectionLabel("01", "A smarter way to grow")}
    <p class="intro-statement reveal">We turn search demand into <em>real customer conversations</em> for businesses in India and around the world.</p>
    <div class="intro-foot"><span>INDEPENDENT THINKING · CLEAR MEASUREMENT</span><a class="text-link" href="/about">Get to know us <span>↗</span></a></div></div></section>
  <section class="services-section light-section"><div class="content-wrap">${sectionLabel("02", "What we do")}
    <div class="section-heading"><h2>One goal.<br><em>More growth.</em></h2><p>Connected digital marketing, built around the way your customers actually search and choose.</p></div>
    <div class="service-list">${serviceRows()}</div><div class="section-end"><span>Six ways to turn intent into action.</span><a class="text-link" href="/services">Explore all services <span>↗</span></a></div></div></section>
  ${pricingBand()}
  <section class="stats-section dark-section"><div class="content-wrap">${sectionLabel("05", "The work, in numbers")}
    <div class="stats-grid"><div><strong data-count="250" data-suffix="+">0</strong><span>Campaigns managed</span></div><div><strong data-count="3.8" data-suffix="x">0</strong><span>Average ROAS</span></div><div><strong data-count="97" data-suffix="%">0</strong><span>Client retention</span></div><div><strong data-count="15" data-suffix=" min">0</strong><span>Average reply time</span></div></div>
    <p class="stats-note">Illustrative agency figures · Placeholder metrics, easy to update.</p></div></section>
  <section class="process-section light-section"><div class="content-wrap process-layout">${sectionLabel("06", "A clear path forward")}
    <div class="process-intro"><h2>Good work.<br><em>In the right order.</em></h2><p>We start with what matters, test the right ideas, then build on evidence.</p></div>
    <div class="process-steps">${[["01", "Audit", "Understand the business, tracking and opportunities."], ["02", "Strategy", "Agree the audience, priorities and measures of success."], ["03", "Launch", "Build, check and put the plan into motion."], ["04", "Scale & Report", "Improve what works and make every next step clear."]].map(([n,t,d]) => `<article class="process-step"><span>${n}</span><div><h3>${t}</h3><p>${d}</p></div></article>`).join("")}</div>
  </div></section>
  <section class="results-section dark-section"><div class="content-wrap">${sectionLabel("07", "Selected outcomes")}
    <div class="section-heading"><h2>Proof over<br><em>promises.</em></h2><a class="text-link light-link" href="/results">View case studies <span>↗</span></a></div>
    <div class="case-grid">${caseCards()}</div></div></section>
  <section class="testimonials light-section"><div class="content-wrap">${sectionLabel("08", "Kind words")}
    <div class="quote-block"><span class="quote-mark">“</span><blockquote>Finally, a team that makes our marketing feel clear. We know what’s happening, why it matters and what comes next.</blockquote><div class="quote-by"><span>Client testimonial · illustrative placeholder</span><span>Founder, Growing business</span></div><p class="placeholder-note">Placeholder testimonial — replace with an approved client quote.</p></div></div></section>
  <section class="faq-section light-section"><div class="content-wrap faq-layout">${sectionLabel("09", "A few good questions")}
    <div><h2>Before we<br><em>begin.</em></h2><div class="faq-list">${faqMarkup(HOME_FAQS)}</div></div></div></section>
  <section class="final-cta"><div class="content-wrap"><span class="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Ready to<br><em>grow?</em></h2><div class="final-actions"><a class="button button-black" href="/contact">Book a free consultation <span>↗</span></a>${waLink("WhatsApp us now", "button button-black-outline")}</div><span class="cta-stamp">INDIA<br>↗ WORLDWIDE</span></div></section>`;
  res.send(page({ title: "Grow Wealth Digital — Turn searches into conversations.", description: "Digital marketing agency based in India, serving businesses worldwide. Google Ads, Meta Ads, SEO and lead generation.", body, path: "/" }));
});
function caseCards() {
  const cases = [
    ["E-COMMERCE · ILLUSTRATIVE", "+214%", "qualified leads", 0],
    ["LOCAL SERVICES · PLACEHOLDER", "3.8×", "return on ad spend", 1],
    ["B2B · SAMPLE OUTCOME", "−32%", "cost per enquiry", 2]
  ];
  return cases.map(([tag, metric, caption, i]) => `<a class="case-card view-target" href="/results" data-cursor="VIEW"><div class="case-image"><img src="${photoFor(i + 1)}" alt="${tag.toLowerCase()} campaign performance workspace" loading="lazy"><span>${tag}</span></div><div class="case-caption"><h3>${metric}</h3><p>${caption}</p><span aria-hidden="true">↗</span></div><small>Illustrative placeholder — not a verified client result.</small></a>`).join("");
}
app.get("/services", (req, res) => {
  const body = `<section class="page-hero dark-section"><div class="content-wrap"><span class="eyebrow">WHAT WE DO · SIX CONNECTED SERVICES</span><h1>Make every<br><em>click count.</em></h1><p>Practical digital marketing for the moments your next customer is ready to find you.</p></div></section><section class="services-section light-section"><div class="content-wrap">${sectionLabel("01", "Explore our services")}<div class="service-list">${serviceRows()}</div></div></section><section class="cta-strip dark-section"><div class="content-wrap"><h2>Not sure where<br><em>to start?</em></h2><a class="button button-orange" href="/contact">Get a free proposal <span>↗</span></a></div></section>`;
  res.send(page({ title: "Digital Marketing Services | Grow Wealth Digital", description: "Explore Google Ads, Meta Ads, SEO, Google Business Profile, website SEO and lead generation services.", path: "/services", body }));
});
app.get("/services/:slug", (req, res) => {
  const service = SERVICES.find((item) => item.slug === req.params.slug);
  if (!service) return notFound(res);
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: service.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.summary, provider: { "@type": "Organization", name: "Grow Wealth Digital", url: SITE_URL }, areaServed: "Worldwide" };
  const body = `<section class="detail-hero dark-section"><div class="content-wrap"><span class="eyebrow">GROW WEALTH DIGITAL · SERVICE</span><h1>${service.title === "Google Business Profile" ? "Google Business<br><em>Profile.</em>" : `${service.title}<em>.</em>`}</h1><p>${service.summary}</p><div class="detail-hero-meta"><span>BASED IN INDIA</span><span>WORKING WORLDWIDE</span></div></div></section>
    <section class="detail-intro light-section"><div class="content-wrap detail-intro-grid">${sectionLabel("01", "The opportunity")}<p>${service.intro}</p></div></section>
    <section class="workstreams light-section"><div class="content-wrap">${sectionLabel("02", "What's included")}<h2>Focused work.<br><em>Clear purpose.</em></h2><div class="workstream-grid">${service.included.map(([h,p],i)=>`<article><span>0${i+1}</span><h3>${h}</h3><p>${p}</p></article>`).join("")}</div></div></section>
    <section class="detail-process dark-section"><div class="content-wrap">${sectionLabel("03", "Our process")}<h2>Progress, not<br><em>guesswork.</em></h2><div class="timeline">${service.process.map(([time,desc],i)=>`<article><span>0${i+1}</span><div><small>${time}</small><p>${desc}</p></div></article>`).join("")}</div></div></section>
    <section class="deliverables light-section"><div class="content-wrap deliverables-grid">${sectionLabel("04", "What you get each month")}<div><h2>Always know<br><em>what moved.</em></h2><ul>${service.deliverables.map(x=>`<li>${x}</li>`).join("")}</ul></div></div></section>
    <section class="honesty dark-section"><div class="content-wrap honesty-grid">${sectionLabel("05", "Straight talk")}<div><h2>Clear scope.<br><em>Honest work.</em></h2><p>Your scope is fixed in a clear contract, with monthly reporting and agreed deadlines. No one can guarantee rankings: algorithms and competitors are outside anyone’s control. We guarantee the work, deadlines and metrics we agree together.</p><a class="text-link light-link" href="/pricing">See transparent pricing <span>↗</span></a></div></div></section>
    <section class="detail-faq light-section"><div class="content-wrap">${sectionLabel("06", "Service FAQ")}<h2>Good to<br><em>know.</em></h2><div class="faq-list">${faqMarkup(service.faqs)}</div></div></section>
    <section class="cta-strip orange-strip"><div class="content-wrap"><div><span class="eyebrow">A GOOD PLACE TO BEGIN</span><h2>Let's make<br><em>${service.title} work.</em></h2></div><div class="final-actions"><a class="button button-black" href="/contact">Get a free proposal <span>↗</span></a>${waLink("Chat on WhatsApp", "button button-black-outline")}</div></div></section>`;
  res.send(page({ title: `${service.title} Services | Grow Wealth Digital`, description: service.summary, path: `/services/${service.slug}`, body, extraHead: jsonLd(serviceSchema) + jsonLd(faqSchema) }));
});
app.get("/pricing", (req, res) => {
  const productSchema = PLANS.map(p => ({ "@context": "https://schema.org", "@type": "Product", name: `${p.name} monthly marketing plan`, description: p.schemaDescription, brand: { "@type": "Brand", name: "Grow Wealth Digital" }, offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "INR", unitText: "MONTH" }, availability: "https://schema.org/InStock" } }));
  const body = `<section class="page-hero dark-section pricing-hero"><div class="content-wrap"><span class="eyebrow">INVEST WITH CLARITY</span><h1>Good growth.<br><em>Clear pricing.</em></h1><p>Monthly plans, clear scope and no surprises. Per business, per month.</p></div></section>
    <section class="pricing-page light-section"><div class="content-wrap">${sectionLabel("01", "Choose your plan")}
      <div class="currency-note-wrap"><label class="currency-large">Display prices in <select class="currency-select" aria-label="Choose pricing currency"><option value="INR">INR ₹</option><option value="USD">USD $</option><option value="GBP">GBP £</option><option value="AUD">AUD A$</option><option value="CAD">CAD C$</option><option value="EUR">EUR €</option></select></label><p>Prices are billed in Indian Rupees. Other currencies are approximate conversions for reference only.</p></div>
      <div class="plan-grid">${planCards()}</div>
      <div class="addon-section"><div><span class="eyebrow">ONE-OFF PROJECTS</span><h2>Need a focused<br><em>starting point?</em></h2></div><div class="addon-list">${ADD_ONS.map(([name,price,desc])=>`<article><div><h3>${name}</h3><p>${desc}</p></div><strong data-price="${price}">₹${price.toLocaleString("en-IN")}</strong></article>`).join("")}</div></div>
      <p class="pricing-footnote">Every engagement begins with a clear scope and contract. Advertising spend, taxes and third-party platform fees are not included unless stated in your proposal.</p>
    </div></section><section class="cta-strip dark-section"><div class="content-wrap"><h2>Need a tailored<br><em>scope?</em></h2><a class="button button-orange" href="/contact">Get a free proposal <span>↗</span></a></div></section>`;
  res.send(page({ title: "Pricing & Monthly Plans | Grow Wealth Digital", description: "Transparent digital marketing pricing: Launch ₹24,999, Growth ₹49,999 and Scale ₹99,999 per month. Approximate currency conversions available.", path: "/pricing", body, extraHead: productSchema.map(jsonLd).join("") }));
});
app.get("/results", (req, res) => {
  const body = `<section class="page-hero dark-section"><div class="content-wrap"><span class="eyebrow">RESULTS · LEARNING IN PUBLIC</span><h1>Proof over<br><em>promises.</em></h1><p>We believe good work should be measured. The cards below are clearly marked illustrative placeholders—not verified client results.</p></div></section><section class="results-section dark-section"><div class="content-wrap">${sectionLabel("01", "Illustrative case cards")}<div class="case-grid">${caseCards()}</div></div></section><section class="light-cta"><div class="content-wrap"><h2>Your numbers<br><em>start here.</em></h2><a class="button button-orange" href="/contact">Talk about your goals <span>↗</span></a></div></section>`;
  res.send(page({ title: "Results & Case Studies | Grow Wealth Digital", description: "Explore illustrative digital marketing case study examples. Placeholder metrics are not verified client results.", path: "/results", body }));
});
app.get("/about", (req, res) => {
  const body = `<section class="page-hero dark-section"><div class="content-wrap"><span class="eyebrow">A SMALL AGENCY WITH A WORLDWIDE VIEW</span><h1>Rooted here.<br><em>Ready anywhere.</em></h1><p>Grow Wealth Digital is an India-based digital marketing agency working online with businesses around the world.</p></div></section>
    <section class="about-story light-section"><div class="content-wrap">${sectionLabel("01", "Why we exist")}<div class="about-story-grid"><h2>Marketing should<br><em>make sense.</em></h2><div><p>We started Grow Wealth Digital around a simple belief: businesses deserve marketing that is understandable, accountable and connected to real customer conversations.</p><p>From our base in India, we partner online with teams worldwide. We bring together search, paid media, local visibility and conversion-focused websites, then make the work and the results easy to follow.</p><p>We’re direct about scope, honest about what no one can promise, and committed to the work we agree to deliver.</p><a class="text-link" href="/contact">Tell us what you're building <span>↗</span></a></div></div></div></section>
    <section class="about-principles dark-section"><div class="content-wrap">${sectionLabel("02", "How we work")}<div class="principle-grid"><article><span>01</span><h3>Clarity first.</h3><p>Know what we're doing, why, and what it costs before work begins.</p></article><article><span>02</span><h3>Useful over loud.</h3><p>Build experiences that answer real customer questions and earn attention.</p></article><article><span>03</span><h3>Measure what matters.</h3><p>Focus reporting on outcomes and practical next steps, not vanity metrics.</p></article></div></div></section>
    <section class="cta-strip orange-strip"><div class="content-wrap"><h2>Good people.<br><em>Good growth.</em></h2><a class="button button-black" href="/contact">Meet us in a conversation <span>↗</span></a></div></section>`;
  res.send(page({ title: "About Grow Wealth Digital | India-Based, Worldwide", description: "Meet Grow Wealth Digital, an India-based digital marketing agency serving clients worldwide online.", path: "/about", body }));
});
app.get("/contact", (req, res) => {
  const selected = ["Launch", "Growth", "Scale"].includes(req.query.plan) ? req.query.plan : "";
  const body = `<section class="page-hero dark-section contact-hero"><div class="content-wrap"><span class="eyebrow">LET'S TALK ABOUT YOUR NEXT STEP</span><h1>Start a<br><em>conversation.</em></h1><p>Tell us what you want to grow. We’ll reply within 15 minutes during working hours.</p></div></section>
    <section class="contact-section light-section"><div class="content-wrap contact-layout">${sectionLabel("01", "A good brief starts here")}
      <form action="/contact" method="post" class="contact-form">
        <div class="form-grid">
          <label>Your name <span>*</span><input name="name" autocomplete="name" required maxlength="100"></label>
          <label>Company <span>*</span><input name="company" autocomplete="organization" required maxlength="120"></label>
          <label>Website <small>(optional)</small><input name="website" type="url" placeholder="https://" maxlength="250"></label>
          <label>Email <span>*</span><input name="email" type="email" autocomplete="email" required maxlength="254"></label>
          <label>Phone / WhatsApp <span>*</span><input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>
          <label>Budget / plan of interest <span>*</span><select name="plan" required><option value="">Choose a plan</option>${["Launch","Growth","Scale","Custom"].map(p=>`<option value="${p}" ${selected===p?"selected":""}>${p}${p!=="Custom"?` — ₹${PLANS.find(x=>x.name===p).price.toLocaleString("en-IN")}/month`: ""}</option>`).join("")}</select></label>
        </div>
        <fieldset class="service-checks"><legend>Which services are you interested in? <span>*</span></legend><div>${SERVICES.map(s=>`<label><input type="checkbox" name="services" value="${s.title}"><span>${s.title}</span></label>`).join("")}</div></fieldset>
        <label class="message-label">Tell us a little about your goals <span>*</span><textarea name="message" rows="5" required minlength="10" maxlength="3000"></textarea></label>
        <p class="form-error" role="alert" hidden></p>
        <button class="button button-orange" type="submit">Send your enquiry <span>↗</span></button>
        <p class="form-privacy">Your information is used only to respond to your enquiry.</p>
      </form><aside class="contact-aside"><span class="eyebrow">GOOD TO KNOW</span><h2>India-based.<br><em>Worldwide.</em></h2><p>We work remotely with businesses in India and around the world.</p><a href="mailto:${EMAIL}">${EMAIL}</a>${waLink(PHONE)}<span>Typical reply time: within 15 minutes during working hours.</span></aside>
    </div></section>`;
  res.send(page({ title: "Contact Grow Wealth Digital | Get a Free Proposal", description: "Contact our India-based digital marketing agency for a free proposal. Serving clients worldwide online.", path: "/contact", body }));
});
function thankYouPage() {
  const body = `<section class="success-page dark-section"><div class="content-wrap"><span class="eyebrow">MESSAGE RECEIVED · THANK YOU</span><h1>Thank you —<br><em>we reply within<br>15 minutes.</em></h1><p>Your enquiry is with our team. While you wait, choose the easiest way to reach us.</p><div class="final-actions"><a class="button button-orange" href="mailto:${EMAIL}">Email us <span>↗</span></a>${waLink("Open WhatsApp chat", "button button-outline light-outline")}</div><a class="text-link light-link" href="/">Back to home <span>↗</span></a></div></section>`;
  return page({ title: "Thank You | Grow Wealth Digital", description: "Thank you for contacting Grow Wealth Digital. We reply within 15 minutes during working hours.", path: "/thank-you", body });
}
app.get("/thank-you", (req, res) => res.send(thankYouPage()));
app.post("/contact", async (req, res) => {
  const name = String(req.body.name || "").trim();
  const company = String(req.body.company || "").trim();
  const website = String(req.body.website || "").trim();
  const email = String(req.body.email || "").trim();
  const phone = String(req.body.phone || "").trim();
  const plan = String(req.body.plan || "").trim();
  const message = String(req.body.message || "").trim();
  const services = Array.isArray(req.body.services) ? req.body.services : req.body.services ? [req.body.services] : [];
  const errors = [];
  if (!name || name.length > 100) errors.push("Enter your name (up to 100 characters).");
  if (!company || company.length > 120) errors.push("Enter your company (up to 120 characters).");
  if (website && (!/^https?:\/\/[^ ]+\.[^ ]+/i.test(website) || website.length > 250)) errors.push("Enter a valid website URL, including https://.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) errors.push("Enter a valid email address.");
  if (!phone || phone.length > 40) errors.push("Enter a valid phone or WhatsApp number.");
  if (!["Launch", "Growth", "Scale", "Custom"].includes(plan)) errors.push("Choose a valid plan or custom scope.");
  const validServices = services.filter(service => SERVICES.some(item => item.title === service));
  if (!validServices.length || validServices.length !== services.length) errors.push("Choose at least one valid service.");
  if (message.length < 10 || message.length > 3000) errors.push("Your message must be between 10 and 3,000 characters.");
  if (errors.length) {
    const formError = `<section class="success-page dark-section"><div class="content-wrap"><span class="eyebrow">A QUICK CHECK</span><h1>One more<br><em>small step.</em></h1><p>${errors.map(escapeHtml).join("<br>")}</p><a class="button button-orange" href="/contact">Return to the form <span>↗</span></a></div></section>`;
    return res.status(400).send(page({ title: "Check Your Enquiry | Grow Wealth Digital", description: "Please check your contact form details.", path: "/contact", body: formError }));
  }
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.error("Contact submission unavailable: Supabase server credentials are not configured.");
    return res.status(503).send(page({ title: "Enquiry Temporarily Unavailable | Grow Wealth Digital", description: "The contact form is temporarily unavailable.", path: "/contact", body: `<section class="success-page dark-section"><div class="content-wrap"><span class="eyebrow">TEMPORARILY UNAVAILABLE</span><h1>Please email<br><em>our team.</em></h1><p>Your enquiry wasn't saved. Please contact us directly and we’ll be happy to help.</p><a class="button button-orange" href="mailto:${EMAIL}">Email ${EMAIL} <span>↗</span></a>${waLink("Chat on WhatsApp", "button button-outline light-outline")}</div></section>` }));
  }
  try {
    const response = await fetch(`${process.env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/contact_submissions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        Prefer: "return=minimal"
      },
      body: JSON.stringify([{ name, company, website: website || null, email, phone, services: validServices, plan, message }])
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error(`Contact submission failed (${response.status}): ${detail}`);
      throw new Error(`Supabase returned ${response.status}`);
    }
    return res.redirect(303, "/thank-you");
  } catch (error) {
    console.error("Contact submission failed:", error.message);
    return res.status(502).send(page({ title: "Enquiry Not Saved | Grow Wealth Digital", description: "We could not save your enquiry.", path: "/contact", body: `<section class="success-page dark-section"><div class="content-wrap"><span class="eyebrow">MESSAGE NOT SAVED</span><h1>Please try<br><em>again.</em></h1><p>We couldn't save your enquiry just now. Please email us directly or contact us on WhatsApp.</p><a class="button button-orange" href="mailto:${EMAIL}">Email our team <span>↗</span></a>${waLink("Chat on WhatsApp", "button button-outline light-outline")}</div></section>` }));
  }
});
function notFound(res) {
  const body = `<section class="success-page dark-section not-found"><div class="content-wrap"><span class="eyebrow">404 · WRONG TURN</span><h1>Page not<br><em>found.</em></h1><p>Looks like this page took a different route. Let's get you back to growing.</p><a class="button button-orange" href="/">Back to home <span>↗</span></a></div></section>`;
  return res.status(404).send(page({ title: "Page Not Found | Grow Wealth Digital", description: "The page you requested could not be found.", path: reqPath(res), body }));
}
function reqPath() { return "/404"; }
app.use((req, res) => notFound(res));

app.listen(PORT, () => console.log(`Grow Wealth Digital listening on ${PORT}`));
