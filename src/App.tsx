import { useEffect, useRef, useState } from 'react';
import BlurText from './components/BlurText';
import RotatingText from './components/RotatingText';
import TextType from './components/TextType';
import LogoLoop from './components/LogoLoop';
import SpotlightCard from './components/SpotlightCard';
import ScrollFloat from './components/ScrollFloat';
import { ImageReveal } from './components/ImageReveal';
import { Navbar } from './components/Navbar';
import { ReudeButton } from './components/ReudeButton';
import { DemoModal } from './components/Modals';
import { ProductDetailPage } from './components/ProductDetailPage';
import { Footer } from './components/Footer';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';
import {
  HERO_KEYWORDS,
  HERO_ROTATING_WORDS,
  INSIGHTS,
  PARTNER_LOGOS,
  PRODUCTS
} from './data/reudeData';

type RouteState =
  | { page: 'home' }
  | { page: 'products' }
  | { page: 'product'; productId: string }
  | { page: 'about' }
  | { page: 'insights' }
  | { page: 'contact'; tab: 'demo' | 'feedback' };

function parseHashRoute(): RouteState {
  const raw = window.location.hash || '#/';
  if (raw.startsWith('#/product/')) {
    const id = raw.replace('#/product/', '').split(/[?#]/)[0];
    if (PRODUCTS.some(p => p.id === id)) {
      return { page: 'product', productId: id };
    }
    return { page: 'products' };
  }
  if (raw.startsWith('#/products')) return { page: 'products' };
  if (raw.startsWith('#/about-us')) return { page: 'about' };
  if (raw.startsWith('#/insights')) return { page: 'insights' };
  if (raw.startsWith('#/contact')) {
    return { page: 'contact', tab: raw.includes('tab=feedback') ? 'feedback' : 'demo' };
  }
  return { page: 'home' };
}

function activeNavHref(route: RouteState): string {
  switch (route.page) {
    case 'products':
    case 'product':
      return '#/products';
    case 'about':
      return '#/about-us';
    case 'insights':
      return '#/insights';
    case 'contact':
      return '#/contact';
    default:
      return '#/';
  }
}

const ABOUT_REUDE_STATEMENT =
  'REUDE Technologies is a pioneering deep tech company focused on developing UAV solutions that meet market demands. Our mission is to revolutionize the UAV industry by offering powerful drone platforms designed for high-payload applications, leveraging our proprietary technology. We excel in creating innovative features such as a robotic arm mechanism for payload adjustments, low-noise propellers and drones engineered to perform reliably in extreme weather all within a sophisticated and nature-inspired design';

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [activeKeywordIdx, setActiveKeywordIdx] = useState(2); // "Payload"
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoProduct, setDemoProduct] = useState('REUDE STINGRAEY™ LOGI');

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroLayerRef = useRef<HTMLDivElement | null>(null);
  const parallaxRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Dynamic document title per route
  useEffect(() => {
    if (route.page === 'products') {
      document.title = 'Products — REUDE Technologies';
    } else if (route.page === 'product') {
      const p = PRODUCTS.find(item => item.id === route.productId);
      const label = p ? `${p.titlePrefix}${p.titleAccent}${p.titleSuffix ?? ''}`.trim() : 'Product';
      document.title = `${label} — REUDE Technologies`;
    } else if (route.page === 'about') {
      document.title = 'About Us — REUDE Technologies';
    } else if (route.page === 'insights') {
      document.title = 'Insights — REUDE Technologies';
    } else if (route.page === 'contact') {
      document.title = 'Contact & Book a Demo — REUDE Technologies';
    } else {
      document.title = 'REUDE Technologies — Autonomous UAV & Robotics Systems';
    }
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setRoute(next);
      const raw = window.location.hash;
      if (raw.startsWith('#/')) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Sync left keyword highlight on homepage
  useEffect(() => {
    if (route.page !== 'home') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const timer = window.setInterval(() => {
      setActiveKeywordIdx(prev => (prev + 1) % HERO_KEYWORDS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [route.page]);

  // Scroll-linked hero depth + Gallery Scroll Float parallax on homepage
  useEffect(() => {
    if (route.page !== 'home') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let rafId = 0;
    const speeds = [-0.08, 0.09, -0.06, 0.08, -0.05];

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const heroEl = heroSectionRef.current;
        const heroLayer = heroLayerRef.current;
        if (heroEl && heroLayer) {
          const h = heroEl.offsetHeight || window.innerHeight;
          const p = Math.min(Math.max(window.scrollY / h, 0), 1);
          const scale = 1 - p * 0.045;
          const radius = p * 24;
          heroLayer.style.transform = `scale(${scale.toFixed(5)})`;
          heroLayer.style.borderRadius = `${radius.toFixed(1)}px`;
        }

        const vh = window.innerHeight || 900;
        parallaxRefs.current.forEach((node, idx) => {
          if (!node) return;
          const rect = node.getBoundingClientRect();
          const centerDelta = rect.top + rect.height / 2 - vh / 2;
          const offset = Math.max(-55, Math.min(55, centerDelta * (speeds[idx] ?? 0)));
          node.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [route.page]);

  const navigate = (hash: string) => {
    window.location.hash = hash;
    setRoute(parseHashRoute());
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openDemoModal = (productName = 'REUDE STINGRAEY™ LOGI') => {
    setDemoProduct(productName);
    setDemoOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-black">
      <Navbar activeLink={activeNavHref(route)} />

      {route.page === 'products' && (
        <main id="main-content">
          <ProductsPage
            onOpenProduct={id => navigate(`#/product/${id}`)}
            onBookDemo={name => openDemoModal(name)}
          />
        </main>
      )}

      {route.page === 'product' && (() => {
        const product = PRODUCTS.find(p => p.id === route.productId) ?? PRODUCTS[0];
        return (
          <main id="main-content">
            <ProductDetailPage
              product={product}
              onBack={() => navigate('#/products')}
              onSelectProduct={id => navigate(`#/product/${id}`)}
              onBookDemo={name => openDemoModal(name)}
              onGiveFeedback={() => navigate('#/contact?tab=feedback')}
            />
          </main>
        );
      })()}

      {route.page === 'about' && (
        <main id="main-content">
          <AboutPage onBookDemo={name => openDemoModal(name)} />
        </main>
      )}

      {route.page === 'insights' && (
        <main id="main-content">
          <InsightsPage />
        </main>
      )}

      {route.page === 'contact' && (
        <main id="main-content">
          <ContactPage key={route.tab} initialTab={route.tab} />
        </main>
      )}

      {route.page === 'home' && (
        <main id="main-content">
          {/* Hero Section (Laptop 1280x720 & Desktop 1440x900 tuned) */}
          <section
            ref={heroSectionRef}
            id="hero"
            className="relative h-svh min-h-[640px] w-full overflow-hidden bg-white"
          >
            <div
              ref={heroLayerRef}
              className="relative h-full w-full origin-center px-4 pt-5 pb-6 transition-[border-radius] duration-150 md:px-8 md:py-7 lg:px-[62px]"
            >
              <div className="relative flex h-full w-full flex-col items-center justify-between pt-16 md:pt-20 xl:pt-24">
                {/* Mobile horizontal capability strip */}
                <ul
                  className="mb-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-2 md:hidden"
                  aria-label="Key capabilities"
                >
                  {HERO_KEYWORDS.map((word, idx) => (
                    <li key={word}>
                      <button
                        type="button"
                        onClick={() => setActiveKeywordIdx(idx)}
                        className={`cursor-pointer whitespace-nowrap bg-transparent py-0.5 text-xs transition-colors duration-300 sm:text-[13.5px] ${
                          activeKeywordIdx === idx ? 'font-medium text-black' : 'text-black/45'
                        }`}
                      >
                        {word}
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Center Hero Heading Stack */}
                <div className="z-10 flex flex-col items-center text-center">
                  <BlurText
                    text="STINGRAEY — The Power of Payload Autonomy"
                    effect="blur"
                    animateBy="words"
                    trigger="load"
                    delay={55}
                    blur={8}
                    stepDuration={0.32}
                    className="font-display justify-center text-base font-normal text-black/55 md:text-[20px] xl:text-[22px] md:text-black"
                  />

                  <h1
                    aria-label="Automation Reimagined"
                    className="font-display mt-1 flex flex-col items-center justify-center text-[48px] leading-[1.15] font-bold tracking-normal text-black md:flex-row md:gap-x-5 md:text-[68px] xl:text-[90px]"
                  >
                    <span>Automation</span>
                    <span aria-hidden="true">
                      <RotatingText
                        texts={HERO_ROTATING_WORDS}
                        effect="slide"
                        direction="up"
                        highlight={false}
                        staggerFrom="last"
                        staggerDuration={0.025}
                        rotationInterval={2400}
                        splitLevelClassName="overflow-hidden pb-1"
                        mainClassName="italic text-[#ff5e2b]"
                      />
                    </span>
                  </h1>
                </div>

                {/* Desktop Left Vertical Keyword List */}
                <ul
                  className="absolute top-1/2 left-0 z-10 hidden -translate-y-1/2 flex-col gap-1.5 md:flex"
                  aria-label="Key capabilities"
                >
                  {HERO_KEYWORDS.map((word, idx) => (
                    <li key={word}>
                      <button
                        type="button"
                        onClick={() => setActiveKeywordIdx(idx)}
                        className={`cursor-pointer bg-transparent text-left text-base transition-colors duration-300 ${
                          activeKeywordIdx === idx ? 'font-medium text-black' : 'text-black/45 hover:text-black/80'
                        }`}
                      >
                        {word}
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Center Drone Video */}
                <div className="flex min-h-0 w-full flex-1 items-center justify-center">
                  <video
                    src="/assets/hero-drone.mp4"
                    poster="/assets/product-stingraey.png"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="max-h-[220px] w-[min(560px,86vw)] object-contain mix-blend-multiply [filter:brightness(1.03)_contrast(1.05)] md:max-h-[270px] xl:max-h-[340px]"
                  />
                </div>

                {/* Hero Bottom Bar */}
                <div className="z-10 flex w-full items-end justify-between gap-6">
                  <div className="flex max-w-[360px] flex-col gap-4 md:gap-5">
                    <p className="text-base leading-[1.6] text-black">
                      Multipurpose Drone for Labor Intensive High Payload Applications
                    </p>
                    <ReudeButton label="Book a Demo" onClick={() => openDemoModal('REUDE STINGRAEY™ LOGI')} />
                  </div>

                  <a
                    href="#about"
                    aria-label="Scroll to About section"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center p-1"
                  >
                    <span className="flex h-9 w-[22px] justify-center rounded-xl border-[1.5px] border-black pt-[7px]">
                      <span className="h-1.5 w-0.5 animate-bounce rounded-full bg-black" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Clean Proof & About Section */}
          <section id="about" className="bg-white px-4 py-16 md:py-20 lg:pt-[100px] lg:pb-[110px]">
            <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-12 md:gap-[62px]">
              <div className="flex max-w-[800px] flex-col items-center gap-6 text-center">
                <img src="/assets/reude-icon.jpg" alt="REUDE emblem" className="h-[45px] w-[60px] object-contain" />
                <h2 className="font-display text-[32px] leading-[1.2] font-semibold text-black md:text-[36px] xl:text-[48px]">
                  Multipurpose Drone for Labor Intensive High Payload Applications
                </h2>
              </div>

              <div className="flex w-full flex-col items-center gap-5">
                <p className="text-center text-base text-black">Supported and Recognized By</p>
                <div className="w-full max-w-[900px]">
                  <LogoLoop
                    logos={PARTNER_LOGOS}
                    speed={85}
                    direction="left"
                    logoHeight={38}
                    gap={62}
                    fadeOut={true}
                    fadeOutColor="#ffffff"
                    hoverSpeed={0}
                    scaleOnHover={true}
                    ariaLabel="Supported and recognized partners"
                  />
                </div>
              </div>

              <SpotlightCard
                theme="light"
                spotlightColor="#ff5e2b"
                intensity={0.12}
                spotlightSize={320}
                borderGlow={0.5}
                proximity={80}
                shape="circle"
                className="w-full rounded-3xl !bg-[#f7f7f7] !p-3 !shadow-none"
              >
                <div className="flex flex-col gap-8 rounded-2xl bg-white p-6 md:gap-[52px]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center rounded-lg bg-[#ff5e2b] px-3.5 py-1.5 text-sm font-medium text-white">
                      About Reude
                    </span>
                    <svg className="h-8 w-8 shrink-0 fill-black" viewBox="0 0 256 256" aria-hidden="true">
                      <path d="M116,72v88a48.05,48.05,0,0,1-48,48,8,8,0,0,1,0-16,32,32,0,0,0,32-32v-8H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56h60A16,16,0,0,1,116,72ZM216,56H156a16,16,0,0,0-16,16v64a16,16,0,0,0,16,16h60v8a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,216,56Z" />
                    </svg>
                  </div>

                  <div className="grid w-full">
                    <p
                      aria-hidden="true"
                      className="font-display pointer-events-none invisible col-start-1 row-start-1 w-full min-w-0 text-xl leading-[1.45] font-normal select-none md:text-2xl"
                    >
                      {ABOUT_REUDE_STATEMENT}
                    </p>
                    <TextType
                      as="p"
                      text={ABOUT_REUDE_STATEMENT}
                      typingSpeed={16}
                      variableSpeed={{ min: 10, max: 24 }}
                      initialDelay={160}
                      loop={false}
                      startOnVisible={true}
                      typeEffect="fade"
                      cursorStyle="bar"
                      cursorColor="#ff5e2b"
                      cursorGlide={true}
                      showCursor={true}
                      className="font-display col-start-1 row-start-1 w-full min-w-0 text-xl leading-[1.45] font-normal text-black md:text-2xl"
                    />
                  </div>

                  <div className="flex justify-end border-t border-[#e6e6e8] pt-4">
                    <a
                      href="#/about-us"
                      className="text-sm font-medium text-black/65 transition hover:text-[#ff5e2b]"
                    >
                      Meet the Founder &amp; Engineering Principles &rarr;
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </section>

          {/* Product Ecosystem Section (Reusing ProductsPage Showcase) */}
          <section id="products" className="overflow-x-hidden bg-white">
            <ProductsPage
              embedded={true}
              onOpenProduct={id => navigate(`#/product/${id}`)}
              onBookDemo={name => openDemoModal(name)}
            />
          </section>

          {/* Gallery / Sticky Brand Showcase */}
          <section id="showcase" className="overflow-visible bg-white px-4 pt-20 pb-8 md:pt-[60px] lg:pt-[120px]">
            <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[60px]">
              <div className="sticky top-[100px] z-[1] flex flex-col items-center gap-4 py-5 text-center md:top-[160px]">
                <img src="/assets/reude-icon.jpg" alt="REUDE emblem" className="h-[45px] w-[60px] object-contain" />
                <ScrollFloat
                  effect="float"
                  splitBy="chars"
                  fromColor="#ff5e2b"
                  stagger={0.04}
                  distance={70}
                  textClassName="font-display text-[56px] leading-[1.1] font-bold tracking-[0.04em] text-black md:text-[72px] xl:text-[90px]"
                >
                  REUDE
                </ScrollFloat>
                <p className="max-w-[460px] text-base leading-[1.6] text-black">
                  REUDE delivers autonomous high-payload drone automation for logistics, agriculture, and industrial
                  missions worldwide.
                </p>
              </div>

              <div className="relative z-[2] flex w-full flex-col">
                <div className="flex justify-center py-4 md:justify-start md:pl-10">
                  <div
                    ref={el => {
                      parallaxRefs.current[0] = el;
                    }}
                    className="h-[240px] w-full md:h-[231px] md:w-[280px] xl:h-[330px] xl:w-[400px]"
                  >
                    <ImageReveal className="h-full w-full overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
                      <img
                        src="/assets/gallery-5.jpeg"
                        alt="REUDE heavy-lift UAV chassis studio profile"
                        className="h-full w-full object-cover"
                      />
                    </ImageReveal>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-6 py-4 md:flex-nowrap md:justify-between md:pl-[74px] xl:pl-[290px]">
                  <div
                    ref={el => {
                      parallaxRefs.current[1] = el;
                    }}
                    className="h-[180px] w-[calc(50%-12px)] md:h-[230px] md:w-[180px] xl:h-[292px] xl:w-[228px]"
                  >
                    <ImageReveal
                      delay={0.08}
                      className="h-full w-full overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                    >
                      <img
                        src="/assets/gallery-3.jpeg"
                        alt="REUDE drone carbon airframe detail"
                        className="h-full w-full object-cover"
                      />
                    </ImageReveal>
                  </div>
                  <div
                    ref={el => {
                      parallaxRefs.current[2] = el;
                    }}
                    className="h-[240px] w-full md:h-[340px] md:w-[300px] xl:h-[448px] xl:w-[396px]"
                  >
                    <ImageReveal
                      delay={0.14}
                      className="h-full w-full overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                    >
                      <img
                        src="/assets/gallery-4.png"
                        alt="Precision GAPs payload lock mechanism"
                        className="h-full w-full object-cover"
                      />
                    </ImageReveal>
                  </div>
                </div>

                <div className="flex flex-wrap items-start justify-center gap-6 py-4 md:flex-nowrap md:justify-between md:px-10 md:py-[50px] xl:px-[100px] xl:pt-[70px] xl:pb-[60px] xl:pl-[140px]">
                  <div
                    ref={el => {
                      parallaxRefs.current[3] = el;
                    }}
                    className="h-[180px] w-[calc(50%-12px)] md:h-[130px] md:w-[200px] xl:h-[175px] xl:w-[269px]"
                  >
                    <ImageReveal
                      delay={0.08}
                      className="h-full w-full overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                    >
                      <img
                        src="/assets/gallery-1.jpeg"
                        alt="Brushless motor and carbon rotor arm"
                        className="h-full w-full object-cover"
                      />
                    </ImageReveal>
                  </div>
                  <div
                    ref={el => {
                      parallaxRefs.current[4] = el;
                    }}
                    className="h-[240px] w-full md:h-[182px] md:w-[280px] xl:h-[243px] xl:w-[373px]"
                  >
                    <ImageReveal
                      delay={0.14}
                      className="h-full w-full overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                    >
                      <img
                        src="/assets/gallery-2.jpeg"
                        alt="REUDE custom orange anodized center hub"
                        className="h-full w-full object-cover"
                      />
                    </ImageReveal>
                  </div>
                </div>
              </div>

              <ImageReveal className="relative z-[2] aspect-[1076/699] w-full overflow-hidden rounded-2xl">
                <img
                  src="/assets/gallery-wide.jpg"
                  alt="REUDE drone undergoing outdoor field demonstration"
                  className="h-full w-full object-cover"
                />
              </ImageReveal>
            </div>
          </section>

          {/* REUDE Insights Section */}
          <section id="insights" className="overflow-x-hidden bg-[#f7f7f7] px-4 pt-[60px] pb-20">
            <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[42px]">
              <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                <div className="flex flex-col gap-3">
                  <h2 className="font-display text-[32px] leading-[1.2] font-semibold text-black md:text-[36px] xl:text-[48px]">
                    REUDE Insights
                  </h2>
                  <p className="text-base text-black/75">Latest updates on Reude.</p>
                </div>
                <ReudeButton label="Read more" icon="caret" href="#/insights" />
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {INSIGHTS.filter(item => item.tall).map(card => (
                  <ImageReveal key={card.id} className="h-full">
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative block min-h-[420px] w-full overflow-hidden rounded-2xl bg-[#111111] md:min-h-[654px]"
                    >
                      <img
                        src={card.image}
                        alt={card.alt}
                        className="absolute inset-0 h-full w-full object-cover object-[center_22%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="relative z-[1] flex h-full min-h-[inherit] w-full items-end bg-gradient-to-b from-black/0 via-black/15 to-black/82 p-7 transition-colors duration-300 group-hover:to-black/92">
                        <div className="flex w-full items-end justify-between gap-4">
                          <h3 className="font-display text-xl leading-[1.35] font-medium text-white md:text-2xl">
                            {card.title}
                          </h3>
                          <span className="shrink-0 translate-y-1 text-xs font-medium text-[#ff5e2b] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            Read &rarr;
                          </span>
                        </div>
                      </div>
                    </a>
                  </ImageReveal>
                ))}

                <div className="flex flex-col gap-6">
                  {INSIGHTS.filter(item => !item.tall).map((card, i) => (
                    <ImageReveal key={card.id} delay={0.08 * (i + 1)}>
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block min-h-[280px] w-full overflow-hidden rounded-2xl bg-[#111111] md:min-h-[315px]"
                      >
                        <img
                          src={card.image}
                          alt={card.alt}
                          className="absolute inset-0 h-full w-full object-cover object-[center_22%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <div className="relative z-[1] flex h-full min-h-[inherit] w-full items-end bg-gradient-to-b from-black/0 via-black/20 to-black/85 p-6 sm:p-7 transition-colors duration-300 group-hover:to-black/92">
                          <h3 className="font-display text-lg leading-[1.35] font-medium text-white md:text-xl xl:text-2xl">
                            {card.title}
                          </h3>
                        </div>
                      </a>
                    </ImageReveal>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Shared Formal Architectural Dark Footer */}
      <Footer onGetInTouch={() => navigate('#/contact')} />

      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} defaultProduct={demoProduct} />
    </div>
  );
}
