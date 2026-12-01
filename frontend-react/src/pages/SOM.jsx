/**
 * SOM (System on Module) Page — VCT SOM-iMX8M-PLUS
 *
 * Built from the official VCT SOM iMX8M-PLUS Datasheet.
 * Presents product overview, full technical specifications,
 * interfaces, software support, and FAQ.
 */

import { Fragment, useEffect, useRef, useState } from 'react';
import { Camera, Cable, Check, ChevronDown, Cpu, MemoryStick, Monitor, Network, Ruler, Zap } from 'lucide-react';
import somModuleImage from '../assets/image/sys0mod/somherosectransp.webp';
import somProductRotation from '../assets/image/sys0mod/vct_som_product_rotation_smoother.webp';
import industrialAutomation from '../assets/image/sys0mod/A_industrial_iot_automation.webp';
import machineVision from '../assets/image/sys0mod/B_machine_vision_inspection.webp';
import edgeInference from '../assets/image/sys0mod/C_edge_ai_inference.webp';
import hmiPanels from '../assets/image/sys0mod/D_hmi_display_panels.webp';
import communicationSystems from '../assets/image/sys0mod/E_5g_communication.webp';
import medicalDevices from '../assets/image/sys0mod/F_medical_healthcare.webp';
import ProductSpecificationPanels from '../components/ProductSpecificationPanels.jsx';
import '../assets/css/SOM.css';
import '../assets/css/ProductHero.css';

// ─────────────────────────────────────────────
// 1. HERO DATA
// ─────────────────────────────────────────────

const heroData = {
  eyebrow: 'System on Module',
  titleLine1: 'VCT SOM',
  titleLine2: 'iMX8M-PLUS',
  titleHighlight: 'Production-ready edge computing.',
  lede:
    'Bring intelligence to your next product with a compact 28 × 38 mm module powered by the NXP i.MX 8M Plus. Quad-core processing, 2.3 TOPS AI acceleration, and rich multimedia interfaces support industrial IoT, vision, and edge AI.',
  stats: [
    { value: '2.3', unit: 'TOPS', label: 'Neural Processing' },
    { value: '28×38', unit: 'mm', label: 'Form Factor' },
    { value: '8', unit: 'GB', label: 'Max LPDDR4' },
    { value: '1.8', unit: 'GHz', label: 'Cortex-A53' },
  ],
};

// ─────────────────────────────────────────────
// 2. MARQUEE ITEMS
// ─────────────────────────────────────────────

const marqueeItems = [
  'NXP i.MX 8M Plus',
  'Quad-Core Cortex-A53',
  'Cortex-M7 Co-Processor',
  'HiFi4 DSP',
  '2.3 TOPS NPU',
  'LPDDR4 · eMMC',
  'HDMI 2.0a',
  'MIPI-DSI · LVDS',
  'Dual MIPI-CSI',
  'PCIe Gen 3',
  'USB 3.0 OTG',
  'GigE with TSN',
  'Yocto · Debian',
  'Industrial Grade',
];

function Marquee() {
  const loop = [...marqueeItems, ...marqueeItems];
  return (
    <div className="som-marquee" aria-hidden="true">
      <div className="som-marquee-track">
        {loop.map((item, i) => (
          <Fragment key={`${item}-${i}`}>
            <span>{item}</span>
            <i>·</i>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 3. SPECIFICATIONS DATA
// ─────────────────────────────────────────────

const specGroups = [
  {
    id: 'processor',
    icon: '⬡',
    label: 'Processor & Computing',
    specs: [
      { name: 'SoC', value: 'NXP i.MX 8M Plus' },
      { name: 'CPU', value: '4× ARM Cortex-A53 @ up to 1.8 GHz' },
      { name: 'Real-Time MCU', value: 'ARM Cortex-M7 @ 800 MHz' },
      { name: 'DSP', value: 'Tensilica HiFi4 DSP' },
      { name: 'GPU', value: 'Vivante GC7000UL, OpenGL ES 3.1, Vulkan, OpenCL 1.2' },
      { name: 'NPU', value: 'Integrated Neural Processing Unit, up to 2.3 TOPS' },
    ],
  },
  {
    id: 'memory',
    icon: '▤',
    label: 'Memory & Storage',
    specs: [
      { name: 'DRAM', value: 'LPDDR4, up to 8 GB (32-bit width)' },
      { name: 'Flash Storage', value: 'eMMC, up to 64 GB' },
      { name: 'Storage Expansion', value: 'Up to 2× SD / SDIO, QSPI NOR Flash' },
    ],
  },
  {
    id: 'display',
    icon: '▣',
    label: 'Display & Graphics',
    specs: [
      { name: 'HDMI', value: 'v2.0a, up to 1080p @ 60 Hz' },
      { name: 'MIPI-DSI', value: '4 data lanes, up to 1080p @ 60 Hz' },
      { name: 'LVDS', value: '4 lanes, up to 1366 × 768 @ 60 Hz (WXGA)' },
      { name: 'Touch Support', value: 'Capacitive touch via eSPI / I2C' },
    ],
  },
  {
    id: 'camera',
    icon: '◉',
    label: 'Camera & Video',
    specs: [
      { name: 'ISP', value: 'Integrated Image Signal Processor (dual-camera capable)' },
      { name: 'MIPI-CSI', value: '2× MIPI-CSI inputs, 4 lanes each' },
      { name: 'Video Decode', value: '1080p @ 60 Hz, HEVC/H.265, AVC/H.264, VP9, VP8' },
      { name: 'Video Encode', value: '1080p @ 60 Hz, HEVC/H.265, AVC/H.264' },
      { name: 'Audio', value: 'I2S / SAI digital audio interface' },
    ],
  },
  {
    id: 'connectivity',
    icon: '◈',
    label: 'Connectivity & High-Speed I/O',
    specs: [
      { name: 'Ethernet', value: '1× Gigabit Ethernet with TSN (Time-Sensitive Networking)' },
      { name: 'USB', value: '2× USB 3.0 Dual-Role (OTG)' },
      { name: 'PCIe', value: '1× PCIe Gen 3.0 lane' },
    ],
  },
  {
    id: 'peripherals',
    icon: '◫',
    label: 'Peripherals & I/O',
    specs: [
      { name: 'UART', value: 'Up to 3× UART' },
      { name: 'I2C', value: 'Up to 5× I2C' },
      { name: 'SPI', value: 'Up to 2× SPI' },
      { name: 'PWM', value: 'Up to 4× PWM channels' },
      { name: 'GPIO', value: 'Up to 75× multi-function GPIOs' },
      { name: 'Debug', value: '1× JTAG' },
    ],
  },
  {
    id: 'power',
    icon: '⚡',
    label: 'Electrical & Power',
    specs: [
      { name: 'Supply Voltage', value: '3.45 V – 5.5 V (wide-range input)' },
      { name: 'I/O Voltage', value: '3.3 V digital I/O' },
      { name: 'PMIC', value: 'On-board PCA9450C Power Management IC' },
    ],
  },
  {
    id: 'mechanical',
    icon: '⬜',
    label: 'Mechanical & Connector',
    specs: [
      { name: 'Dimensions', value: '28 × 38 mm' },
      { name: 'Connectors', value: 'Dual 100-pin Board-to-Board (B2B), 0.4 mm pitch' },
    ],
  },
];

const specIcons = {
  processor: Cpu, memory: MemoryStick, display: Monitor, camera: Camera,
  connectivity: Network, peripherals: Cable, power: Zap, mechanical: Ruler,
};

function SpecificationPicker({ activeGroup, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);
  const ActiveIcon = specIcons[activeGroup.id];

  useEffect(() => {
    if (!isOpen) return;
    const dismiss = (event) => {
      if (!containerRef.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [isOpen]);

  const select = (group) => {
    onSelect(group.id);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const navigate = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const index = optionRefs.current.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? specGroups.length - 1
      : (index + (event.key === 'ArrowDown' ? 1 : -1) + specGroups.length) % specGroups.length;
    optionRefs.current[next]?.focus();
  };

  return (
    <div className="som-spec-mobile-control" ref={containerRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }} onKeyDown={navigate}>
      <button className="som-spec-picker-trigger" type="button" ref={triggerRef}
        aria-expanded={isOpen} aria-controls="som-spec-category-options"
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            event.stopPropagation();
            setIsOpen(true);
            requestAnimationFrame(() => optionRefs.current[specGroups.findIndex((group) => group.id === activeGroup.id)]?.focus());
          }
        }}>
        <span className="som-spec-picker-icon"><ActiveIcon size={22} aria-hidden="true" /></span>
        <span className="som-spec-picker-text">
          <span className="som-spec-picker-label">Explore specifications</span>
          <span className="som-spec-picker-value">{activeGroup.label}</span>
        </span>
        <ChevronDown className="som-spec-picker-chevron" size={20} aria-hidden="true" />
      </button>
      <div className="som-spec-picker-menu" id="som-spec-category-options" hidden={!isOpen}>
        <p className="som-spec-picker-menu-label">Select a category</p>
        {specGroups.map((group, index) => {
          const Icon = specIcons[group.id];
          return (
            <button key={group.id} type="button" className="som-spec-picker-option"
              ref={(node) => { optionRefs.current[index] = node; }}
              aria-pressed={group.id === activeGroup.id} aria-controls="som-spec-panel"
              onClick={() => select(group)}>
              <Icon size={19} aria-hidden="true" />
              <span>{group.label}</span>
              {group.id === activeGroup.id && <Check size={18} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 4. SOFTWARE SUPPORT
// ─────────────────────────────────────────────

const softwareItems = [
  {
    icon: '🐧',
    title: 'Yocto Linux',
    desc: 'Production-ready Yocto Project-based BSP with full peripheral support, device trees, and kernel configuration.',
  },
  {
    icon: '📦',
    title: 'Debian Linux',
    desc: 'Debian-based root filesystem for development convenience, with package manager support and developer toolchains.',
  },
  {
    icon: '🔧',
    title: 'Mainline Kernel',
    desc: 'Long-term mainline Linux kernel support ensuring ongoing security updates and driver ecosystem compatibility.',
  },
  {
    icon: '🤖',
    title: 'AI / ML Frameworks',
    desc: 'Compatible with TensorFlow Lite, ONNX Runtime, and NXP eIQ ML software suite leveraging the 2.3 TOPS NPU.',
  },
  {
    icon: '🎬',
    title: 'GStreamer Pipeline',
    desc: 'Full GStreamer multimedia pipeline support for hardware-accelerated video encode, decode, and ISP processing.',
  },
  {
    icon: '📡',
    title: 'Weston / Wayland',
    desc: 'Wayland compositor support for GPU-accelerated display output across HDMI, MIPI-DSI, and LVDS interfaces.',
  },
];

// ─────────────────────────────────────────────
// 5. APPLICATIONS / USE CASES
// ─────────────────────────────────────────────

const applications = [
  {
    letter: 'A',
    image: industrialAutomation,
    imageAlt: 'Industrial robots on an automated factory production line',
    title: 'Industrial IoT & Automation',
    desc: 'Edge gateway deployments requiring deterministic real-time control via the Cortex-M7, combined with Linux-based cloud connectivity and TSN Gigabit Ethernet for time-critical industrial networks.',
    tags: ['TSN Ethernet', 'Cortex-M7 RT', 'RTOS + Linux'],
  },
  {
    letter: 'B',
    image: machineVision,
    imageAlt: 'Machine vision inspection in a manufacturing environment',
    title: 'Machine Vision & Inspection',
    desc: 'Dual MIPI-CSI camera inputs with integrated ISP and hardware-accelerated H.265 encode enable high-resolution multi-camera vision pipelines for quality inspection and optical metrology.',
    tags: ['Dual MIPI-CSI', 'Integrated ISP', 'H.265 Encode'],
  },
  {
    letter: 'C',
    image: edgeInference,
    imageAlt: 'Edge AI inference application',
    title: 'Edge AI & Inference',
    desc: 'The 2.3 TOPS integrated NPU accelerates inference workloads at the edge with ultra-low latency, reducing dependency on cloud compute for real-time classification and detection models.',
    tags: ['2.3 TOPS NPU', 'TFLite / ONNX', 'eIQ ML Stack'],
  },
  {
    letter: 'D',
    image: hmiPanels,
    imageAlt: 'Human-machine interface and display panel application',
    title: 'HMI & Display Panels',
    desc: 'Simultaneous multi-display capability across HDMI 2.0a, MIPI-DSI, and LVDS with Vivante GPU for smooth GUI rendering using Wayland/Weston and Qt or Flutter-based UIs.',
    tags: ['HDMI 2.0a', 'MIPI-DSI · LVDS', 'Vivante GPU'],
  },
  {
    letter: 'E',
    image: communicationSystems,
    imageAlt: '5G communication infrastructure',
    title: '5G & Communication Systems',
    desc: 'PCIe Gen 3 expansion slot enables high-bandwidth 5G modem integration, while USB 3.0 OTG ports support peripheral connectivity for advanced communication and network gateway designs.',
    tags: ['PCIe Gen 3', 'USB 3.0 OTG', '5G Modem Ready'],
  },
  {
    letter: 'F',
    image: medicalDevices,
    imageAlt: 'Medical and healthcare technology application',
    title: 'Medical & Healthcare Devices',
    desc: 'Wide input voltage range, industrial-grade temperature options, and a small 28×38 mm footprint make the VCT SOM ideal for portable medical imaging, patient monitoring, and point-of-care diagnostics.',
    tags: ['28×38 mm', 'Industrial Temp', 'Wide VIN'],
  },
];

// ─────────────────────────────────────────────
// 6. FAQ DATA
// ─────────────────────────────────────────────

const faqItems = [
  {
    q: 'What is the VCT SOM-iMX8M-PLUS?',
    a: 'The VCT SOM-iMX8M-PLUS is a compact 28 × 38 mm System-on-Module built around the NXP i.MX 8M Plus SoC. It integrates the processor, LPDDR4 DRAM, eMMC flash, and power management onto a single module, connecting to a customer carrier board via dual 100-pin board-to-board connectors.',
  },
  {
    q: 'What operating systems are supported?',
    a: 'The module supports Linux-based operating systems including Yocto Project builds, Debian, and distributions based on the mainline Linux kernel. BSP packages include device trees, kernel drivers, and example configurations for all on-module peripherals.',
  },
  {
    q: 'Can the NPU be used with standard AI frameworks?',
    a: 'Yes. The integrated 2.3 TOPS NPU is supported by the NXP eIQ ML software suite, and is compatible with TensorFlow Lite, ONNX Runtime, and other frameworks. Quantized INT8 models execute efficiently on the NPU without requiring external accelerator hardware.',
  },
  {
    q: 'What are the temperature grade options?',
    a: 'Three temperature grades are available: Commercial (TC), Extended (TE), and Industrial (TI). The Industrial grade is designed for demanding environments typical of factory automation, transportation, and outdoor deployments.',
  },
  {
    q: 'Is wireless connectivity available on the module?',
    a: 'The VCT SOM-iMX8M-PLUS does not integrate wireless radios directly on the module. Wi-Fi, Bluetooth, or cellular modems can be added on a customer carrier board via the USB 3.0, PCIe Gen 3, or SD/SDIO interfaces exposed through the B2B connectors.',
  },
  {
    q: 'How do I get an evaluation kit or start a design?',
    a: 'Contact VConnecTech Systems through the website contact form or email the product team directly. Reference designs, carrier board schematics, and BSP evaluation images are available to qualified customers upon request.',
  },
];

// ─────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────

function HeroProduct() {
  const resetTilt = (event) => {
    const target = event.currentTarget;
    target.style.removeProperty('--som-tilt-x');
    target.style.removeProperty('--som-tilt-y');
  };

  const tiltToPointer = (event) => {
    if (event.pointerType === 'touch' && event.buttons === 0) return;
    const target = event.currentTarget;
    const bounds = target.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    target.style.setProperty('--som-tilt-x', `${-y * 7}deg`);
    target.style.setProperty('--som-tilt-y', `${x * 9}deg`);
  };

  return (
    <button
      type="button"
      className="som-hero-product product-hero-art"
      aria-label="Interactive SOM module. Use arrow keys to tilt."
      onPointerMove={tiltToPointer}
      onPointerDown={(event) => {
        if (event.pointerType !== 'mouse') event.currentTarget.setPointerCapture(event.pointerId);
        tiltToPointer(event);
      }}
      onPointerLeave={resetTilt}
      onPointerUp={resetTilt}
      onPointerCancel={resetTilt}
      onBlur={resetTilt}
      onKeyDown={(event) => {
        const angles = { ArrowLeft: [0, -9], ArrowRight: [0, 9], ArrowUp: [7, 0], ArrowDown: [-7, 0] };
        const angle = angles[event.key];
        if (!angle) return;
        event.preventDefault();
        event.currentTarget.style.setProperty('--som-tilt-x', `${angle[0]}deg`);
        event.currentTarget.style.setProperty('--som-tilt-y', `${angle[1]}deg`);
      }}
    >
      <img
        src={somModuleImage}
        alt="VCT SOM iMX8M-PLUS system on module"
        width="1920"
        height="1684"
        fetchPriority="high"
        decoding="async"
        draggable={false}
      />
    </button>
  );
}

function DatasheetRequest() {
  const dialogRef = useRef(null);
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
      setStatus({ type: 'error', message: error instanceof TypeError
        ? 'Unable to connect. Please check your connection and try again.' : error.message });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <button type="button" className="som-btn-primary" aria-haspopup="dialog" onClick={() => {
        setStatus(null);
        dialogRef.current?.showModal();
      }}>
        Request Datasheet
        <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10.5 4.5 15 9l-4.5 4.5" /></svg>
      </button>
      <dialog ref={dialogRef} className="som-datasheet-dialog" aria-labelledby="som-datasheet-title" aria-describedby="som-datasheet-description" onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
          dialogRef.current?.close();
        }
      }}>
        <button type="button" className="som-datasheet-close" aria-label="Close datasheet request" onClick={() => dialogRef.current?.close()}>×</button>
        {status?.type === 'success' ? (
          <div className="som-datasheet-success" role="status">
            <span className="som-datasheet-success-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="m7 12 3 3 7-7" /></svg>
            </span>
            <h2 id="som-datasheet-title">Request received</h2>
            <p id="som-datasheet-description">Thank you, <strong>{status.name}</strong>. Our team will review your requirements and get in touch soon.</p>
            <div className="som-datasheet-confirmation">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              <div>
                <span>Confirmation email</span>
                <strong>{status.email}</strong>
              </div>
            </div>
            <p className="som-datasheet-inbox-note">Look out for your confirmation in your inbox shortly.</p>
            <button type="button" className="som-btn-primary" onClick={() => dialogRef.current?.close()}>Done</button>
          </div>
        ) : (
          <>
          <h2 id="som-datasheet-title">Request your SOM datasheet</h2>
          <p id="som-datasheet-description">Tell us about your project. Our team will help with the technical details.</p>
          <form className="som-datasheet-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
            <label htmlFor="som-datasheet-name">Name
              <input id="som-datasheet-name" name="full_name" autoComplete="name" maxLength={150} required />
            </label>
            <label htmlFor="som-datasheet-organization">Organization name
              <input id="som-datasheet-organization" name="organization" autoComplete="organization" maxLength={150} required />
            </label>
            <label htmlFor="som-datasheet-email">Email
              <input id="som-datasheet-email" name="email" type="email" autoComplete="email" maxLength={254} required />
            </label>
            <label htmlFor="som-datasheet-message">Message
              <textarea id="som-datasheet-message" name="message" rows={4} maxLength={9800} required />
            </label>
            {status?.type === 'error' && <p className="som-datasheet-error" role="alert">{status.message}</p>}
            <button type="submit" className="som-btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Submitting…' : 'Submit'}</button>
          </form>
          </>
        )}
      </dialog>
    </>
  );
}

function FaqItem({ item, index, isOpen, onToggle, onOpen }) {
  return (
    <div
      className={`som-faq-item ${isOpen ? 'is-open' : ''}`}
      role="listitem"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onOpen(index);
      }}
    >
      <button
        type="button"
        className="som-faq-question"
        aria-expanded={isOpen}
        onClick={() => onToggle(index)}
        id={`som-faq-q-${index}`}
        aria-controls={`som-faq-a-${index}`}
      >
        <span>{item.q}</span>
        <span className="som-faq-icon" aria-hidden="true" />
      </button>
      <div
        className="som-faq-answer"
        aria-hidden={!isOpen}
        inert={!isOpen}
        id={`som-faq-a-${index}`}
        role="region"
        aria-labelledby={`som-faq-q-${index}`}
      >
        <div className="som-faq-answer-content">
          <p>{item.a}</p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ─────────────────────────────────────────────

export default function SOM() {
  const [activeSpecGroup, setActiveSpecGroup] = useState('processor');
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => setOpenFaq((prev) => (prev === index ? null : index));

  const activeGroup = specGroups.find((g) => g.id === activeSpecGroup) || specGroups[0];

  return (
    <main className="som-page" id="top" aria-label="VCT SOM iMX8M-PLUS Product Page">

      {/* HERO */}
      <section
        className="som-hero product-hero"
        aria-label="Product hero"
      >
        <div className="som-hero-container">
          <div className="som-hero-content">
            <span className="som-eyebrow product-hero-reveal">{heroData.eyebrow}</span>
            <h1 className="som-hero-title">
              <span className="som-title-line product-hero-title-line"><span>{heroData.titleLine1}</span></span>
              <span className="som-title-line som-title-accent product-hero-title-line"><span>{heroData.titleLine2}</span></span>
            </h1>
            <p className="som-title-highlight product-hero-reveal">{heroData.titleHighlight}</p>
            <p className="som-hero-lede product-hero-reveal">{heroData.lede}</p>
            <div className="som-hero-actions product-hero-reveal">
              <DatasheetRequest />
              <a href="#specifications" className="som-btn-secondary" aria-label="Jump to specifications">
                View Specifications
              </a>
            </div>
            <div className="som-hero-stats product-hero-reveal">
              {heroData.stats.map((s) => (
                <div className="som-hero-stat" key={s.label}>
                  <div className="som-stat-value">
                    {s.value}<span className="som-stat-unit">{s.unit}</span>
                  </div>
                  <div className="som-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <HeroProduct />
      </section>

      {/* MARQUEE */}
      <Marquee />

      {/* OVERVIEW */}
      <section className="som-overview" aria-label="Product overview">
        <div className="som-container">
          <div className="som-overview-grid">
            <div className="som-overview-text scroll-reveal-item">
              <span className="som-eyebrow">About the Product</span>
              <h2>Industrial-grade compute,<br />in a 28 × 38 mm footprint.</h2>
              <p>
                The VCT SOM-iMX8M-PLUS is engineered for demanding embedded applications that require
                high-performance heterogeneous compute, rich multimedia processing, and long-term platform
                stability. Its dual 100-pin board-to-board connector interface makes carrier board
                development straightforward, accelerating time-to-market for custom product designs.
              </p>
              <p>
                The on-module PMIC, wide-range 3.45 V – 5.5 V power input, and three temperature
                grade options ensure compatibility across consumer, extended, and full industrial
                deployment environments.
              </p>
            </div>
            <div className="som-overview-image-wrap scroll-reveal-item">
              <img
                className="som-overview-product-image"
                src={somProductRotation}
                alt="Rotating view of the VCT SOM iMX8M-PLUS module"
                width="700"
                height="512"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SPECIFICATIONS */}
      <section className="som-specs-section" id="specifications" aria-label="Technical specifications">
        <div className="som-container">
          <div className="som-section-header scroll-reveal-item">
            <span className="som-eyebrow">Technical Specifications</span>
            <h2>Small footprint.<br /><span className="som-specs-heading-accent">Serious performance.</span></h2>
            <p>Explore the processing power, memory, and interfaces behind the VCT SOM-iMX8M-PLUS. Every detail, ready for your next design.</p>
          </div>
          <div className="som-specs-layout">
            <SpecificationPicker activeGroup={activeGroup} onSelect={setActiveSpecGroup} />
            <ProductSpecificationPanels
              groups={specGroups}
              activeGroup={activeGroup}
              onSelect={setActiveSpecGroup}
              idPrefix="som"
            />
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="som-apps-section" aria-label="Target applications">
        <div className="som-container">
          <div className="som-section-header scroll-reveal-item">
            <span className="som-eyebrow">Target Applications</span>
            <h2>Built for Real-World Demands</h2>
            <p>Designed for industrial automation, edge AI inference, and demanding applications across industries.</p>
          </div>
          <div className="som-apps-grid">
            {applications.map((app) => (
              <article className="som-app-card scroll-reveal-item" key={app.letter} aria-label={app.title}>
                <div className="som-app-media">
                  <img src={app.image} alt={app.imageAlt} loading="lazy" decoding="async" width="763" height={app.letter === 'A' || app.letter === 'B' ? 338 : app.letter === 'C' || app.letter === 'D' ? 309 : 357} />
                </div>
                <div className="som-app-body">
                  <h3 className="som-app-title">{app.title}</h3>
                  <p className="som-app-desc">{app.desc}</p>
                  <div className="som-app-tags" aria-label="Related technologies">
                    {app.tags.map((tag) => (
                      <span className="som-tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOFTWARE SUPPORT */}
      <section className="som-software-section" aria-label="Software support">
        <div className="som-container">
          <div className="som-section-header scroll-reveal-item">
            <span className="som-eyebrow">Software Ecosystem</span>
            <h2>Production-Ready Software Stack</h2>
            <p>Comprehensive BSP and software support to accelerate your product development cycle.</p>
          </div>
          <div className="som-software-grid">
            {softwareItems.map((item) => (
              <div className="som-software-card scroll-reveal-item" key={item.title}>
                <div className="som-sw-icon" aria-hidden="true">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="som-faq-section" aria-label="Frequently asked questions">
        <div className="som-container">
          <div className="som-section-header scroll-reveal-item">
            <span className="som-eyebrow">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="som-faq-list" role="list">
            {faqItems.map((item, i) => (
              <FaqItem key={i} item={item} index={i} isOpen={openFaq === i} onToggle={toggleFaq} onOpen={setOpenFaq} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="som-cta-section" aria-label="Call to action">
        <div className="som-container">
          <div className="som-cta-card scroll-reveal-item">
            <div className="som-cta-content">
              <span className="som-eyebrow som-eyebrow-light">Get Started</span>
              <h2>Ready to evaluate the VCT SOM-iMX8M-PLUS?</h2>
              <p>
                Request an evaluation kit, request the full datasheet, or speak with our
                embedded systems engineers to discuss your carrier board requirements.
              </p>
              <div className="som-cta-actions">
                <a href="/contact" className="som-btn-primary" aria-label="Contact VConnecTech Systems">
                  Contact Us
                  <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10.5 4.5 15 9l-4.5 4.5" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
