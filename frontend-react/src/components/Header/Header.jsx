/**
 * Site Header
 *
 * Renders desktop and mobile navigation, accessible mega menus,
 * and client-side navigation for the complete website.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import './Header.css';
import logo from '../../assets/image/header_footer_img/header_logo.webp';
import newBadge from '../../assets/image/header_footer_img/new-badge.webp';

// Primary engineering destinations displayed in desktop and mobile menus.

const services = [
  {
    page: 'vlsi',
    href: '/vlsi#top',
    label: 'VLSI Engineering',
    eyebrow: 'SILICON ENGINEERING',
    title: 'End-to-End Silicon Engineering',
    description: 'Design, verification, and implementation expertise across the complete chip lifecycle.',
    cta: 'Explore VLSI Engineering',
  },
  {
    page: 'embedded',
    href: '/embedded#top',
    label: 'Embedded Engineering',
    eyebrow: 'SYSTEM ENGINEERING',
    title: 'Reliable Embedded Systems',
    description: 'Integrated hardware and firmware engineered for dependable real-world performance.',
    cta: 'Explore Embedded Engineering',
  },
  {
    page: 'edgeai',
    href: '/edgeai#top',
    label: 'Edge AI Engineering',
    eyebrow: 'EDGE AI ENGINEERING',
    title: 'Intelligence at the Edge',
    description: 'Optimized AI solutions spanning model development, hardware acceleration, and edge deployment.',
    cta: 'Explore Edge AI Engineering',
  },
];

// Product entries displayed in the Products section of the mega menu.

const products = [
  {
    page: 'som',
    href: '/som',
    label: 'SOM',
    eyebrow: 'SYSTEM ON MODULE',
    title: 'System on Module (SOM)',
    description: 'Compact, production-ready compute modules integrating processor, memory, and connectivity for embedded and edge applications.',
    cta: 'Explore SOM',
  },
  {
    page: 'power-module',
    href: '/power-module',
    label: 'Power Module',
    eyebrow: 'POWER MODULE',
    title: 'Power Module',
    description: 'Power the next generation of intelligent devices with modular power solutions for voltage conversion, regulation, and distribution across embedded and industrial systems.',
    cta: 'Explore Power Module',
  },
];

const ChevronDown = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
    <path d="m4 6 4 4 4-4" />
  </svg>
);

const ArrowRight = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 18 18" aria-hidden="true">
    <path d="M3 9h12M10.5 4.5 15 9l-4.5 4.5" />
  </svg>
);

/**
 * @param {Object} props
 * @param {string} props.currentPage - Identifier for the currently rendered page.
 * @param {(page: string, targetId?: string) => void} props.setCurrentPage - Updates the active client-side page and optional section target.
 */

export default function Header({ currentPage, setCurrentPage }) {
  const headerRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [megaOpen, setMegaOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [activeCompanyCategory, setActiveCompanyCategory] = useState('about');
  const [activeCategory, setActiveCategory] = useState('services');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);

  const clearTimers = useCallback(() => {
    window.clearTimeout(openTimerRef.current);
    window.clearTimeout(closeTimerRef.current);
  }, []);

  const closeAll = useCallback(() => {
    clearTimers();
    setMegaOpen(false);
    setCompanyOpen(false);
    setMobileOpen(false);
    setMobileSection(null);
  }, [clearTimers]);

  const openMegaWithDelay = () => {
    window.clearTimeout(closeTimerRef.current);
    window.clearTimeout(openTimerRef.current);
    openTimerRef.current = window.setTimeout(() => {
      if (services.some((service) => service.page === currentPage)) {
        setActiveCategory('services');
      } else if (currentPage === 'technologies') {
        setActiveCategory('technologies');
      } else if (products.some((p) => p.page === currentPage)) {
        setActiveCategory('products');
      }
      setCompanyOpen(false);
      setMegaOpen(true);
    }, 120);
  };

  const openCompanyWithDelay = () => {
    window.clearTimeout(closeTimerRef.current);
    window.clearTimeout(openTimerRef.current);
    openTimerRef.current = window.setTimeout(() => {
      setMegaOpen(false);
      setCompanyOpen(true);
      setActiveCompanyCategory(currentPage === 'careers' || currentPage.startsWith('career-') ? 'careers' : 'about');
    }, 120);
  };

  const closeMenusWithDelay = () => {
    window.clearTimeout(openTimerRef.current);
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setMegaOpen(false);
      setCompanyOpen(false);
    }, 150);
  };

  // Close navigation overlays for outside interaction, Escape, or browser history changes.

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) closeAll();
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeAll();
    };

    const handlePopState = () => closeAll();

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', handlePopState);

    // Remove global listeners and delayed menu actions when the header unmounts.

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);
      clearTimers();
    };
  }, [clearTimers, closeAll]);

  // Lock document scrolling while the mobile navigation drawer is open.

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Restore the body's prior overflow value when the drawer closes.

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  /** Closes all menus, updates the active page, and resets its scroll position. */

  const navigate = (event, page) => {
    event.preventDefault();
    closeAll();
    if (!page) return;
    const targetId = services.some((service) => service.page === page) ? 'top' : null;
    setCurrentPage(page, targetId);
  };

  const toggleMobileSection = (section) => {
    setMobileSection((openSection) => (openSection === section ? null : section));
  };

  const whatWeDoActive = ['vlsi', 'embedded', 'edgeai', 'technologies'].includes(currentPage) || products.some((product) => product.page === currentPage);
  const careersActive = currentPage === 'careers' || currentPage.startsWith('career-');
  const companyActive = currentPage === 'about' || careersActive;
  return (
    <header
      className="site-header"
      ref={headerRef}
      onMouseEnter={() => window.clearTimeout(closeTimerRef.current)}
      onMouseLeave={closeMenusWithDelay}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenusWithDelay();
      }}
    >
      {/* Persistent brand, desktop navigation, and account action */}

      <nav className="primary-nav" aria-label="Primary navigation">
        <div className="header-container primary-nav-inner">
          <a
            className="brand-link"
            href="/"
            aria-label="VConnectTech Systems home"
            onClick={(event) => navigate(event, 'home')}
          >
            <img src={logo} alt="VConnectTech Systems" className="brand-logo" />
          </a>

          <div className="desktop-navigation">
            <a
              className={`desktop-nav-link ${currentPage === 'home' ? 'is-active' : ''}`}
              href="/"
              aria-current={currentPage === 'home' ? 'page' : undefined}
              onClick={(event) => navigate(event, 'home')}
            >
              Home
            </a>

            <div className="desktop-nav-group company-nav-group" onMouseEnter={openCompanyWithDelay}>
              <button
                type="button"
                className={`desktop-nav-link nav-trigger ${companyActive ? 'is-active' : ''} ${companyOpen ? 'is-open' : ''}`}
                aria-expanded={companyOpen}
                aria-controls="company-menu"
                onClick={() => {
                  clearTimers();
                  setMegaOpen(false);
                  setCompanyOpen((open) => !open);
                }}
              >
                Company <ChevronDown className="nav-chevron" />
              </button>
            </div>

            <div className="desktop-nav-group" onMouseEnter={openMegaWithDelay}>
              <button
                type="button"
                className={`desktop-nav-link nav-trigger ${whatWeDoActive ? 'is-active' : ''} ${megaOpen ? 'is-open' : ''}`}
                aria-expanded={megaOpen}
                aria-controls="what-we-do-menu"
                onClick={() => {
                  clearTimers();
                  if (services.some((service) => service.page === currentPage)) {
                    setActiveCategory('services');
                  } else if (currentPage === 'technologies') {
                    setActiveCategory('technologies');
                  } else if (products.some((p) => p.page === currentPage)) {
                    setActiveCategory('products');
                  }
                  setCompanyOpen(false);
                  setMegaOpen((open) => !open);
                }}
              >
                What We Do <ChevronDown className="nav-chevron" />
              </button>
            </div>

            <a
              className={`desktop-nav-link hackathon-nav-link ${currentPage === 'hackathon' ? 'is-active' : ''}`}
              href="/hackathon"
              aria-current={currentPage === 'hackathon' ? 'page' : undefined}
              onClick={(event) => navigate(event, 'hackathon')}
            >
              <span>Marathon</span>
              <img className="nav-badge-new" src={newBadge} alt="" aria-hidden="true" width="32" height="28" />
            </a>
            <a
              className={`desktop-nav-link ${currentPage === 'contact' ? 'is-active' : ''}`}
              href="/contact"
              aria-current={currentPage === 'contact' ? 'page' : undefined}
              onClick={(event) => navigate(event, 'contact')}
            >
              Contact Us
            </a>
          </div>



          <button
            type="button"
            className={`mobile-menu-button ${mobileOpen ? 'is-open' : ''}`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mega-shell company-mega-shell ${companyOpen ? 'is-open' : ''}`} id="company-menu">
        {/* Company mega menu for About and Careers destinations */}

        <section className="mega-menu" aria-label="Company menu">
          <div className="header-container mega-menu-grid">
            <nav className="mega-index" aria-label="Company category">
              <button type="button" className={activeCompanyCategory === 'about' ? 'is-active' : ''} aria-current={currentPage === 'about' ? 'page' : undefined} onMouseEnter={() => setActiveCompanyCategory('about')} onFocus={() => setActiveCompanyCategory('about')} onClick={(event) => navigate(event, 'about')}>
                <span>About Us</span>
                <ArrowRight />
              </button>
              <button type="button" className={activeCompanyCategory === 'careers' ? 'is-active' : ''} aria-current={careersActive ? 'page' : undefined} onMouseEnter={() => setActiveCompanyCategory('careers')} onFocus={() => setActiveCompanyCategory('careers')} onClick={(event) => navigate(event, 'careers')}>
                <span>Careers</span>
                <ArrowRight />
              </button>
              <div className="blog-coming-soon-wrapper">
                <button type="button" className={`blog-coming-soon-btn${activeCompanyCategory === 'blog' ? ' is-active' : ''}`} onMouseEnter={() => setActiveCompanyCategory('blog')} onFocus={() => setActiveCompanyCategory('blog')} onClick={() => setActiveCompanyCategory('blog')}>
                  <span>Blog</span>
                  <ArrowRight />
                </button>
                <span className="blog-coming-soon-badge" aria-hidden="true">Coming Soon</span>
              </div>
            </nav>
            <aside className="mega-detail company-mega-detail" aria-label={`${activeCompanyCategory} section`}>
              <div className="mega-detail-copy">
                {activeCompanyCategory === 'careers' ? (
                  <>
                    <span className="mega-eyebrow">CAREERS AT VCONNECTTECH SYSTEMS</span>
                    <h2>Find your next opportunity.</h2>
                    <p>Build your career, work with great people, and make an impact on the engineering challenges that matter.</p>
                    <a href="/careers" onClick={(event) => navigate(event, 'careers')}>
                      Explore Careers <ArrowRight />
                    </a>
                  </>
                ) : activeCompanyCategory === 'blog' ? (
                  <div className="blog-detail-coming-soon-wrapper">
                    <div className="blog-detail-blurred">
                      <span className="mega-eyebrow">VCONNECTTECH INSIGHTS</span>
                      <h2>Ideas, insights, and engineering in motion.</h2>
                      <p>Explore practical perspectives on systems engineering, intelligent products, and the technologies shaping what comes next.</p>
                      <a href="#" onClick={(event) => event.preventDefault()}>
                        Explore the Blog <ArrowRight />
                      </a>
                    </div>
                    <div className="blog-detail-coming-soon-overlay" aria-hidden="true">
                      <span className="blog-detail-coming-soon-text">Coming Soon</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="mega-eyebrow">ABOUT VCONNECTTECH SYSTEMS</span>
                    <h2>Engineering ideas into real-world impact.</h2>
                    <p>
                      Discover our purpose, engineering expertise, leadership, and the people building reliable
                      technology solutions for complex challenges.
                    </p>
                    <a href="/about" onClick={(event) => navigate(event, 'about')}>
                      Explore About Us <ArrowRight />
                    </a>
                  </>
                )}
              </div>
            </aside>
          </div>
        </section>
      </div>

      <div className={`mega-shell ${megaOpen ? 'is-open' : ''}`} id="what-we-do-menu">
        {/* Engineering-services and technologies mega menu */}

        <section className="mega-menu" aria-label="What We Do menu">
          <div className="header-container mega-menu-grid">
            <nav className="mega-index" aria-label="What We Do categories">
              <button
                type="button"
                className={activeCategory === 'services' ? 'is-active' : ''}
                aria-pressed={activeCategory === 'services'}
                onMouseEnter={() => setActiveCategory('services')}
                onFocus={() => setActiveCategory('services')}
                onClick={() => setActiveCategory('services')}
              >
                <span>Services</span>
                <ArrowRight />
              </button>
              <button
                type="button"
                className={activeCategory === 'technologies' ? 'is-active' : ''}
                aria-pressed={activeCategory === 'technologies'}
                onMouseEnter={() => setActiveCategory('technologies')}
                onFocus={() => setActiveCategory('technologies')}
                onClick={(event) => {
                  navigate(event, 'technologies');
                }}
              >
                <span>Technologies</span>
                <ArrowRight />
              </button>
              <button
                type="button"
                className={activeCategory === 'products' ? 'is-active' : ''}
                aria-pressed={activeCategory === 'products'}
                onMouseEnter={() => setActiveCategory('products')}
                onFocus={() => setActiveCategory('products')}
                onClick={() => setActiveCategory('products')}
              >
                <span>Products</span>
                <ArrowRight />
              </button>
              <div className="blog-coming-soon-wrapper">
                <button
                  type="button"
                  className={`blog-coming-soon-btn${activeCategory === 'industries' ? ' is-active' : ''}`}
                  aria-pressed={activeCategory === 'industries'}
                  onMouseEnter={() => setActiveCategory('industries')}
                  onFocus={() => setActiveCategory('industries')}
                  onClick={() => setActiveCategory('industries')}
                >
                  <span>Industries</span>
                  <ArrowRight />
                </button>
                <span className="blog-coming-soon-badge" aria-hidden="true">Coming Soon</span>
              </div>
            </nav>

            {activeCategory === 'services' && (
              <div className="mega-services-overview" aria-live="polite">
                {services.map((service) => (
                  <article className="mega-service-summary" key={service.page}>
                    <span className="mega-eyebrow">{service.eyebrow}</span>
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                    <a href={service.href} onClick={(event) => navigate(event, service.page)}>
                      {service.cta} <ArrowRight />
                    </a>
                  </article>
                ))}
              </div>
            )}

            {activeCategory === 'technologies' && (
              <div className="mega-overview">
                <div className="mega-overview-heading">
                  <span className="mega-eyebrow">TECHNOLOGY DOMAINS</span>
                  <h2>Engineering across the complete product stack</h2>
                  <p>Explore the architectures, platforms, tools, and standards used across our engineering practice.</p>
                </div>
                <a className="mega-overview-link" href="/technologies" onClick={(event) => navigate(event, 'technologies')}>
                  Explore Technologies <ArrowRight />
                </a>
              </div>
            )}

            {activeCategory === 'products' && (
              <div className="mega-services-overview mega-products-overview" aria-live="polite">
                {products.map((product) => (
                  <article className="mega-service-summary" key={product.page}>
                    <span className="mega-eyebrow">{product.eyebrow}</span>
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <a href={product.href} onClick={(event) => navigate(event, product.page)}>
                      {product.cta} <ArrowRight />
                    </a>
                  </article>
                ))}
              </div>
            )}

            {activeCategory === 'industries' && (
              <aside className="mega-detail company-mega-detail" aria-label="Industries section">
                <div className="mega-detail-copy">
                  <div className="blog-detail-coming-soon-wrapper">
                    <div className="blog-detail-blurred">
                      <span className="mega-eyebrow">INDUSTRY SOLUTIONS</span>
                      <h2>Tailored engineering across key verticals.</h2>
                      <p>
                        From semiconductor and automotive to consumer electronics and industrial automation, delivering domain-specific hardware and software engineering.
                      </p>
                      <a href="#" onClick={(event) => event.preventDefault()}>
                        Explore Industries <ArrowRight />
                      </a>
                    </div>
                    <div className="blog-detail-coming-soon-overlay" aria-hidden="true">
                      <span className="blog-detail-coming-soon-text">Coming Soon</span>
                    </div>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </section>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`} id="mobile-navigation">
        {/* Collapsible navigation rendered below the desktop breakpoint */}

        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="/" aria-current={currentPage === 'home' ? 'page' : undefined} onClick={(event) => navigate(event, 'home')}>Home</a>

          <div className="mobile-accordion">
            <button
              type="button"
              aria-expanded={mobileSection === 'company'}
              aria-controls="mobile-company-menu"
              onClick={() => toggleMobileSection('company')}
            >
              Company <ChevronDown />
            </button>
            <div className={`mobile-accordion-panel ${mobileSection === 'company' ? 'is-open' : ''}`} id="mobile-company-menu">
              <a href="/about" aria-current={currentPage === 'about' ? 'page' : undefined} onClick={(event) => navigate(event, 'about')}>About Us</a>
              <a href="/careers" aria-current={careersActive ? 'page' : undefined} onClick={(event) => navigate(event, 'careers')}>Careers</a>
              <div className="blog-coming-soon-wrapper mobile-blog-wrapper">
                <a href="#" onClick={(event) => event.preventDefault()} className="blog-coming-soon-link">Blog</a>
                <span className="blog-coming-soon-badge" aria-hidden="true">Coming Soon</span>
              </div>
            </div>
          </div>

          <div className="mobile-accordion">
            <button
              type="button"
              aria-expanded={mobileSection === 'what-we-do'}
              aria-controls="mobile-what-we-do-menu"
              onClick={() => toggleMobileSection('what-we-do')}
            >
              What We Do <ChevronDown />
            </button>
            <div className={`mobile-accordion-panel mobile-what-panel ${mobileSection === 'what-we-do' ? 'is-open' : ''}`} id="mobile-what-we-do-menu">
              <details className="mobile-submenu" name="mobile-what-categories">
                <summary className={services.some((service) => service.page === currentPage) ? 'is-current' : undefined}>
                  Services <ChevronDown />
                </summary>
                <div className="mobile-submenu-links">
                  {services.map((service) => (
                    <a key={service.page} href={service.href} aria-current={currentPage === service.page ? 'page' : undefined} onClick={(event) => navigate(event, service.page)}>
                      {service.label}
                    </a>
                  ))}
                </div>
              </details>
              <a className="mobile-category-link" href="/technologies" aria-current={currentPage === 'technologies' ? 'page' : undefined} onClick={(event) => navigate(event, 'technologies')}>Technologies</a>
              <details className="mobile-submenu" name="mobile-what-categories">
                <summary className={products.some((product) => product.page === currentPage) ? 'is-current' : undefined}>
                  Products <ChevronDown />
                </summary>
                <div className="mobile-submenu-links">
                  {products.map((product) => (
                    <a key={product.page} href={product.href} aria-current={currentPage === product.page ? 'page' : undefined} onClick={(event) => navigate(event, product.page)}>
                      {product.label}
                    </a>
                  ))}
                </div>
              </details>
              <div className="mobile-category-unavailable" aria-disabled="true">
                <span>Industries</span>
                <span className="mobile-coming-soon">Coming soon</span>
              </div>
            </div>
          </div>

          <a href="/hackathon" className="mobile-marathon-link" aria-current={currentPage === 'hackathon' ? 'page' : undefined} onClick={(event) => navigate(event, 'hackathon')}>
            <span>Marathon</span>
            <img className="nav-badge-new" src={newBadge} alt="" aria-hidden="true" width="32" height="28" />
          </a>
          <a href="/contact" aria-current={currentPage === 'contact' ? 'page' : undefined} onClick={(event) => navigate(event, 'contact')}>Contact Us</a>

        </nav>
      </div>

    </header>
  );
}
