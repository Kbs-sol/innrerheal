import React, { useState } from 'react';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, AudioLines, BookOpen,
  Check, Clock3, Heart, Instagram, Leaf, MapPin, Menu, MessageCircle,
  Quote, Star, X
} from 'lucide-react';
import {
  clinicContent, googleMapsUrl, googleReviewsUrl, instagramMoments,
  journalPosts, officialInstagram, siteOrigin
} from './data.js';

export const routeDefinitions = [
  { path: '/', title: 'Therapy in Banjara Hills, Hyderabad | Innerheal', description: 'Individual and couples therapy, group support, sound healing and counselling in Banjara Hills, Hyderabad. Find your next step with Innerheal Therapy.' },
  { path: '/services/', title: 'Therapy Services in Hyderabad | Innerheal Therapy', description: 'Explore individual therapy, couples therapy, group sessions, sound healing, workplace wellbeing and school counselling at Innerheal Therapy, Hyderabad.' },
  { path: '/about/', title: 'A Human-Centred Therapy Practice | Innerheal Hyderabad', description: 'Learn about Innerheal Therapy’s person-centred, inclusive approach to emotional wellbeing in Hyderabad and how to choose a starting point.' },
  { path: '/team/', title: 'Meet the Therapists | Innerheal Therapy Hyderabad', description: 'Meet Innerheal Therapy co-founders Priyanka Jain and Neha Agarwal, their published roles, and the care philosophy behind the practice.' },
  { path: '/visit/', title: 'Visit Innerheal Therapy Centre | Banjara Hills, Hyderabad', description: 'Find Innerheal Therapy Centre in Banjara Hills, Hyderabad. View Google Maps directions, opening hours, booking and direct contact options.' },
  { path: '/journal/', title: 'Mental Wellness Journal | Innerheal Therapy Hyderabad', description: 'Clear, practical reads from Innerheal Therapy on starting therapy, couples support, sound healing and emotional wellbeing in Hyderabad.' },
  ...journalPosts.map(post => ({
    path: `/journal/${post.slug}/`,
    title: post.seoTitle || (post.title.includes(' | ') ? post.title : `${post.title} | Innerheal`),
    description: post.excerpt,
    article: post
  })),
  { path: '/admin/', title: 'Innerheal Therapy · Demo Dashboard', description: 'Local demo content dashboard.', noindex: true },
  { path: '/404.html', title: 'Page not found | Innerheal Therapy', description: 'This Innerheal Therapy page could not be found.', noindex: true }
];

export const publicRouteDefinitions = routeDefinitions.filter(route => !route.noindex && route.path !== '/404.html');
export const normalizePath = path => {
  const clean = (path || '/').split('?')[0].split('#')[0].replace(/\/{2,}/g, '/');
  if (clean === '/' || clean === '/404.html') return clean;
  return `${clean.replace(/\/$/, '')}/`;
};
export const getRoute = path => {
  const normalized = normalizePath(path);
  return routeDefinitions.find(route => route.path === normalized) || { path: normalized, title: 'Page not found | Innerheal Therapy', description: 'This Innerheal Therapy page could not be found.', noindex: true, notFound: true };
};

const PageLink = ({ to, children, className = '', ariaLabel }) => <a className={className} href={to} aria-label={ariaLabel}>{children}</a>;
const ExternalLink = ({ href, children, className = '', ariaLabel, title }) => <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} title={title}>{children}</a>;

function BrandMark() {
  return <a className="brand" href="/" aria-label="Innerheal Therapy home">
    <img className="brand-logo" src="/images/innerheal-logo.png" alt="" width="640" height="323" decoding="async"/>
  </a>;
}

function SiteHeader({ active, contact }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ['/services/', 'Support'], ['/about/', 'Our approach'],
    ['/team/', 'Our people'], ['/journal/', 'Journal'], ['/visit/', 'Visit us']
  ];
  return <>
    <div className="topline"><span><span className="live-dot"/> A gentler place to begin</span><span className="topline-right">BANJARA HILLS · HYDERABAD <span>·</span> PEOPLE FIRST, ALWAYS</span></div>
    <header className="nav-wrap">
      <BrandMark />
      <button className="mobile-menu" onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
        {links.map(([href, label]) => <PageLink key={href} to={href} className={active === href ? 'active' : ''}>{label}</PageLink>)}
        <ExternalLink className="nav-book" href={contact.bookingUrl}>Book a conversation <ArrowUpRight size={15}/></ExternalLink>
      </nav>
    </header>
  </>;
}

function SiteFooter({ contact }) {
  return <footer className="footer page-pad site-footer">
    <BrandMark />
    <div className="footer-middle"><span>THERAPY, AT YOUR PACE.</span><span>HYDERABAD · INDIA</span></div>
    <div className="footer-links">
      <ExternalLink href={contact.mapUrl} ariaLabel="Open Innerheal on Google Maps"><MapPin size={15}/> Maps</ExternalLink>
      <ExternalLink href={contact.instagram} ariaLabel="Open Innerheal on Instagram"><Instagram size={15}/> Instagram</ExternalLink>
      <ExternalLink href={contact.whatsappUrl} ariaLabel="Message Innerheal on WhatsApp"><MessageCircle size={15}/> WhatsApp</ExternalLink>
    </div>
    <p className="footer-note">Information is for general guidance, not a crisis service. Opening hours are shown as listed on Google Maps and may differ. <a href="/visit/">Contact Innerheal</a> to confirm practical details.</p>
    <span className="copyright">© Innerheal Therapy Centre · <a href={officialInstagram} target="_blank" rel="noopener noreferrer">Instagram</a> · <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">Google Maps</a></span>
  </footer>;
}

export function SiteLayout({ active = '/', contact, children }) {
  return <div className="site-shell" id="top"><SiteHeader active={active} contact={contact}/>{children}<SiteFooter contact={contact}/></div>;
}

function Eyebrow({ children, number }) {
  return <div className="section-kicker"><span>{number || <span className="eyebrow-line"/>}</span>{children}</div>;
}

function PrimaryButton({ href, children, outline = false }) {
  return <a className={`button ${outline ? 'button-outline' : 'button-dark'}`} href={href}>{children}<ArrowUpRight size={16}/></a>;
}

function TrustStrip({ data }) {
  return <div className="trust-strip page-pad">
    <div className="trust-rating"><span className="trust-stars" aria-label="Rated 4.9 out of 5 on Google">★★★★★</span><b>{data.listing.rating}<span>/5</span></b><span>{data.listing.count} Google reviews</span><ExternalLink href={googleReviewsUrl}>Read on Google <ArrowUpRight size={12}/></ExternalLink></div>
    <div className="trust-detail"><span><Check size={14}/> In-person & online options</span><span><MapPin size={14}/> Banjara Hills, Hyderabad</span><span><Clock3 size={14}/> Daily hours listed on Maps</span></div>
  </div>;
}

function InstagramCard({ item }) {
  return <article className="instagram-card">
    <div className="instagram-card-head"><span><Instagram size={15}/> @innerhealtherapy</span><ExternalLink href={item.href} className="social-open">Open post <ArrowUpRight size={13}/></ExternalLink></div>
    <div className="instagram-embed">
      <ExternalLink href={item.href} className={`instagram-preview instagram-preview-${item.id}`} ariaLabel={`Open original Instagram ${item.type}: ${item.title}`}>
        <span className="instagram-preview-kicker"><Instagram size={18}/> INNERHEAL ON INSTAGRAM</span>
        <span className="instagram-preview-type">{item.type === 'reel' ? 'REEL' : 'POST'}</span>
        <strong>{item.title}</strong>
        <span className="instagram-preview-open">View original {item.type} <ArrowUpRight size={16}/></span>
      </ExternalLink>
      {item.embed && <iframe src={item.embed} title={`Instagram ${item.type} from Innerheal Therapy: ${item.title}`} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" onError={event => { event.currentTarget.style.display = 'none'; }}/>}
    </div>
    <div className="instagram-caption"><span>{item.date} · {item.type === 'reel' ? 'Reel' : 'Post'}</span><h3>{item.title}</h3><p>{item.caption}</p></div>
  </article>;
}

function ServiceCard({ service, index }) {
  const icon = service.id === 'sound' ? <AudioLines size={18}/> : service.id === 'couples' ? <Heart size={18}/> : service.id === 'individual' ? <Leaf size={18}/> : <ArrowUpRight size={18}/>;
  return <article className="offering-card">
    <div className="offering-top"><span className="offering-index">0{index + 1}</span><span className="offering-icon">{icon}</span></div>
    <span className="offering-category">{service.category}</span>
    <h3>{service.name}</h3>
    <p>{service.description}</p>
    <PageLink to={`/services/#${service.id}`} className="quiet-link">Explore this support <ArrowRight size={15}/></PageLink>
  </article>;
}

function ReviewSection({ data }) {
  return <section className="review-band page-pad">
    <div className="review-heading"><Eyebrow number="04">WORDS FROM GOOGLE</Eyebrow><h2 className="display">Kind words,<br/><em>shared in public.</em></h2><p>Read more thoughts from people who have visited Innerheal on Google Maps.</p><ExternalLink className="button button-light" href={googleReviewsUrl}>See Google reviews <ArrowUpRight size={15}/></ExternalLink></div>
    <div className="review-cards">{data.testimonials.slice(0, 2).map((review, index) => <figure key={review.id} className="review-card"><div className="review-card-mark"><Quote size={20}/><span aria-label="Google review">Google · ★★★★★</span></div><blockquote>“{review.quote}”</blockquote><figcaption><span>{review.attribution || 'Public Google review'}</span><ExternalLink href={googleReviewsUrl}>View on Google <ArrowUpRight size={12}/></ExternalLink></figcaption><span className="review-card-no">0{index + 1}</span></figure>)}</div>
    <div className="review-source-note">Google Maps rating: {data.listing.rating}/5 from {data.listing.count} reviews · checked {data.listing.checked}.</div>
  </section>;
}

const HomeFaq = ({ data }) => {
  const [expanded, setExpanded] = useState(0);
  return <div className="home-faq-list">{data.faqs.slice(0, 4).map((item, index) => <div key={item.q} className={`home-faq-item ${expanded === index ? 'expanded' : ''}`}>
    <button onClick={() => setExpanded(expanded === index ? -1 : index)} aria-expanded={expanded === index}><span>0{index + 1}</span><strong>{item.q}</strong><span className="home-faq-toggle">{expanded === index ? '−' : '+'}</span></button>
    {expanded === index && <p>{item.a}</p>}
  </div>)}</div>;
};

function VisitTeaser({ data }) {
  return <section className="home-visit page-pad">
    <div className="home-visit-copy"><Eyebrow number="06">FIND YOUR WAY</Eyebrow><h2 className="display">A space to<br/><em>arrive as you are.</em></h2><p>Find Innerheal Therapy Centre in Banjara Hills, Hyderabad. Call, book online or open the location in Google Maps.</p>
      <div className="home-contact-row"><MapPin size={17}/><span>{data.contact.address}</span></div><div className="home-contact-row"><Clock3 size={17}/><span>Daily, 11 am–6 pm <small>Hours shown on Google Maps; may differ.</small></span></div>
      <div className="button-row"><PrimaryButton href={data.contact.mapUrl}>Open Google Maps</PrimaryButton><PrimaryButton href="/visit/" outline>Contact & booking</PrimaryButton></div>
    </div>
    <div className="home-map-card"><iframe title="Map showing Innerheal Therapy Centre in Banjara Hills, Hyderabad" src="https://www.google.com/maps?q=17.4264945%2C78.444474&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><ExternalLink href={googleMapsUrl} className="home-map-link"><span><b>Innerheal Therapy Centre</b><small>Banjara Hills · Hyderabad</small></span><ArrowUpRight size={17}/></ExternalLink></div>
  </section>;
}

function HomePage({ data }) {
  const featured = data.gallery[0];
  return <SiteLayout active="/" contact={data.contact}>
    <main>
      <section className="home-hero page-pad">
        <div className="home-hero-copy"><Eyebrow>THERAPY · HYDERABAD</Eyebrow><h1>Space to feel.<br/><em>Support to move forward.</em></h1><p>Thoughtful support for life’s complicated moments. Begin with individual or couples therapy, explore group sessions, or find a quieter pause in sound healing.</p><div className="button-row"><PrimaryButton href={data.contact.bookingUrl}>Begin with a conversation</PrimaryButton><a className="text-link" href="/services/">Explore support <ArrowDownRight size={16}/></a></div>
          <div className="home-hero-note"><div className="hero-mini-avatars">{data.therapists.map(person => <img key={person.name} src={person.image} alt="" loading="lazy"/>)}</div><span><b>People before everything</b><small>A human-first therapy practice in Hyderabad</small></span></div>
        </div>
        <div className="home-hero-visual"><img src={featured?.src || '/images/google-maps-business-photo.jpg'} alt={featured?.alt || 'A quiet room at Innerheal Therapy Centre'} fetchPriority="high"/><span className="home-image-credit">INNERHEAL THERAPY CENTRE · BANJARA HILLS</span><div className="home-image-stamp"><span>there is</span><i>room</i><span>to begin</span><span className="stamp-sun">✳</span></div></div>
        <a className="home-scroll" href="#support">SCROLL TO EXPLORE <ArrowDownRight size={14}/></a><div className="home-hero-micro">YOUR PACE · YOUR NEXT STEP <span>—</span> ONLINE & IN PERSON</div>
      </section>
      <TrustStrip data={data}/>
      <section className="home-intro page-pad" id="support"><div className="home-intro-kicker"><Eyebrow number="01">A GENTLER PLACE TO START</Eyebrow><span className="intro-star">✳</span></div><div className="home-intro-grid"><h2 className="display">You don’t need<br/>to have it <em>figured<br/>out to begin.</em></h2><div><p>When life feels heavy, confusing or stuck, it can help to talk with someone who will meet you with care and curiosity. Innerheal makes room for honest conversations about what is happening—and what you would like to change.</p><p>Start with the kind of support that feels closest to your needs. You can ask questions, understand the practical details and take one step at a time.</p><PageLink to="/about/" className="quiet-link">Learn about our approach <ArrowRight size={15}/></PageLink></div></div><div className="home-values"><span><Leaf size={15}/> AT YOUR PACE</span><span><Heart size={15}/> WITHOUT JUDGEMENT</span><span><SparklesIcon/> ROOM TO GROW</span><span className="home-values-note">A little more room to feel like yourself.</span></div></section>
      <section className="home-offerings page-pad"><div className="home-section-heading"><div><Eyebrow number="02">WAYS WE CAN SUPPORT</Eyebrow><h2 className="display">Care that meets<br/><em>you here.</em></h2></div><p>Different seasons call for different kinds of support. Explore the services at Innerheal and ask the team which option fits what you are looking for.</p></div><div className="offerings-grid">{data.services.slice(0, 4).map((service, index) => <ServiceCard key={service.id} service={service} index={index}/>)}</div><PageLink to="/services/" className="quiet-link">Explore all services <ArrowRight size={15}/></PageLink></section>
      <section className="home-people page-pad"><div className="home-people-copy"><Eyebrow number="03">THE PEOPLE BEHIND THE PRACTICE</Eyebrow><h2 className="display">Human first.<br/><em>Therapists, too.</em></h2><p>Meet Innerheal’s co-founders and learn more about their published roles and the practice’s approach to care.</p><PageLink to="/team/" className="button button-dark">Meet the team <ArrowUpRight size={15}/></PageLink></div><div className="home-people-images">{data.therapists.map((person, index) => <div key={person.name} className={`home-person-photo person-${index + 1}`}><img src={person.image} alt={`${person.name}, ${person.role.split(' ·')[0]}`} loading="lazy"/><span>0{index + 1} · {person.name}</span></div>)}</div></section>
      <ReviewSection data={data}/>
      <section className="home-social page-pad"><div className="home-section-heading"><div><Eyebrow number="05">A LITTLE FROM OUR INSTAGRAM</Eyebrow><h2 className="display">Moments of<br/><em>space & connection.</em></h2></div><ExternalLink className="quiet-link" href={officialInstagram}>Follow @innerhealtherapy <ArrowUpRight size={15}/></ExternalLink></div><div className="instagram-grid">{instagramMoments.slice(0, 2).map(item => <InstagramCard key={item.id} item={item}/>)}</div><p className="social-credit">Original Instagram media by Innerheal Therapy · <ExternalLink href={officialInstagram}>Open the profile <ArrowUpRight size={12}/></ExternalLink></p></section>
      <section className="home-journal page-pad"><div className="home-section-heading"><div><Eyebrow number="07">THE INNERHEAL JOURNAL</Eyebrow><h2 className="display">Good questions.<br/><em>Gentle guidance.</em></h2></div><PageLink to="/journal/" className="quiet-link">Read all articles <ArrowRight size={15}/></PageLink></div><div className="journal-card-grid">{journalPosts.map(post => <JournalCard key={post.slug} post={post}/>)}</div></section>
      <HomeVisit data={data}/>
      <section className="home-faq page-pad"><div className="home-faq-title"><Eyebrow number="08">A FEW THINGS TO KNOW</Eyebrow><h2 className="display">Before you<br/><em>reach out.</em></h2><p>Start with what you need to know. If your question isn’t here, contact the team directly.</p><PageLink to="/visit/#booking" className="quiet-link">Ask Innerheal <ArrowRight size={15}/></PageLink></div><HomeFaq data={data}/></section>
      <section className="home-closing-cta page-pad"><span className="closing-doodle">✳</span><Eyebrow>A SOFTER START</Eyebrow><h2 className="display">You can begin<br/><em>right where you are.</em></h2><p>A conversation can be enough for today.</p><PrimaryButton href={data.contact.bookingUrl}>Book a conversation</PrimaryButton><span className="cta-bottom">NO PERFECT WORDS REQUIRED</span></section>
    </main>
  </SiteLayout>;
}

function SparklesIcon() { return <span className="sparkles-static" aria-hidden="true">✳</span>; }

function JournalCard({ post, index = 0 }) {
  return <article className={`journal-card journal-card-${index + 1}`}>
    <div className="journal-card-top"><span>{post.eyebrow}</span><BookOpen size={17}/></div>
    <span className="journal-read-time">{post.readTime}</span>
    <h3>{post.title}</h3><p>{post.excerpt}</p>
    <PageLink to={`/journal/${post.slug}/`} className="quiet-link">Read article <ArrowRight size={15}/></PageLink>
  </article>;
}

function HomeVisit({ data }) { return <VisitTeaser data={data}/>; }

function PageBanner({ eyebrow, title, lead, image, imageAlt, children }) {
  return <section className={`page-banner page-pad ${image ? 'with-image' : ''}`}>
    <div className="page-banner-copy"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{lead}</p>{children}</div>
    {image && <div className="page-banner-image"><img src={image} alt={imageAlt || ''} loading="lazy"/><span>INNERHEAL THERAPY · HYDERABAD</span></div>}
  </section>;
}

function ServicesPage({ data }) {
  return <SiteLayout active="/services/" contact={data.contact}><main>
    <PageBanner eyebrow="SUPPORT, AT YOUR PACE" title={<>Different seasons.<br/><em>Different kinds of care.</em></>} lead="Explore the support Innerheal offers, then speak with the team about what suits your needs, schedule and preferences." image={data.gallery[0].src} imageAlt={data.gallery[0].alt}/>
    <section className="services-page-list page-pad"><div className="services-page-intro"><Eyebrow number="01">THE SERVICES</Eyebrow><p>Choose a starting point. If you are unsure which option fits, you can ask before booking. Fees, session length and current availability are shared directly by the team.</p></div>
      {data.services.map((service, index) => <article className="service-detail-row" id={service.id} key={service.id}><span className="service-detail-number">0{index + 1}</span><div><span className="offering-category">{service.category}</span><h2>{service.name}</h2><p>{service.description}</p>{service.id === 'sound' && <p className="service-disclaimer">A complementary wellbeing experience, not a replacement for therapy or medical care.</p>}</div><a className="round-arrow" href={data.contact.bookingUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${service.name}`}><ArrowUpRight size={18}/></a></article>)}
    </section>
    <section className="services-faq-band page-pad"><Eyebrow number="02">A CLEAR START</Eyebrow><h2 className="display">Questions are a good<br/><em>place to begin.</em></h2><div className="services-faq-grid"><article><h3>How do I choose?</h3><p>Start by describing what has brought you here. The team can explain the available options and practical details before you decide.</p></article><article><h3>Are online sessions available?</h3><p>Online and in-person therapy options are offered. Confirm the format and current availability when you contact Innerheal.</p></article><article><h3>What does it cost?</h3><p>Fees and session lengths are not published here. Ask the team for current pricing and appointment details.</p></article></div><PrimaryButton href={data.contact.bookingUrl}>Ask about a service</PrimaryButton></section>
    <section className="services-other page-pad"><div><Eyebrow>WORKPLACE & SCHOOL SUPPORT</Eyebrow><h2 className="display">Care that reaches<br/><em>beyond the room.</em></h2></div><div className="services-other-grid">{data.services.slice(4).map(service => <article key={service.id}><span>{service.category}</span><h3>{service.name}</h3><p>{service.description}</p><ExternalLink href={data.contact.whatsappUrl} className="quiet-link">Ask the team <ArrowUpRight size={14}/></ExternalLink></article>)}</div></section>
  </main></SiteLayout>;
}

function AboutPage({ data }) {
  const feature = data.gallery[0];
  return <SiteLayout active="/about/" contact={data.contact}><main>
    <PageBanner eyebrow="A HUMAN-FIRST PRACTICE" title={<>You can start before<br/><em>you feel ready.</em></>} lead="Innerheal creates room for people to notice what they are carrying, make sense of it with support, and find a next step that feels their own." image={feature.src} imageAlt={feature.alt}/>
    <section className="about-statement page-pad"><Eyebrow number="01">THE INNERHEAL APPROACH</Eyebrow><div className="about-statement-grid"><h2 className="display">Care with<br/><em>room to breathe.</em></h2><div><p>There is no perfect way to begin a conversation about therapy. You can arrive with a question, a feeling you cannot name, or simply the sense that something needs attention.</p><p>Innerheal describes its practice as person-centred, inclusive and non-judgmental. The focus is on making space for you to be heard, while moving at a pace that respects where you are today.</p><PageLink to="/services/" className="quiet-link">Find the support that fits <ArrowRight size={15}/></PageLink></div></div></section>
    <section className="about-principles page-pad"><div className="about-principle"><span>01</span><Leaf size={20}/><h3>At your pace</h3><p>There is no script for what you should share. Begin with what feels possible.</p></div><div className="about-principle"><span>02</span><Heart size={20}/><h3>People before labels</h3><p>Your story matters more than a tidy explanation of it.</p></div><div className="about-principle"><span>03</span><AudioLines size={20}/><h3>Different ways to care</h3><p>Explore therapy, group support and complementary wellbeing experiences.</p></div></section>
    <section className="about-bridge page-pad"><div className="about-bridge-image"><img src={data.gallery[0].src} alt={feature.alt} loading="lazy"/><span>THE INNERHEAL SPACE · BANJARA HILLS</span></div><div><Eyebrow number="02">CARE THAT MEETS THE MOMENT</Eyebrow><h2 className="display">A place to feel<br/><em>more like yourself.</em></h2><p>Different needs call for different kinds of support. Explore individual or couples therapy, ask about group sessions, or learn about sound healing. Innerheal also lists workplace support and school counselling.</p><PrimaryButton href="/services/">Explore all services</PrimaryButton></div></section>
    <section className="about-cta-band page-pad"><Eyebrow>ONE HONEST CONVERSATION</Eyebrow><h2 className="display">You do not have<br/>to know what comes <em>next.</em></h2><p>Start by asking what support could look like.</p><PrimaryButton href={data.contact.bookingUrl}>Begin with a conversation</PrimaryButton></section>
  </main></SiteLayout>;
}

function TeamPage({ data }) {
  return <SiteLayout active="/team/" contact={data.contact}><main>
    <PageBanner eyebrow="THE PEOPLE BEHIND INNERHEAL" title={<>People before<br/><em>everything.</em></>} lead="Meet the co-founders who introduce Innerheal’s therapy and sound-healing practice. The roles shown here are the titles the clinic publishes." image={data.gallery[0].src} imageAlt={data.gallery[0].alt}/>
    <section className="team-page-grid page-pad">{data.therapists.map((person, index) => <article className="team-page-card" key={person.name}><div className="team-page-photo"><img src={person.image} alt={`${person.name}, ${person.role.split(' ·')[0]}`} loading="lazy"/><span>0{index + 1}</span></div><div className="team-page-info"><span>CO-FOUNDER · INNERHEAL THERAPY</span><h2>{person.name}</h2><p>{person.role.split(' ·')[0]}</p><p className="team-role-note">The role is presented as published by Innerheal Therapy. For professional registration, specific qualifications or experience, contact the clinic directly.</p><ExternalLink className="quiet-link" href={data.contact.bookingUrl}>Ask about working together <ArrowUpRight size={14}/></ExternalLink></div></article>)}</section>
    <section className="team-note-band page-pad"><Eyebrow>THE WAY FORWARD IS YOURS</Eyebrow><h2 className="display">The right support<br/><em>starts with a conversation.</em></h2><p>Ask about the therapist’s approach, the available format, fees and session length before you decide.</p><PrimaryButton href={data.contact.bookingUrl}>Ask a question</PrimaryButton></section>
  </main></SiteLayout>;
}

function BookingPanel({ data }) {
  const formUrl = data.contact.googleFormUrl?.trim();
  return <section className="booking-panel" id="booking">
    <div className="booking-panel-copy"><Eyebrow number="03">BOOKING</Eyebrow><h2 className="display">Make the first<br/><em>move your own.</em></h2><p>Choose the route that feels easiest. Book online or message the team. A custom Google Form booking panel can be connected once its URL is ready.</p><div className="booking-actions"><PrimaryButton href={data.contact.bookingUrl}>Open online booking</PrimaryButton><ExternalLink href={data.contact.whatsappUrl} className="button button-outline">Message on WhatsApp <ArrowUpRight size={15}/></ExternalLink></div></div>
    <div className={`google-form-panel ${formUrl ? 'form-connected' : ''}`}>
      <div className="google-form-panel-top"><span className="form-icon"><Check size={17}/></span><span>{formUrl ? 'BOOKING FORM' : 'GOOGLE FORM · CONNECTION POINT'}</span><span className={`form-status ${formUrl ? 'connected' : ''}`}>{formUrl ? 'CONNECTED' : 'NOT CONNECTED'}</span></div>
      {formUrl ? <><h3>Choose your next step.</h3><p>The clinic’s Google Form will open in a secure Google Forms page. Complete and submit the form there.</p><ExternalLink href={formUrl} className="button button-dark">Open the booking form <ArrowUpRight size={15}/></ExternalLink></> : <><h3>Your booking form<br/><em>will appear here.</em></h3><p>This custom booking area is ready for the Google Form URL. No information is collected on this website yet.</p><span className="form-placeholder-line"/><span className="form-placeholder-line short"/><span className="form-placeholder-button">BOOKING FORM URL NEEDED</span></>}
    </div>
  </section>;
}

function VisitPage({ data }) {
  const { contact } = data;
  const visitPhotos = [
    { src: '/images/google-maps-business-photo.jpg', alt: 'A quiet therapy room with floor mats, cushions, singing bowls and seating.', caption: '01 — The sound room' },
    { src: '/images/innerheal-sound-bowls.webp', alt: 'Singing bowls, candles and a plant arranged in the Innerheal Therapy Centre space.', caption: '02 — Singing bowls & light' },
    { src: '/images/innerheal-room-cushions.webp', alt: 'Colourful floor cushions arranged in a spacious room at Innerheal Therapy Centre.', caption: '03 — A room to settle in' }
  ];
  return <SiteLayout active="/visit/" contact={contact}><main>
    <PageBanner eyebrow="FIND YOUR WAY HERE" title={<>A space to<br/><em>arrive as you are.</em></>} lead="Innerheal Therapy Centre is in Banjara Hills, Hyderabad. Call, book a conversation, or open the location in Google Maps." image={data.gallery[0].src} imageAlt={data.gallery[0].alt}/>
    <section className="visit-page-details page-pad"><div className="visit-detail-copy"><Eyebrow number="01">THE CENTRE</Eyebrow><h2 className="display">Innerheal Therapy<br/><em>Centre.</em></h2><p className="visit-page-lead">A thoughtful place for therapy and emotional wellbeing, close to the centre of Hyderabad.</p><div className="visit-contact-list">
      <div><MapPin size={17}/><span><small>ADDRESS</small><b>{contact.address}</b><ExternalLink href={contact.mapUrl} className="quiet-link">Get directions in Google Maps <ArrowUpRight size={14}/></ExternalLink></span></div>
      <div><Clock3 size={17}/><span><small>HOURS LISTED ON GOOGLE MAPS</small><b>Daily · 11:00 am–6:00 pm</b><small className="detail-note">Hours may differ. Call ahead if you are travelling to the clinic.</small></span></div>
      <div><MessageCircle size={17}/><span><small>PHONE & WHATSAPP</small><a href="tel:+917396435552">{contact.phone}</a><ExternalLink href={contact.whatsappUrl} className="quiet-link">Message on WhatsApp <ArrowUpRight size={14}/></ExternalLink></span></div>
      <div><Instagram size={17}/><span><small>FOLLOW ALONG</small><ExternalLink href={contact.instagram} className="visit-social-link">@innerhealtherapy <ArrowUpRight size={14}/></ExternalLink></span></div>
    </div></div><div className="visit-map-visual"><iframe title="Google Maps location of Innerheal Therapy Centre, Banjara Hills, Hyderabad" src="https://www.google.com/maps?q=17.4264945%2C78.444474&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><ExternalLink href={contact.mapUrl} className="map-directions-link"><span><b>Open the live pin</b><small>Innerheal Therapy Centre · Banjara Hills</small></span><ArrowUpRight size={18}/></ExternalLink></div></section>
    <section className="contact-ways page-pad"><div><Eyebrow number="02">REACH THE TEAM</Eyebrow><h2 className="display">No perfect words<br/><em>required.</em></h2><p>A short question about availability, fees or format is a good place to begin.</p></div><div className="contact-way-cards"><a href="tel:+917396435552"><span>01 · CALL</span><h3>+91 73964 35552</h3><p>Phone number shown on the current Google Maps profile.</p><ArrowUpRight size={17}/></a><ExternalLink href={contact.whatsappUrl}><span>02 · WHATSAPP</span><h3>Send a message</h3><p>Start with a simple question about the support you are looking for.</p><ArrowUpRight size={17}/></ExternalLink><ExternalLink href={contact.instagram}><span>03 · INSTAGRAM</span><h3>@innerhealtherapy</h3><p>See recent posts, reels and updates from the practice.</p><ArrowUpRight size={17}/></ExternalLink></div></section>
    <BookingPanel data={data}/>
    <section className="maps-photo-credit page-pad">
      <div className="visit-photo-gallery" aria-label="Images of the Innerheal Therapy Centre">
        {visitPhotos.map((photo, index) => <figure className={`visit-gallery-image visit-gallery-image-${index + 1}`} key={photo.src}>
          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"/>
          <figcaption>{photo.caption}</figcaption>
        </figure>)}
      </div>
      <div><Eyebrow>THE INNERHEAL SPACE</Eyebrow><h2 className="display">A room to<br/><em>take a breath.</em></h2><p>Photos shared by InnerHeal Therapy Centre on its Google Maps listing.</p><ExternalLink href={contact.mapUrl} className="quiet-link">View the Google Maps profile <ArrowUpRight size={14}/></ExternalLink></div>
    </section>
  </main></SiteLayout>;
}

function JournalPage({ data }) {
  return <SiteLayout active="/journal/" contact={data.contact}><main>
    <PageBanner eyebrow="THE INNERHEAL JOURNAL" title={<>Clear words for<br/><em>complicated moments.</em></>} lead="Practical, thoughtful reading on therapy, relationships and wellbeing. Use these articles to find questions to take into a conversation—not a substitute for care." image={data.gallery[0].src} imageAlt={data.gallery[0].alt}/>
    <section className="journal-page-content page-pad"><div className="journal-feature"><Eyebrow number="01">START HERE</Eyebrow><h2 className="display">Curiosity can be<br/><em>enough for today.</em></h2><p>Read at your own pace. Every article is written to make the next question a little easier to ask.</p></div><div className="journal-page-grid">{journalPosts.map((post, index) => <JournalCard key={post.slug} post={post} index={index}/>)}</div><p className="journal-disclaimer">Innerheal Journal articles offer general information and do not provide diagnosis, therapy or crisis support. For personal advice, speak with an appropriately qualified professional.</p></section>
  </main></SiteLayout>;
}

function ArticlePage({ data, post }) {
  const related = journalPosts.filter(item => item.slug !== post.slug).slice(0, 2);
  return <SiteLayout active="/journal/" contact={data.contact}><main>
    <article className="article-page page-pad">
      <nav className="breadcrumb" aria-label="Breadcrumb"><PageLink to="/">Home</PageLink><span>/</span><PageLink to="/journal/">Journal</PageLink><span>/</span><span>{post.eyebrow}</span></nav>
      <header className="article-header"><Eyebrow>{post.eyebrow} · HYDERABAD</Eyebrow><h1>{post.title}</h1><p>{post.excerpt}</p><div className="article-byline"><span>Innerheal Therapy</span><span>·</span><time dateTime={post.datePublished}>{new Date(`${post.datePublished}T12:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time><span>·</span><span>{post.readTime}</span></div></header>
      <div className="article-cover"><img src={data.gallery[0].src} alt={data.gallery[0].alt} loading="lazy"/><span>INNERHEAL THERAPY · BANJARA HILLS</span></div>
      <div className="article-layout"><aside className="article-aside"><span>IN THIS ARTICLE</span>{post.sections.map((section, index) => <a key={section.heading} href={`#article-section-${index + 1}`}>0{index + 1} · {section.heading}</a>)}<ExternalLink href={officialInstagram}>Follow the practice <ArrowUpRight size={12}/></ExternalLink></aside><div className="article-body">{post.sections.map((section, index) => <section id={`article-section-${index + 1}`} key={section.heading}><span className="article-section-number">0{index + 1}</span><h2>{section.heading}</h2>{section.paragraphs.map((paragraph, pIndex) => <p key={pIndex}>{paragraph}</p>)}</section>)}<div className="article-cta"><h2>Looking for support in Hyderabad?</h2><p>Explore Innerheal’s services or ask the team a question.</p><div className="button-row"><PrimaryButton href="/services/">Explore support</PrimaryButton><PrimaryButton href={data.contact.bookingUrl} outline>Book a conversation</PrimaryButton></div></div></div></div>
    </article>
    <section className="related-journal page-pad"><div className="home-section-heading"><div><Eyebrow>KEEP READING</Eyebrow><h2 className="display">A few more<br/><em>gentle reads.</em></h2></div><PageLink to="/journal/" className="quiet-link">All articles <ArrowRight size={14}/></PageLink></div><div className="journal-card-grid">{related.map(post => <JournalCard key={post.slug} post={post}/>)}</div></section>
  </main></SiteLayout>;
}

function NotFoundPage({ data }) {
  return <SiteLayout contact={data.contact}><main className="not-found-page page-pad"><Eyebrow>THE PAGE IS NOT HERE</Eyebrow><h1 className="display">Let’s find<br/><em>another way.</em></h1><p>The link may have changed. Head back to Innerheal’s home page or explore the journal.</p><div className="button-row"><PrimaryButton href="/">Go to home</PrimaryButton><PrimaryButton href="/journal/" outline>Visit the journal</PrimaryButton></div></main></SiteLayout>;
}

export function RoutePage({ path, data = clinicContent }) {
  const route = getRoute(path);
  if (route.path === '/services/') return <ServicesPage data={data}/>;
  if (route.path === '/about/') return <AboutPage data={data}/>;
  if (route.path === '/team/') return <TeamPage data={data}/>;
  if (route.path === '/visit/') return <VisitPage data={data}/>;
  if (route.path === '/journal/') return <JournalPage data={data}/>;
  if (route.article) return <ArticlePage data={data} post={route.article}/>;
  if (route.notFound || route.path === '/404.html') return <NotFoundPage data={data}/>;
  return <HomePage data={data}/>;
}

export function getStructuredData(path) {
  const route = getRoute(path);
  if (route.noindex || route.notFound) return [];
  const address = clinicContent.contact.address;
  const business = {
    '@context': 'https://schema.org', '@type': 'MedicalBusiness',
    '@id': `${siteOrigin}/#innerheal-therapy`, name: 'InnerHeal Therapy Centre',
    url: siteOrigin, telephone: '+917396435552',
    description: 'Therapy and emotional wellbeing services in Banjara Hills, Hyderabad.',
    image: `${siteOrigin}/images/google-maps-business-photo.jpg`,
    address: { '@type': 'PostalAddress', streetAddress: '1A, No. 8-2-350/13A/3D, Plot No. 37, Road No. 3, near KORA', addressLocality: 'Banjara Hills, Hyderabad', addressRegion: 'Telangana', postalCode: '500082', addressCountry: 'IN' },
    geo: { '@type': 'GeoCoordinates', latitude: 17.4264945, longitude: 78.444474 },
    openingHoursSpecification: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(dayOfWeek => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${dayOfWeek}`, opens: '11:00', closes: '18:00' })),
    sameAs: [googleMapsUrl, officialInstagram]
  };
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Innerheal Therapy', url: siteOrigin, inLanguage: 'en-IN' };
  if (route.article) {
    const article = {
      '@context': 'https://schema.org', '@type': 'Article', headline: route.article.title,
      description: route.article.excerpt, datePublished: route.article.datePublished,
      dateModified: route.article.datePublished, inLanguage: 'en-IN',
      author: { '@type': 'Organization', name: 'Innerheal Therapy' },
      publisher: { '@type': 'Organization', name: 'Innerheal Therapy', url: siteOrigin },
      mainEntityOfPage: `${siteOrigin}${route.path}`,
      image: `${siteOrigin}/images/google-maps-business-photo.jpg`
    };
    return [business, website, article];
  }
  if (route.path === '/') {
    const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: clinicContent.faqs.slice(0, 4).map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) };
    return [business, website, faq];
  }
  return [business, website];
}
