/**
 * Power Module Page — Custom Digital Power Management Module
 *
 * Product overview, specifications, and integration details.
 * White + light-blue palette, strong navy typography, red PCB as visual centrepiece.
 *
 * Asset architecture
 * ------------------
 * Application illustrations use PM_ASSETS; product photography and animation
 * are imported separately to preserve the supplied hardware views.
 */

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart2,
  Camera,
  CircuitBoard,
  Cpu,
  Eye,
  Factory,
  Layers,
  Thermometer,
  TrendingUp,
  Zap,
  ZapOff,
  Shield,
  SlidersHorizontal,
  Radio,
  Check,
} from 'lucide-react';
import heroModuleImage from '../assets/image/PMODULE/PMherosectranp.png';
import moduleFrontImage from '../assets/image/PMODULE/power-module-front.png';
import moduleAnimation from '../assets/image/PMODULE/power-module-front-back.gif';
import applicationSoCImage from '../assets/image/PMODULE/application-soc.webp';
import applicationIndustrialImage from '../assets/image/PMODULE/application-industrial.webp';
import applicationEdgeAIImage from '../assets/image/PMODULE/application-edgeai.webp';
import applicationDigitalImage from '../assets/image/PMODULE/application-digital.webp';
import integrationBannerDesktop from '../assets/image/PMODULE/integration-banner-desktop.webp';
import integrationBannerMobile from '../assets/image/PMODULE/integration-banner-mobile.webp';
import ProductSpecificationPanels from '../components/ProductSpecificationPanels.jsx';
import '../assets/css/SOM.css';
import '../assets/css/PowerModule.css';
import '../assets/css/PowerModuleDesktop.css';

// ─────────────────────────────────────────────────────────────────
// Application imagery and product assets.
// ─────────────────────────────────────────────────────────────────

const PM_ASSETS = {
  heroModule: {
    src: heroModuleImage,
    alt: 'Custom Digital Power Management Module — hero render',
    aspectRatio: '16 / 9',
    fit: 'contain',
  },
  applicationSoC: {
    src: applicationSoCImage,
    alt: 'Embedded carrier board with a system-on-module processor on an electronics bench',
  },
  applicationIndustrial: {
    src: applicationIndustrialImage,
    alt: 'Industrial controller and neatly routed wiring inside a factory control cabinet',
  },
  applicationEdgeAI: {
    src: applicationEdgeAIImage,
    alt: 'Fanless edge computer connected to a machine vision camera on a workbench',
  },
  applicationDigital: {
    src: applicationDigitalImage,
    alt: 'High-speed development board with coaxial leads connected to test equipment',
  },
};

// ─────────────────────────────────────────────────────────────────
// Application images retain a reserved aspect ratio while loading.
// ─────────────────────────────────────────────────────────────────

function IconTile({ icon: Icon, compact = false }) {
  return (
    <span className={`pm-icon-tile${compact ? ' pm-icon-tile--compact' : ''}`} aria-hidden="true">
      <Icon size={compact ? 18 : 24} strokeWidth={1.7} />
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────
// DATASHEET REQUEST DIALOG  (reuses the same pattern as SOM)
// ─────────────────────────────────────────────────────────────────

function DatasheetDialog({ dialogRef, onClose }) {
  const submittingRef = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get('full_name').trim();
    const organization = fields.get('organization').trim();
    const message = fields.get('message').trim();

    if (!name || !organization || !message) {
      setStatus({ type: 'error', message: 'Please enter your name, organization name, and a message.' });
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch('/api/datasheet-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          full_name: name,
          company_name: organization,
          email: fields.get('email').trim(),
          message,
          product: 'Custom Digital Power Management Module',
        }),
      });
      const result = await response.json().catch(() => null);

      if (response.status !== 201) {
        const detail = response.status === 422
          ? Object.values(result?.errors || {}).flat().join(' ')
          : response.status === 429 ? 'Too many requests. Please wait a minute and try again.' : null;
        throw new Error(detail || result?.message || 'Unable to complete your request. Please try again.');
      }

      form.reset();
      setStatus({ type: 'success', name, email: fields.get('email').trim() });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof TypeError
          ? 'Unable to connect. Please check your connection and try again.'
          : error.message,
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const closeDialog = () => {
    setStatus(null);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="pm-dialog"
      aria-labelledby="pm-dialog-title"
      aria-describedby="pm-dialog-description"
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom
        ) closeDialog();
      }}
    >
      <button type="button" className="pm-dialog-close" aria-label="Close datasheet request" onClick={closeDialog}>×</button>

      {status?.type === 'success' ? (
        <div className="pm-dialog-success" role="status">
          <span className="pm-dialog-success-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="m7 12 3 3 7-7" /></svg>
          </span>
          <h2 id="pm-dialog-title">Request received</h2>
          <p id="pm-dialog-description">
            Thank you, <strong>{status.name}</strong>. Our engineering team will review your requirements
            and send the Power Module datasheet to you shortly.
          </p>
          <div className="pm-dialog-confirmation">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <div>
              <span>Confirmation email</span>
              <strong>{status.email}</strong>
            </div>
          </div>
          <p className="pm-dialog-inbox-note">Look out for your confirmation in your inbox shortly.</p>
          <button type="button" className="pm-btn-primary" onClick={closeDialog}>Done</button>
        </div>
      ) : (
        <>
          <h2 id="pm-dialog-title">Request the Power Module Datasheet</h2>
          <p id="pm-dialog-description">Tell us about your project and power requirements. Our team will get in touch.</p>
          <form className="pm-dialog-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
            <label htmlFor="pm-ds-name">Name
              <input id="pm-ds-name" name="full_name" autoComplete="name" maxLength={150} required />
            </label>
            <label htmlFor="pm-ds-org">Organization name
              <input id="pm-ds-org" name="organization" autoComplete="organization" maxLength={150} required />
            </label>
            <label htmlFor="pm-ds-email">Email
              <input id="pm-ds-email" name="email" type="email" autoComplete="email" maxLength={254} required />
            </label>
            <label htmlFor="pm-ds-message">Message
              <textarea id="pm-ds-message" name="message" rows={4} maxLength={9800} required />
            </label>
            {status?.type === 'error' && (
              <p className="pm-dialog-error" role="alert">{status.message}</p>
            )}
            <button type="submit" className="pm-btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting…' : 'Submit Request'}
            </button>
          </form>
        </>
      )}
    </dialog>
  );
}

// ─────────────────────────────────────────────────────────────────
// DATASHEET BUTTON (opens dialog)
// ─────────────────────────────────────────────────────────────────

function DatasheetButton({ label = 'Request Datasheet', className = 'pm-btn-primary' }) {
  const dialogRef = useRef(null);

  const openDialog = () => {
    dialogRef.current?.showModal();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={openDialog}>
        {label}
        <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10.5 4.5 15 9l-4.5 4.5" /></svg>
      </button>
      <DatasheetDialog dialogRef={dialogRef} onClose={closeDialog} />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────
// FAQ ITEM
// ─────────────────────────────────────────────────────────────────

function FaqItem({ item, index, isOpen, onToggle, onOpen, useSomStyles = false }) {
  const style = useSomStyles ? 'som' : 'pm';
  return (
    <div
      className={`${style}-faq-item ${isOpen ? 'is-open' : ''}`}
      role="listitem"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onOpen?.(index);
      }}
    >
      <button
        type="button"
        className={`${style}-faq-question`}
        aria-expanded={isOpen}
        id={`pm-faq-q-${index}`}
        aria-controls={`pm-faq-a-${index}`}
        onClick={() => onToggle(index)}
      >
        <span>{item.q}</span>
        <span className={`${style}-faq-icon`} aria-hidden="true" />
      </button>
      <div
        className={`${style}-faq-answer`}
        aria-hidden={!isOpen}
        inert={!isOpen}
        id={`pm-faq-a-${index}`}
        role="region"
        aria-labelledby={`pm-faq-q-${index}`}
      >
        <div className={`${style}-faq-answer-content`}>
          <p>{item.a}</p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// HERO PRODUCT — static product image
// ─────────────────────────────────────────────────────────────────

function HeroProduct() {
  return (
    <div className="pm-hero-product-wrap pm-reveal">
      <div className="pm-hero-product-image-layer">
        <img
          src={PM_ASSETS.heroModule.src}
          alt={PM_ASSETS.heroModule.alt}
          className="pm-hero-img"
          width="1448"
          height="1086"
          fetchPriority="high"
          decoding="async"
          draggable={false}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// PAGE DATA
// ─────────────────────────────────────────────────────────────────

const INPUT_VOLTAGE_RANGE = '4.5 V – 15 V';
const OUTPUT_VOLTAGE_RANGE = '0.6 V – 2.8 V';

const metrics = [
  { value: '12 A', label: 'Maximum Dual-Phase Output' },
  { value: '6 A', label: 'Maximum Single-Phase Output' },
  { value: '3 or 4', label: 'Configurable Outputs' },
  { value: OUTPUT_VOLTAGE_RANGE, label: 'Output Supply Voltage' },
];

const capabilities = [
  'Load-side voltage regulation',
  'Differential remote sensing',
  'Intelligent power telemetry',
  'I²C / I3C digital communication',
  'Advanced OVP, UVP, OCP, and OTP',
  'Configurable multi-rail operation',
  'Fast transient response',
  'Fault monitoring and diagnostics',
];

const featureCards = [
  {
    icon: Layers,
    title: 'Multi-Rail Power Management',
    desc: 'Configure three or four outputs to suit your system.',
  },
  {
    icon: Zap,
    title: 'High-Current Power Delivery',
    desc: 'Three-output mode supports up to 12 A on the dual-phase output.',
  },
  {
    icon: Activity,
    title: 'Intelligent Power Telemetry',
    desc: 'Enables digital visibility into voltage, current, power consumption, and temperature.',
  },
  {
    icon: Shield,
    title: 'Advanced Protection',
    desc: 'Integrated overvoltage, undervoltage, overcurrent, and overtemperature protection.',
  },
];

const monitoringCards = [
  { icon: TrendingUp, title: 'Input voltage' },
  { icon: BarChart2, title: 'Output voltage' },
  { icon: Activity, title: 'Output current' },
  { icon: Zap, title: 'Power consumption' },
  { icon: Thermometer, title: 'Temperature' },
  { icon: AlertTriangle, title: 'Fault status' },
];

const protectionCards = [
  {
    icon: TrendingUp,
    title: 'Overvoltage Protection (OVP)',
    desc: 'Continuously monitors output rails and triggers a fault response if voltage exceeds the configured threshold.',
  },
  {
    icon: ZapOff,
    title: 'Undervoltage Protection (UVP)',
    desc: 'Detects output rail collapse and initiates protective shutdown to prevent downstream damage.',
  },
  {
    icon: Zap,
    title: 'Overcurrent Protection (OCP)',
    desc: 'Limits excessive current draw on each output rail through configurable overcurrent thresholds.',
  },
  {
    icon: Activity,
    title: 'Cycle-by-Cycle Current Limiting',
    desc: 'Provides fast, cycle-level current clamping to protect against transient overload events.',
  },
  {
    icon: Thermometer,
    title: 'Overtemperature Protection (OTP)',
    desc: 'Monitors junction temperature and automatically shuts down to prevent thermal damage.',
  },
  {
    icon: Eye,
    title: 'Fault Diagnostics and Logging',
    desc: 'Fault events are recorded and accessible via the digital interface for system-level diagnostics.',
  },
];

const outputModes = [
  {
    name: '3-output mode',
    outputs: [
      { label: 'SWA (dual-phase output)', rating: 'Up to 12 A at 1.1 V' },
      { label: 'SWC', rating: 'Up to 6 A at 1.1 V' },
      { label: 'SWD', rating: 'Up to 5 A at 1.8 V' },
    ],
  },
  {
    name: '4-output mode',
    outputs: [
      { label: 'SWA', rating: 'Up to 6 A' },
      { label: 'SWB', rating: 'Up to 6 A' },
      { label: 'SWC', rating: 'Up to 6 A' },
      { label: 'SWD', rating: 'Up to 5 A' },
    ],
  },
];

function OutputRatings({ outputs }) {
  return (
    <ul className="pm-output-ratings">
      {outputs.map(({ label, rating }) => (
        <li key={label}>
          <span><strong>{label}</strong></span>
          <span>{rating}</span>
        </li>
      ))}
    </ul>
  );
}

const specGroups = [
  {
    label: 'Electrical',
    icon: Zap,
    specs: [
      { name: 'Power Controller', value: 'TI TPS53830A' },
      { name: 'Input Voltage', value: INPUT_VOLTAGE_RANGE },
      { name: 'Output Supply Voltage', value: OUTPUT_VOLTAGE_RANGE },
      { name: 'Output Configuration', value: 'Three or four customizable outputs. The voltages listed below apply to the configuration shown.' },
      ...outputModes.map(({ name, outputs }) => ({
        name,
        value: <OutputRatings outputs={outputs} />,
      })),
    ],
  },
  {
    label: 'Control',
    icon: SlidersHorizontal,
    specs: [
      { name: 'Switching Frequency', value: '500 kHz – 1.375 MHz' },
      { name: 'Control Architecture', value: 'D-CAP+' },
      { name: 'Remote Voltage Sensing', value: 'Differential sensing' },
      { name: 'Digital Interface', value: 'I²C / I3C' },
    ],
  },
  {
    label: 'Operating',
    icon: Thermometer,
    specs: [
      { name: 'Operating Temperature', value: '-40°C to +105°C' },
      { name: 'Controller Package', value: '35-pin thermally enhanced QFN' },
    ],
  },
];

const applications = [
  {
    key: 'soc',
    icon: Cpu,
    asset: PM_ASSETS.applicationSoC,
    title: 'SoC Platforms',
    desc: 'Multi-rail power delivery for heterogeneous computing platforms.',
  },
  {
    key: 'industrial',
    icon: Factory,
    asset: PM_ASSETS.applicationIndustrial,
    title: 'Industrial Embedded Systems',
    desc: 'Reliable power management for industrial embedded applications.',
  },
  {
    key: 'edgeai',
    icon: Camera,
    asset: PM_ASSETS.applicationEdgeAI,
    title: 'Edge AI and Computing',
    desc: 'High-current power solutions for compact edge computing systems.',
  },
  {
    key: 'digital',
    icon: CircuitBoard,
    asset: PM_ASSETS.applicationDigital,
    title: 'High-Speed Digital Systems',
    desc: 'Configurable power delivery for performance-oriented digital hardware.',
  },
];

const faqItems = [
  {
    q: 'What is the Custom Digital Power Management Module?',
    a: 'The Custom Digital Power Management Module is a compact power solution built around the TI TPS53830A digital power controller. It delivers load-side regulated, high-current power across multiple configurable output rails, with integrated telemetry and comprehensive system protection.',
  },
  {
    q: 'How many power outputs does the module support?',
    a: 'The module can be configured for three or four outputs. See the Electrical specifications for the current ratings in each mode.',
  },
  {
    q: 'What are the input and output voltage ranges?',
    a: `The input voltage range is ${INPUT_VOLTAGE_RANGE}. The output supply voltage range is ${OUTPUT_VOLTAGE_RANGE}.`,
  },
  {
    q: 'What integration and customization support is available?',
    a: 'VConnecTech Systems supports power module integration, hardware design, testing and validation, and adaptation to customer requirements. Customization can include digital interfaces such as I²C. Application suitability depends on the customer’s requirements and qualification process.',
  },
  {
    q: 'How can I request a datasheet or discuss integration requirements?',
    a: 'Use the "Request Datasheet" button on this page to submit a request through our team. For integration discussions, use the "Contact Sales" or "Contact Us" links to connect with our engineering team directly.',
  },
];

// ─────────────────────────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ─────────────────────────────────────────────────────────────────

const POWER_MODULE_DESKTOP = '(min-width: 1025px)';

function subscribeToDesktopLayout(onChange) {
  const media = window.matchMedia(POWER_MODULE_DESKTOP);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function isDesktopLayout() {
  return window.matchMedia(POWER_MODULE_DESKTOP).matches;
}

const desktopSpecGroups = specGroups.map((group, index) => ({
  ...group,
  id: group.label.toLowerCase(),
  icon: ['⚡', '◫', '⬜'][index],
}));

const desktopFeatures = [
  ...featureCards,
  {
    id: 'sensing',
    title: 'Differential Remote Sensing',
    desc: 'Measures voltage at the load to compensate for voltage drops along the PCB traces.',
  },
  {
    title: 'Digital Configuration',
    desc: 'Set output voltage, switching frequency, protection thresholds, and operating modes through I²C or I3C.',
  },
];

const desktopCardGroups = [
  {
    id: 'capabilities',
    title: 'Intelligent Power Management',
    cards: desktopFeatures,
    symbols: ['🔋', '⚡', '📈', '🛡️', '🔍', '🔧'],
  },
  {
    id: 'monitoring',
    title: 'Digital Telemetry',
    cards: monitoringCards,
    symbols: ['🔌', '📊', '〰️', '⚡', '🌡️', '⚠️'],
  },
  {
    id: 'protection',
    title: 'Integrated Protection',
    cards: protectionCards,
    symbols: ['⬆️', '⬇️', '⚡', '〰️', '🌡️', '📋'],
  },
];

const desktopApplicationTags = [
  ['Multi-rail power', 'Remote sensing'],
  ['Fault diagnostics', 'System protection'],
  ['Compact platforms', 'Digital telemetry'],
  ['Configurable rails', 'I²C / I3C'],
];

function PowerModuleIntro() {
  return (
    <>
      {/* ── SECTION 2: HERO ─────────────────────────────────────── */}
      <section className="pm-hero" aria-label="Product hero">
        <div className="pm-hero-inner">
          {/* Left column — text */}
          <div className="pm-hero-content pm-reveal">
            <span className="pm-eyebrow">High-performance power module</span>
            <h1 className="pm-hero-title">
              <span className="pm-hero-title-line">More Power.</span>
              <span className="pm-hero-title-line pm-hero-title-line--accent">Smarter Control.</span>
            </h1>
            <p className="pm-hero-lede">
              Custom digital power management for demanding SoC platforms. Load-side regulation,
              intelligent telemetry, and advanced protection in a compact design.
            </p>
            <div className="pm-hero-actions">
              <DatasheetButton label="Request Datasheet" className="pm-btn-primary" />
              <a href="/contact" className="pm-btn-secondary">Contact Sales</a>
            </div>
          </div>

          {/* Right column — product image */}
          <HeroProduct />
        </div>
      </section>

      {/* ── SECTION 3: KEY PERFORMANCE METRICS ──────────────────── */}
      <section className="pm-metrics" aria-label="Key performance metrics">
        <div className="pm-container">
          <div className="pm-metrics-grid">
            {metrics.map(({ label, value }) => (
              <div key={label} className="pm-metric-cell pm-reveal">
                <div className="pm-metric-value">{value}</div>
                <div className="pm-metric-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: ENGINEERED FOR PERFORMANCE AND RELIABILITY ── */}
      <section className="pm-performance" aria-labelledby="pm-overview-heading">
        <div className="pm-container">
          <div className="pm-performance-grid">
            <figure className="pm-performance-image-wrap pm-reveal">
              <picture>
                <source media="(prefers-reduced-motion: reduce)" srcSet={moduleFrontImage} />
                <img
                  className="pm-asset-img"
                  src={moduleAnimation}
                  alt="Power module front and back views showing the red PCB and gold edge contacts"
                  width="1000"
                  height="334"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption>Front and back views</figcaption>
            </figure>

            {/* Right — text and capability list */}
            <div className="pm-performance-content pm-reveal">
              <h2 id="pm-overview-heading" className="pm-section-heading">Engineered for Performance and Reliability</h2>
              <p className="pm-performance-desc">
                Designed for modern SoC platforms with high-current power delivery, remote sensing,
                real-time monitoring, and comprehensive protection.
              </p>
              <ul className="pm-capabilities-list" aria-label="Product capabilities">
                {capabilities.map((cap) => (
                  <li key={cap}>
                    <span className="pm-cap-check" aria-hidden="true">
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PowerModuleDesktop() {
  const [activeSpec, setActiveSpec] = useState(desktopSpecGroups[0].id);
  const [openFaq, setOpenFaq] = useState(0);
  const group = desktopSpecGroups.find(({ id }) => id === activeSpec) ?? desktopSpecGroups[0];

  return (
    <>
      <section className="som-specs-section" id="specifications" aria-labelledby="pm-specifications-heading">
        <div className="som-container">
          <div className="som-section-header pm-reveal">
            <span className="som-eyebrow">Technical Specifications</span>
            <h2 id="pm-specifications-heading">Flexible power delivery.<br /><span className="som-specs-heading-accent">Precise control.</span></h2>
            <p>Explore the electrical characteristics, control interfaces, and operating limits of the Power Module.</p>
          </div>
          <div className="som-specs-layout">
            <ProductSpecificationPanels
              groups={desktopSpecGroups}
              activeGroup={group}
              onSelect={setActiveSpec}
              idPrefix="pm"
              revealClass="pm-reveal"
            >
              {group.id === 'operating' && (
                <p className="pm-desktop-spec-note">The package size refers to the controller IC. Request the datasheet for module dimensions and footprint.</p>
              )}
            </ProductSpecificationPanels>
          </div>
        </div>
      </section>

      <section className="som-apps-section" id="applications" aria-labelledby="pm-applications-heading">
        <div className="som-container">
          <div className="som-section-header pm-reveal">
            <span className="som-eyebrow">Target Applications</span>
            <h2 id="pm-applications-heading">Built for Embedded Systems</h2>
            <p>Power delivery for SoC platforms, industrial controllers, and edge computing.</p>
          </div>
          <div className="som-apps-grid">
            {applications.map(({ key, asset, title, desc }, index) => (
              <article className="som-app-card pm-reveal" key={key}>
                <div className="som-app-media">
                  <img src={asset.src} alt={asset.alt} loading="lazy" decoding="async" />
                </div>
                <div className="som-app-body">
                  <h3 className="som-app-title">{title}</h3>
                  <p className="som-app-desc">{desc}</p>
                  <div className="som-app-tags" aria-label="Related capabilities">
                    {desktopApplicationTags[index].map((tag) => <span className="som-tag" key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="pm-application-note pm-reveal">Application images are illustrative. Suitability depends on system requirements and qualification.</p>
        </div>
      </section>

      {desktopCardGroups.map(({ id, title, cards, symbols }) => (
        <section className="som-software-section" id={id} aria-labelledby={`pm-${id}-heading`} key={id}>
          <div className="som-container">
            <div className="som-section-header pm-reveal">
              <h2 id={`pm-${id}-heading`}>{title}</h2>
            </div>
            <div className="som-software-grid" id={id === 'capabilities' ? 'configuration' : undefined}>
              {cards.map((card, index) => (
                <article className="som-software-card pm-reveal" id={card.id} key={card.title}>
                  <span className="som-sw-icon" aria-hidden="true">{symbols[index]}</span>
                  <h3>{card.title}</h3>
                  {card.desc && <p>{card.desc}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="som-faq-section" id="questions" aria-labelledby="pm-faq-heading">
        <div className="som-container">
          <div className="som-section-header pm-reveal">
            <span className="som-eyebrow">FAQ</span>
            <h2 id="pm-faq-heading">Frequently Asked Questions</h2>
          </div>
          <div className="som-faq-list pm-reveal" role="list">
            {faqItems.map((item, index) => (
              <FaqItem
                key={item.q}
                item={item}
                index={index}
                isOpen={openFaq === index}
                onToggle={(question) => setOpenFaq((current) => current === question ? null : question)}
                onOpen={setOpenFaq}
                useSomStyles
              />
            ))}
          </div>
        </div>
      </section>

      <section className="som-cta-section" aria-labelledby="pm-cta-heading">
        <div className="som-container">
          <div className="som-cta-card pm-desktop-cta pm-reveal">
            <div className="som-cta-content">
              <span className="som-eyebrow som-eyebrow-light">Get Started</span>
              <h2 id="pm-cta-heading">Plan Your Power Module Integration</h2>
              <p>Get the module datasheet or discuss design, validation, and customization with our engineering team.</p>
              <div className="som-cta-actions">
                <a href="/contact" className="som-btn-primary">Contact Us</a>
              </div>
            </div>
            <div className="pm-cta-image">
              <img src={integrationBannerDesktop} alt="" loading="lazy" decoding="async" width="1440" height="960" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function PowerModule() {
  const isDesktop = useSyncExternalStore(subscribeToDesktopLayout, isDesktopLayout);
  const [openFaq, setOpenFaq] = useState(null);
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const headerHeight = Number.parseFloat(getComputedStyle(page).getPropertyValue('--header-nav-height')) || 84;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting, boundingClientRect, rootBounds }) => {
        target.classList.toggle('pm-reveal-exited-above', !isIntersecting && boundingClientRect.bottom <= (rootBounds?.top ?? 0));
        target.classList.toggle('pm-reveal-visible', isIntersecting);
      });
    }, { rootMargin: `-${headerHeight + 36}px 0px -48px` });

    page.classList.add('pm-motion-ready');
    page.querySelectorAll('.pm-reveal').forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      page.classList.remove('pm-motion-ready');
    };
  }, [isDesktop]);

  const toggleFaq = (index) => setOpenFaq((prev) => (prev === index ? null : index));

  return (
    <main ref={pageRef} className={isDesktop ? 'pm-page som-page pm-desktop' : 'pm-page'} id="top" aria-label="Custom Digital Power Management Module Product Page">
      <PowerModuleIntro />
      {isDesktop ? <PowerModuleDesktop /> : (
        <>

          <section id="capabilities" className="pm-features-section" aria-labelledby="pm-features-heading">
            <div className="pm-container">
              <div className="pm-section-header pm-reveal">
                <h2 id="pm-features-heading" className="pm-section-heading">Intelligent Power Management</h2>
              </div>
              <div id="configuration" className="pm-features-grid">
                {featureCards.map(({ icon, title, desc }) => (
                  <article className="pm-feature-card pm-reveal" key={title}>
                    <IconTile icon={icon} />
                    <h3 className="pm-feature-title">{title}</h3>
                    <p className="pm-feature-desc">{desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="sensing" className="pm-sensing-section" aria-labelledby="pm-sensing-heading">
            <div className="pm-container pm-sensing-grid">
              <div className="pm-sensing-content pm-reveal">
                <span className="pm-eyebrow">Precision Regulation</span>
                <h2 id="pm-sensing-heading" className="pm-section-heading">Accurate Voltage at the Load</h2>
                <p className="pm-sensing-desc">
                  Differential remote sensing measures voltage at the load to compensate for voltage drops along the PCB traces.
                </p>
              </div>
              <figure className="pm-sensing-diagram pm-reveal" aria-label="The power controller supplies the load and measures voltage at the load through differential feedback.">
                <div className="pm-sensing-diagram-inner" aria-hidden="true">
                  <div className="pm-sd-block pm-sd-controller"><IconTile icon={Zap} compact /><span>Power module</span></div>
                  <div className="pm-sd-line"><span className="pm-sd-path-label">Power path</span><div className="pm-sd-line-track" /></div>
                  <div className="pm-sd-block pm-sd-load"><IconTile icon={Cpu} compact /><span>System load</span></div>
                </div>
                <figcaption className="pm-sd-caption"><span>VSNS+ / VSNS−</span> Differential feedback</figcaption>
              </figure>
            </div>
          </section>

          <section id="monitoring" className="pm-monitoring-section" aria-labelledby="pm-monitoring-heading">
            <div className="pm-container">
              <div className="pm-section-header pm-reveal">
                <h2 id="pm-monitoring-heading" className="pm-section-heading">Digital Telemetry</h2>
                <p className="pm-section-subhead">Monitor operating conditions and diagnose faults through the I²C / I3C interface.</p>
              </div>
              <div className="pm-monitoring-grid">
                {monitoringCards.map(({ icon, title }) => (
                  <div className="pm-monitoring-card pm-reveal" key={title}>
                    <IconTile icon={icon} compact />
                    <span className="pm-monitoring-title">{title}</span>
                  </div>
                ))}
              </div>
              <div className="pm-monitoring-callout pm-reveal">
                <IconTile icon={Radio} compact />
                <div className="pm-callout-body">
                  <strong>Digital configuration</strong>
                  <span>Set output voltage, switching frequency, protection thresholds, and operating modes through I²C or I3C.</span>
                </div>
              </div>
            </div>
          </section>

          <section id="protection" className="pm-protection-section" aria-labelledby="pm-protection-heading">
            <div className="pm-container">
              <div className="pm-section-header pm-reveal">
                <h2 id="pm-protection-heading" className="pm-section-heading">Integrated Protection</h2>
              </div>
              <div className="pm-protection-grid">
                {protectionCards.map(({ icon, title, desc }) => (
                  <article className="pm-protection-card pm-reveal" key={title}>
                    <IconTile icon={icon} />
                    <h3 className="pm-protection-title">{title}</h3>
                    <p className="pm-protection-desc">{desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="specifications" className="pm-specs-section" aria-labelledby="pm-specifications-heading">
            <div className="pm-container">
              <div className="pm-section-header pm-reveal">
                <h2 id="pm-specifications-heading" className="pm-section-heading">Technical Specifications</h2>
              </div>
              <div className="pm-specs-table-wrap">
                {specGroups.map(({ icon, label, specs }) => (
                  <div className="pm-spec-group pm-reveal" key={label}>
                    <h3 className="pm-spec-group-label"><IconTile icon={icon} compact />{label}</h3>
                    <table className="pm-spec-table" aria-label={`${label} specifications`}>
                      <tbody>
                        {specs.map(({ name, value }, index) => (
                          <tr className={index % 2 === 0 ? 'pm-spec-row--alt' : undefined} key={name}>
                            <th className="pm-spec-name" scope="row">{name}</th>
                            <td className="pm-spec-value">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
                <p className="pm-specs-footnote pm-reveal">The package size refers to the controller IC. Request the datasheet for module dimensions and footprint.</p>
              </div>
            </div>
          </section>

          <section id="applications" className="pm-applications-section" aria-labelledby="pm-applications-heading">
            <div className="pm-container">
              <div className="pm-section-header pm-reveal">
                <h2 id="pm-applications-heading" className="pm-section-heading">Applications</h2>
              </div>
              <div className="pm-applications-grid">
                {applications.map(({ key, asset, icon, title, desc }) => (
                  <article className="pm-application-card pm-reveal" key={key}>
                    <div className="pm-application-image">
                      <img className="pm-asset-img" src={asset.src} alt={asset.alt} loading="lazy" decoding="async" />
                    </div>
                    <div className="pm-application-body">
                      <h3 className="pm-application-title"><IconTile icon={icon} compact /><span>{title}</span></h3>
                      <p className="pm-application-desc">{desc}</p>
                    </div>
                  </article>
                ))}
              </div>
              <p className="pm-application-note pm-reveal">Application images are illustrative. Suitability depends on system requirements and qualification.</p>
            </div>
          </section>

          <section id="questions" className="pm-faq-section" aria-labelledby="pm-faq-heading">
            <div className="pm-container pm-faq-inner">
              <div className="pm-section-header pm-reveal">
                <h2 id="pm-faq-heading" className="pm-section-heading">Frequently Asked Questions</h2>
              </div>
              <div className="pm-faq-list pm-reveal" role="list">
                {faqItems.map((item, index) => (
                  <FaqItem key={item.q} item={item} index={index} isOpen={openFaq === index} onToggle={toggleFaq} />
                ))}
              </div>
            </div>
          </section>

          <section className="pm-cta-section" aria-labelledby="pm-cta-heading">
            <div className="pm-container">
              <div className="pm-cta-card pm-reveal">
                <picture className="pm-cta-image">
                  <source media="(min-width: 768px)" srcSet={integrationBannerDesktop} />
                  <img src={integrationBannerMobile} alt="" loading="lazy" decoding="async" width="960" height="640" />
                </picture>
                <div className="pm-cta-content">
                  <h2 id="pm-cta-heading" className="pm-cta-heading">Plan Your Integration</h2>
                  <p className="pm-cta-desc">Get the module datasheet or discuss design, validation, and customization with our engineering team.</p>
                  <div className="pm-cta-actions">
                    <DatasheetButton />
                    <a href="/contact" className="pm-btn-secondary">Contact Us</a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
