/**
 * Hackathon Page
 *
 * Describes the Engineering Marathon, eligible participants, focus domains,
 * cross-functional journey, resources, outcomes, and registration.
 */

import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Box,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ClipboardPenLine,
  FileText,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Megaphone,
  Monitor,
  Mountain,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  UserRound,
  UsersRound,
} from 'lucide-react'
import EngineeringTeam from '../components/EngineeringTeam/EngineeringTeam.jsx'

// Assets

import imgMentors from '../assets/image/Hackathon/mentors-makerspace.webp'
import heroBgDesktop from '../assets/image/Hackathon/hero-bg-desktop.png'
import heroBgMobile from '../assets/image/Hackathon/hero-bg-mobile.png'
import ieeeLogo from '../assets/image/Hackathon/IEEE.webp'
import casLogo from '../assets/image/Hackathon/CAS_logo_nobckgrn.png'
import siliconSetuLogo from '../assets/image/Hackathon/Silicon Setu.png'
import indiaCouncilLogo from '../assets/image/Hackathon/ieee-india-council-logo.png'
import sdgClubLogo from '../assets/image/Hackathon/ieee-ic-sdg-club.svg'
import buildMainProductImage from '../assets/image/Hackathon/build-main-product-showcase.webp'
import buildIdeaImage from '../assets/image/Hackathon/build-stage-idea.webp'
import buildArchitectureImage from '../assets/image/Hackathon/build-stage-architecture.webp'
import buildDesignImage from '../assets/image/Hackathon/build-stage-design.webp'
import buildPrototypeImage from '../assets/image/Hackathon/build-stage-prototype.webp'
import buildImpactImage from '../assets/image/Hackathon/build-stage-impact.webp'
import imgTeam from '../assets/image/Hackathon/engineering-team.webp'
import imgProductEng from '../assets/image/Hackathon/domain-product-engineering.webp'
import focusDomainsShowcase from '../assets/image/Hackathon/ChatGPT Image Sep 2, 2026, 11_57_03 AM.webp'
import mountainImage from '../assets/image/Hackathon/journey-mountain.webp'
import whyPrototypeImage from '../assets/image/Hackathon/Why_join_car.webp'
import whyNetworkingImage from '../assets/image/Hackathon/why_join_communication.webp'
import whyGroupImage from '../assets/image/Hackathon/why_join_group.webp'
import whyPrizeImage from '../assets/image/Hackathon/why_join_money.webp'
import whySketchImage from '../assets/image/Hackathon/why_join_sketch.webp'
import imgGoldTrophyPodium from '../assets/image/Hackathon/gold_trophy_podium.webp'
import imgSilverTrophyPodium from '../assets/image/Hackathon/silver_trophy_podium.webp'
import imgBronzeTrophyPodium from '../assets/image/Hackathon/bronze_trophy_podium.webp'
import '../assets/css/Hackathon.css'


// ==========================================
// SHARED UTILITIES & HOOKS
// ==========================================

function useScrollReveal(threshold = 0.12, selector = '.reveal', activeClass = 'in') {
  const ref = useRef(null)

  // Toggle reveal classes as matching descendants enter and leave the viewport,
  // with an immediate fallback for browsers without IntersectionObserver.

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    if (!('IntersectionObserver' in window)) {
      el.querySelectorAll(selector).forEach((item) => item.classList.add(activeClass))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(activeClass)
          } else {
            entry.target.classList.remove(activeClass)
          }
        })
      },
      { threshold }
    )

    const items = el.querySelectorAll(selector)
    items.forEach((item) => observer.observe(item))
    // Disconnect on unmount so the observer releases all descendant references.

    return () => observer.disconnect()
  }, [threshold, selector, activeClass])

  return ref
}

// ==========================================
// 1. HERO SECTION
// ==========================================

function HeroLogos() {
  return (
    <div className="hero-logo-band">
      <div className="hero-logos" role="group" aria-label="IEEE, Circuits and Systems Society, Silicon Setu, IEEE India Council, and IEEE IC SDG Club">
        <img className="hero-logo-ieee" src={ieeeLogo} alt="IEEE" width="1050" height="319" loading="eager" decoding="async" />
        <img className="hero-logo-cas" src={casLogo} alt="CAS — IEEE Circuits and Systems Society" width="2172" height="724" loading="eager" decoding="async" />
        <img className="hero-logo-silicon-setu" src={siliconSetuLogo} alt="Silicon Setu — Knowledge Beyond Campus, an initiative of ENADU CSP Foundation" width="1450" height="1085" loading="eager" decoding="async" />
        <img className="hero-logo-india-council" src={indiaCouncilLogo} alt="IEEE India Council" width="512" height="93" loading="eager" decoding="async" />
        <img className="hero-logo-sdg-club" src={sdgClubLogo} alt="IEEE IC SDG Club — Sustainable Development Activities Committee" width="512" height="171" loading="eager" decoding="async" />
      </div>
    </div>
  )
}

function HeroMain() {
  return (
    <div className="hero-main">
      <p className="hero-event-name">VConnecTech <strong>Engineering</strong> <strong>Marathon</strong></p>
      <p className="hero-audience">Open to all degrees and working professionals.</p>
      <h1 className="hero-title">
        <span>One Problem.</span>
        <span>One Team.</span>
        <span className="hero-impact-line">Real Impact.</span>
      </h1>
      <p className="lede">
        A roughly three-month cross-functional engineering challenge that turns ideas into working solutions. We provide the resources, infrastructure, and mentorship you build the impact.
      </p>
    </div>
  )
}

// ==========================================
// 2. HERO JOURNEY STAGES
// ==========================================

function HeroJourneyStages() {
  return (
    <div className="hero-flow" aria-label="Engineering Marathon process">
      <span>Idea Submission</span>
      <ArrowRight aria-hidden="true" />
      <span>Architecture &amp; Design</span>
      <ArrowRight aria-hidden="true" />
      <span>Prototype &amp; Impact</span>
    </div>
  )
}

// ==========================================
// 3. HERO STATS
// ==========================================

function HeroStats() {
  return (
    <div className="trace-wrap reveal">
      <div className="stats-strip">
        <div className="stat">
          <CalendarDays aria-hidden="true" />
          <div><div className="lbl">Total duration</div><div className="num">Approximately 3 months</div></div>
        </div>
        <div className="stat">
          <UsersRound aria-hidden="true" />
          <div><div className="lbl">Team size</div><div className="num">4–5 members</div></div>
        </div>
        <div className="stat">
          <ClipboardPenLine aria-hidden="true" />
          <div><div className="lbl">Project selection</div><div className="num">Based on quality and feasibility</div></div>
        </div>
        <div className="stat">
          <CalendarDays aria-hidden="true" />
          <div><div className="lbl">Registration closed</div><div className="num">October 25</div></div>
        </div>
      </div>
    </div>
  )
}

/** Renders the hackathon introduction, journey graphic, and key program metrics. */

function HeroSection() {
  const sectionRef = useScrollReveal(0.08)

  return (
    <section className="hero" ref={sectionRef}>
      <picture className="hero-background" aria-hidden="true">
        <source media="(max-width: 640px)" srcSet={heroBgMobile} />
        <img src={heroBgDesktop} alt="" loading="eager" fetchPriority="high" decoding="async" />
      </picture>
      <HeroLogos />
      <div className="hero-content">
        <div className="wrap hero-inner">
          <div className="hero-top">
            <HeroMain />
          </div>
          <HeroJourneyStages />
          <HeroStats />
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 4. ABOUT THE ENGINEERING MARATHON
// ==========================================

/** Explains the program purpose and participation value. */

function AboutSection() {
  const ref = useScrollReveal(0.12)

  return (
    <section id="about" ref={ref}>
      <div className="wrap">
        <div className="about-grid">
          <div className="about-copy reveal">
            <h2 className="about-title">
              What Is the <br />
              <span className="title-hl">Engineering Marathon?</span>
            </h2>

            <p className="about-tagline">From concept to real-world impact.</p>

            <p className="about-lede">
              The VConnecTech Engineering Marathon is an open innovation program where individuals submit ideas and selected teams turn them into real, working prototypes. We provide the tools, infrastructure, expert guidance, and ecosystem support to help you build from concept to demo in roughly three months, with implementation scheduled from December 6 to January 4. Registration, idea submission, and DPR submissions are now closed. DPR results have been announced. Final demo dates and venue will be announced soon.
            </p>

            <div className="about-cards-grid">
              <div className="about-feature-card">
                <div className="card-icon-box">
                  <Target className="card-icon" aria-hidden="true" />
                </div>
                <span className="card-text">Open to all degrees and working professionals</span>
                <span className="card-accent-bar" aria-hidden="true" />
              </div>

              <div className="about-feature-card">
                <div className="card-icon-box">
                  <Box className="card-icon" aria-hidden="true" />
                </div>
                <span className="card-text">Build in balanced cross-functional teams</span>
                <span className="card-accent-bar" aria-hidden="true" />
              </div>

              <div className="about-feature-card">
                <div className="card-icon-box">
                  <UsersRound className="card-icon" aria-hidden="true" />
                </div>
                <span className="card-text">Access resources, mentorship, and infrastructure</span>
                <span className="card-accent-bar" aria-hidden="true" />
              </div>

              <div className="about-feature-card">
                <div className="card-icon-box">
                  <TrendingUp className="card-icon" aria-hidden="true" />
                </div>
                <span className="card-text">Create working solutions with real-world impact</span>
                <span className="card-accent-bar" aria-hidden="true" />
              </div>
            </div>
          </div>

          <figure className="about-visual reveal">
            <div className="about-visual-bar" aria-hidden="true">
              <div className="bar-left">
                <FlaskConical className="bar-icon" />
                <span>INDUSTRY-GRADE LAB &amp; TOOLS</span>
              </div>
              <span className="bar-right">• BUILD &amp; VALIDATE</span>
            </div>

            <div className="about-photo-wrapper">
              <img
                className="section-photo"
                src={imgMentors}
                alt="A mentor guides a cross-functional team building an engineering prototype"
                decoding="async"
              />
            </div>

            <figcaption>
              <div className="caption-left">
                <UsersRound className="caption-icon" />
                <span>Resources. Mentorship. Infrastructure.</span>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 5. WHO CAN JOIN
// ==========================================

const whoCards = [
  {
    icon: <GraduationCap className="icon" aria-hidden="true" strokeWidth={1.6} />,
    title: 'Students',
    items: ['All Degrees & Disciplines'],
  },
  {
    icon: <UserRound className="icon" aria-hidden="true" strokeWidth={1.6} />,
    title: 'Graduates & Freshers',
    items: ['Early-Career Innovators'],
  },
  {
    icon: <BriefcaseBusiness className="icon" aria-hidden="true" strokeWidth={1.6} />,
    title: 'Working Professionals',
    items: ['Industry Problem Solvers'],
  },
  {
    icon: <Sparkles className="icon" aria-hidden="true" strokeWidth={1.6} />,
    title: 'Independent Innovators',
    items: ['Builders & Makers'],
  },
  {
    icon: <FlaskConical className="icon" aria-hidden="true" strokeWidth={1.6} />,
    title: 'Researchers & Entrepreneurs',
    items: ['Research-Led Problem Solvers'],
  },
]

/** Lists the participant profiles for whom the program is designed. */

function WhoSection() {
  const ref = useScrollReveal(0.12)

  return (
    <section id="who" ref={ref}>
      <div className="wrap">

        <h2 className="section-title reveal">Who Can <span className="title-hl">Participate?</span></h2>
        <p className="section-tagline section-tagline--center reveal">Open to all degrees and working professionals.</p>
        <p className="lede reveal">Students, freshers, professionals, independent innovators, and researchers are welcome to bring forward meaningful ideas and help turn them into working solutions.</p>
        <div className="who-grid">
          {whoCards.map((card) => (
            <div className="brk who-card reveal" key={card.title}>
              {card.icon}
              <h3>{card.title}</h3>
              <ul>{card.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 6. WHAT WE ENGINEER
// ==========================================


const engineeringCapabilities = [
  {
    title: 'Embedded Systems & Firmware',
    description: 'Build dependable embedded platforms from low-level firmware through complete system integration.',
    tags: ['Embedded Firmware', 'BSP & Device Drivers', 'RTOS & Middleware', 'System Integration'],
    icon: Settings,
  },
  {
    title: 'FPGA Design & Verification',
    description: 'Design, verify, and validate programmable hardware for demanding real-world applications.',
    tags: ['FPGA Design (RTL)', 'Verification & Validation', 'IP Development', 'High-Speed Interfaces'],
    icon: Box,
  },
  {
    title: 'Board Design & Hardware Engineering',
    description: 'Take electronics from schematic and PCB design through prototype bring-up and validation.',
    tags: ['Schematic & PCB Design', 'Power & Signal Integrity', 'Prototyping', 'Hardware Validation'],
    icon: FlaskConical,
  },
  {
    title: 'System & Product Engineering',
    description: 'Turn engineering concepts into integrated, tested, and product-ready solutions.',
    tags: ['System Architecture', 'Prototype Development', 'Integration & Testing', 'Productization Support'],
    icon: Target,
  },
]

/** Presents the four engineering capabilities as a concise card grid. */

function EngineeringCapabilityCards() {
  const ref = useScrollReveal(0.12, '.engineering-capabilities__reveal', 'is-visible')

  return (
    <section id="engineering-showcase" ref={ref} className="engineering-capabilities" aria-labelledby="engineering-capabilities-title">
      <div className="engineering-capabilities__container">
        <header className="engineering-capabilities__heading engineering-capabilities__reveal">
          <h2 id="engineering-capabilities-title">What We <span>Engineer</span></h2>
          <p>At VConnecTech Systems.</p>
        </header>
        <div className="engineering-capabilities__grid">
          {engineeringCapabilities.map(({ title, description, tags, icon: Icon }, index) => (
            <article className="engineering-capability-card engineering-capabilities__reveal" key={title} style={{ '--card-order': index }}>
              <div className="engineering-capability-card__icon" aria-hidden="true">
                <Icon strokeWidth={1.8} />
              </div>
              <div className="engineering-capability-card__content">
                <h3>{title}</h3>
                <span className="engineering-capability-card__rule" aria-hidden="true" />
                <p>{description}</p>
                <ul aria-label={`${title} capabilities`}>
                  {tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 7. INNOVATION DOMAINS
// ==========================================

/** Presents the engineering domains available to hackathon teams. */

function DomainsSection() {
  const ref = useScrollReveal(0.12)

  return (
    <section id="domains" ref={ref}>
      <div className="wrap">

        <h2 className="section-title reveal">Focus <span className="title-hl">Domains</span></h2>
        <p className="section-tagline reveal">Build where engineering creates impact.</p>
        <p className="lede reveal">Projects may address these example domains or another emerging engineering challenge with meaningful real-world potential.</p>
        <figure className="focus-domains-showcase reveal">
          <img
            src={focusDomainsShowcase}
            alt="Engineering focus domains including embedded systems, FPGA verification, board design, system integration, automotive electronics, industrial automation, and IoT connectivity"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  )
}

// ==========================================
// 8. YOUR JOURNEY
// ==========================================

const steps = [
  { num: '01', status: 'completed', label: 'Registration & Idea Submission', date: 'October 11 – October 25', desc: 'Submit your problem, solution, concept, and expected impact.', icon: 'abstract', left: '6%', top: '84%', iconTop: '71%' },
  { num: '02', status: 'completed', label: 'Shortlist Announced', date: 'October 26', desc: 'Congratulations to the teams selected for the next phase! Selected participants advance to detail proposal development.', icon: 'report', left: '20%', top: '74%', iconTop: '61%' },
  { num: '03', markerColor: 'green', status: 'completed', label: 'DPR Submissions Closed', date: 'DPR results announced', desc: 'Detailed Project Report (DPR) submissions are closed, and the results have been announced.', icon: 'report', left: '32%', top: '66%', iconTop: '53%' },
  { num: '04', highlight: true, status: 'upcoming', label: 'Project PPT Presentation (Virtual)', date: 'December 4', desc: 'Present your project PPT virtually to the jury. Presentation details, time slots, PPT requirements, and other information will be shared via email.', icon: 'presentation', left: '45%', top: '56%', iconTop: '43%' },
  { num: '05', status: 'upcoming', label: 'Shortlisted Project Announcements', date: 'December 5', desc: 'Projects shortlisted for the implementation phase will be announced.', icon: 'bootcamp', left: '60%', top: '46%', iconTop: '33%' },
  { num: '06', status: 'upcoming', label: 'Implementation Phase', date: 'December 6 – January 4', desc: 'Build, integrate, test, and validate a working hardware demo during one month of hands-on development.', icon: 'prototype', left: '76%', top: '32%', iconTop: '19%' },
  { num: '07', status: 'upcoming', label: 'Final Demo', date: 'Dates and venue will be announced soon.', desc: 'Present a live demo for engineering, product, business, and jury validation. Winners will be announced at Demo Day, with recognition and potential opportunities for top performers.', icon: 'demo', left: '88%', top: '20%', final: true },
]

const summary = [
  { value: '7', label: 'Journey Stages', icon: 'summit' },
  { value: '≈3', label: 'Months Overall', icon: 'target' },
  { value: '4–5', label: 'Team Members', icon: 'opportunities' },
  { value: 'Impact', label: 'The Destination', icon: 'trophy' },
]

function CheckpointIcon({ type }) {
  const common = { 'aria-hidden': true, strokeWidth: 1.7 }
  const icons = {
    registration: UserRound,
    abstract: FileText,
    report: ClipboardPenLine,
    presentation: UsersRound,
    bootcamp: Box,
    prototype: Lightbulb,
    demo: Megaphone,
    hired: Trophy,
  }
  const Icon = icons[type]
  return Icon ? <Icon {...common} /> : null
}

function SummaryIcon({ type }) {
  const common = { 'aria-hidden': true, strokeWidth: 1.7 }
  const icons = {
    summit: Mountain,
    target: Target,
    opportunities: UsersRound,
    trophy: Trophy,
  }
  const Icon = icons[type] || Trophy
  return <Icon {...common} />
}

/** Visualizes the participant journey from application through completion. */

function JourneySection() {
  const ref = useScrollReveal(0.12)
  const [activeStepIndex, setActiveStepIndex] = useState(null)
  const handleStepHover = (index) => setActiveStepIndex(index)

  return (
    <section id="journey" ref={ref}>
      <div className="wrap">
        <h2 className="section-title reveal">Your <span className="title-hl">Journey</span></h2>
        <p className="section-tagline reveal">One problem. One team. Real impact.</p>
        <p className="lede reveal">DPR submissions are closed, and results have been announced. Project PPT presentations will be held virtually on December 4, followed by shortlisted project announcements on December 5. The implementation phase runs from December 6 to January 4. Final demo dates and venue will be announced soon.</p>

        <div className="journey-layout" style={{ marginTop: '40px' }}>
          <div className="journey-copy">
            <div className="journey reveal" onMouseLeave={() => setActiveStepIndex(null)}>
              <div className="journey-line" />
              {steps.map((step, idx) => {
                const isActive = idx === activeStepIndex
                return (
                  <div
                    className={`j-step phase-${step.status}${step.markerColor === 'green' ? ' marker-green' : ''}${step.highlight ? ' step-highlight' : ''}${step.final ? ' final' : ''}${isActive ? ' active' : ''}`}
                    key={step.num}
                    aria-current={step.status === 'current' ? 'step' : undefined}
                    onMouseEnter={() => handleStepHover(idx)}
                  >
                    <div className="j-num">{step.status === 'completed' || step.markerColor === 'green' ? <Check aria-hidden="true" size={20} /> : step.num}</div>
                    <div className="j-body">
                      <span className="journey-phase-status">{step.statusLabel || (step.status === 'completed' ? 'Completed' : step.status === 'current' ? 'In progress' : 'Upcoming')}</span>
                      <h3>{step.label}</h3>
                      <p className="j-desc"><strong>{step.date}</strong></p>
                      {step.desc && <p className="j-desc">{step.desc}</p>}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="journey-visual reveal">
            <div className="journey-map">
              <img src={mountainImage} alt="A mountain ascent representing the innovation journey" decoding="async" />

              <svg className="journey-route" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
                <path d="M60 521 C125 521 135 459 200 459 S265 409 320 409 S395 347 450 347 S505 298 560 298 S615 248 670 248 S725 192 780 192 S825 125 880 125" />
              </svg>

              {steps.filter((step) => step.icon && !step.final).map((step, index) => {
                const stepIdx = steps.findIndex((s) => s.num === step.num)
                const isActive = stepIdx === activeStepIndex
                return (
                  <span
                    className={`journey-checkpoint-icon phase-${step.status}${isActive ? ' active' : ''}`}
                    key={`${step.num}-icon`}
                    style={{ left: step.left, top: step.iconTop, '--marker-delay': `${0.4 + index * 0.1}s` }}
                    onMouseEnter={() => handleStepHover(stepIdx)}
                    aria-hidden="true"
                  >
                    <CheckpointIcon type={step.icon} />
                  </span>
                )
              })}

              {steps.map((step, index) => {
                const isActive = index === activeStepIndex
                return (
                  <span
                    className={`journey-map-marker phase-${step.status}${step.markerColor === 'green' ? ' marker-green' : ''}${step.highlight ? ' step-highlight' : ''}${step.final ? ' final' : ''}${isActive ? ' active' : ''}`}
                    key={step.num}
                    style={{ left: step.left, top: step.top, '--marker-delay': `${0.35 + index * 0.1}s` }}
                    onMouseEnter={() => handleStepHover(index)}
                    aria-hidden="true"
                  >
                    {step.status === 'completed' || step.markerColor === 'green' ? <Check size={16} /> : step.num}
                    {isActive && <span className="journey-marker-ring" />}
                  </span>
                )
              })}

              <div className="journey-flag" aria-hidden="true">
                <span className="journey-flag-pole" />
                <span className="journey-flag-cloth" />
              </div>
            </div>

            <div className="journey-summary" aria-label="Journey summary">
              {summary.map((item) => (
                <div className="journey-summary-item" key={item.label}>
                  <span className="journey-summary-icon" aria-hidden="true">
                    <SummaryIcon type={item.icon} />
                  </span>
                  <span className="journey-summary-copy">
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 9. PROGRAM OUTCOMES
// ==========================================

function ProgramOutcomes() {
  return (
    <>
      <div className="prizes-pill-badge prizes-reveal">
        <Trophy size={14} className="badge-icon" />
        <span>RECOGNITION &amp; NEXT STEPS</span>
      </div>

      <h2 className="prizes-title prizes-reveal">
        Marathon <span className="title-hl">Outcomes</span>
      </h2>
      <p className="prizes-tagline prizes-reveal">
        Turn a working prototype into meaningful opportunities.
      </p>

      <div className="prize-stage" aria-label="Engineering Marathon recognition">
        <article className="prize-award-card runner-card prizes-reveal">
          <span className="top-badge-circle silver-badge" aria-hidden="true"><Trophy size={25} strokeWidth={1.8} /></span>
          <div className="rank-label-wrap">
            <span className="rank-line" />
            <p className="prize-rank">RUNNER-UP</p>
            <span className="rank-line" />
          </div>
          <p className="prize-amount">₹75,000</p>
          <div className="podium-graphic-wrap">
            <img src={imgSilverTrophyPodium} alt="Silver recognition trophy" className="real-podium-img" decoding="async" />
          </div>
        </article>

        <article className="prize-award-card is-winner gold-card prizes-reveal">
          <span className="top-badge-circle gold-badge" aria-hidden="true"><Trophy size={27} strokeWidth={1.8} /></span>
          <div className="rank-label-wrap winner-rank-wrap">
            <span className="rank-line gold-line" />
            <p className="prize-rank gold-rank">WINNER</p>
            <span className="rank-line gold-line" />
          </div>
          <p className="prize-amount winner-amount">₹1,50,000</p>
          <div className="podium-graphic-wrap">
            <img src={imgGoldTrophyPodium} alt="Gold recognition trophy" className="real-podium-img" decoding="async" />
          </div>
        </article>

        <article className="prize-award-card second-runner-card prizes-reveal">
          <span className="top-badge-circle bronze-badge" aria-hidden="true"><Trophy size={25} strokeWidth={1.8} /></span>
          <div className="rank-label-wrap">
            <span className="rank-line" />
            <p className="prize-rank">SECOND RUNNER-UP</p>
            <span className="rank-line" />
          </div>
          <p className="prize-amount">₹50,000</p>
          <div className="podium-graphic-wrap">
            <img src={imgBronzeTrophyPodium} alt="Bronze recognition trophy" className="real-podium-img" decoding="async" />
          </div>
        </article>
      </div>
    </>
  )
}

// ==========================================
// 10. REWARDS AND BENEFITS
// ==========================================

function RewardsAndBenefits() {
  return (
    <div className="prizes-perks-row prizes-reveal" aria-label="Engineering Marathon outcomes">
      <div className="prize-perk-pill">
        <Check size={14} className="perk-check-icon" />
        <span>Recognition &amp; Awards</span>
      </div>
      <div className="prize-perk-pill">
        <Check size={14} className="perk-check-icon" />
        <span>Internship &amp; Job Opportunities</span>
      </div>
      <div className="prize-perk-pill">
        <Check size={14} className="perk-check-icon" />
        <span>Potential Incubation &amp; Support</span>
      </div>
      <div className="prize-perk-pill">
        <Check size={14} className="perk-check-icon" />
        <span>Industry Pilots &amp; Collaborations</span>
      </div>
      <div className="prize-perk-pill">
        <Check size={14} className="perk-check-icon" />
        <span>Real-World Impact</span>
      </div>
    </div>
  )
}

/** Presents recognition and potential next-step outcomes. */

function OutcomesSection() {
  const sectionRef = useScrollReveal(0.1, '.prizes-reveal', 'is-visible')

  return (
    <section id="outcomes" className="prizes-section" ref={sectionRef}>
      <div className="prizes-container">
        <ProgramOutcomes />
        <RewardsAndBenefits />
      </div>
    </section>
  )
}

// ==========================================
// 11. WHY JOIN
// ==========================================

const engineeringTeam = imgTeam
const workshopImage = whyGroupImage
const projectImage = whySketchImage
const prototypeImage = whyPrototypeImage
const productTeamImage = imgProductEng
const careerImage = imgProductEng
const networkingImage = whyNetworkingImage
const prizeImage = whyPrizeImage

const whyIcons = {
  project: <Sparkles aria-hidden="true" strokeWidth={1.8} />,
  prototype: <Settings aria-hidden="true" strokeWidth={1.8} />,
  career: <BriefcaseBusiness aria-hidden="true" strokeWidth={1.8} />,
  network: <UsersRound aria-hidden="true" strokeWidth={1.8} />,
  prize: <Trophy aria-hidden="true" strokeWidth={1.8} />,
}

/**
 * Renders one illustrated reason to join the program.
 *
 * @param {Object} props
 * @param {string} props.className - Optional visual variant.
 * @param {React.ReactNode} props.icon - Decorative feature icon.
 * @param {string} props.title - Feature heading.
 * @param {string} props.image - Supporting image source.
 * @param {string} props.imagePosition - Optional image focal position.
 */

function FeatureCard({ className = '', icon, title, image, imagePosition }) {
  return (
    <article className={`why-feature-card ${className} reveal`}>
      <div className="why-feature-heading">
        <span className="why-feature-icon">{whyIcons[icon]}</span>
        <h3>{title}</h3>
      </div>
      <img src={image} alt={`${title} during the Engineering Marathon`} decoding="async" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
    </article>
  )
}

/** Presents the principal benefits of joining the Engineering Marathon. */

function WhyJoinSection() {
  const ref = useScrollReveal(0.1)

  return (
    <section id="why" ref={ref}>
      <div className="wrap">


        <div className="why-layout">
          <div className="why-copy reveal">
            <h2>Why <span className="title-hl">Participate?</span></h2>
            <p className="why-tagline">Turn your idea into a real-world prototype.</p>
            <span className="why-copy-rule" aria-hidden="true" />
            <p>Work with cross-functional teams, access cutting-edge tools and infrastructure, learn from industry mentors, showcase your talent on a larger platform, and explore opportunities for future collaboration and career growth.</p>
            <span className="why-dot-pattern" aria-hidden="true" />
          </div>

          <div className="why-rail why-rail-left">
            <FeatureCard icon="project" title="Real-World Prototype" image={projectImage} imagePosition="center 54%" />
            <FeatureCard icon="career" title="Future Opportunities" image={careerImage} imagePosition="center" />
          </div>

          <div className="why-center">
            <div className="why-main-visual reveal">
              <div className="why-main-image">
                <img src={workshopImage} alt="Engineering students collaborating on a robotics prototype" decoding="async" />
              </div>
              <div className="why-mini-photo why-mini-photo-top" aria-hidden="true">
                <img src={engineeringTeam} alt="" decoding="async" />
              </div>
              <div className="why-mini-photo why-mini-photo-bottom" aria-hidden="true">
                <img src={productTeamImage} alt="" decoding="async" />
              </div>
              <p className="why-hand-note">
                From concept.<br />To real impact.
                <svg className="why-hand-arrow" viewBox="0 0 32 54" fill="none" aria-hidden="true">
                  <path d="M8 3c10 13 12 29 4 43" />
                  <path d="m5 39 7 7 8-6" />
                </svg>
              </p>
            </div>

            <FeatureCard className="why-network-card" icon="network" title="Industry Mentorship" image={networkingImage} imagePosition="center 43%" />
          </div>

          <div className="why-rail why-rail-right">
            <FeatureCard icon="prototype" title="Advanced Tools & Infrastructure" image={prototypeImage} imagePosition="center" />
            <FeatureCard className="why-prize-card" icon="prize" title="Showcase Your Talent" image={prizeImage} imagePosition="center 44%" />
          </div>
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 12. WHAT WE PROVIDE
// ==========================================

const careerFeats = [
  { title: 'Development Equipment & Tools', icon: <Settings className="icon" aria-hidden="true" strokeWidth={1.6} /> },
  { title: 'Workspace & Lab Infrastructure', icon: <FlaskConical className="icon" aria-hidden="true" strokeWidth={1.6} /> },
  { title: 'Technical Architecture Guidance', icon: <Target className="icon" aria-hidden="true" strokeWidth={1.6} /> },
  { title: 'Mentorship from Industry Experts', icon: <UsersRound className="icon" aria-hidden="true" strokeWidth={1.6} /> },
  { title: 'Compute & Test Infrastructure', icon: <Monitor className="icon" aria-hidden="true" strokeWidth={1.6} /> },
  { title: 'Access to Advanced Tools', icon: <Sparkles className="icon" aria-hidden="true" strokeWidth={1.6} /> },
  { title: 'Support for Testing & Validation', icon: <Check className="icon" aria-hidden="true" strokeWidth={1.6} /> },
  { title: 'Support for Productization', icon: <Box className="icon" aria-hidden="true" strokeWidth={1.6} /> },
  { title: 'Industry Connect & Exposure', icon: <TrendingUp className="icon" aria-hidden="true" strokeWidth={1.6} /> },
]

const buildStages = [
  { title: 'Idea', image: buildIdeaImage, className: 'build-showcase-callout--idea', alt: 'Early product concept sketches' },
  { title: 'Architecture', image: buildArchitectureImage, className: 'build-showcase-callout--architecture', alt: 'System architecture diagram' },
  { title: 'Design', image: buildDesignImage, className: 'build-showcase-callout--design', alt: 'Electronic circuit board design' },
  { title: 'Prototype', image: buildPrototypeImage, className: 'build-showcase-callout--prototype', alt: 'Engineering prototype under test' },
  { title: 'Impact', image: buildImpactImage, className: 'build-showcase-callout--impact', alt: 'Connected product deployed in the field' },
]

/** Lists the practical support supplied to selected teams. */

function CareerSection() {
  const ref = useScrollReveal(0.12)

  return (
    <section id="career" ref={ref}>
      <div className="wrap">
        <div className="career-split-grid">
          <div className="career-content-col reveal">
            <h2 className="career-main-title">What We Provide</h2>
            <h3 className="career-subtitle">Everything your team needs to build.</h3>
            <span className="career-accent-rule" aria-hidden="true" />
            <p className="career-description">
              Selected teams receive access to advanced tools, technical guidance, testing and validation support, productization support, and the VConnecTech industry ecosystem.
            </p>

            <div className="career-cards-grid">
              {careerFeats.map((f) => (
                <div className="career-card" key={f.title}>
                  <div className="career-card-left">
                    <span className="career-card-icon">{f.icon}</span>
                    <span className="career-card-title">{f.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="career-visual-col reveal">
            <div className="career-photo-frame-wrap">
              <div className="career-blue-corner-accent" aria-hidden="true" />
              <div className="career-photo-frame">
                <img
                  src={imgTeam}
                  alt="VConnecTech engineers providing technical mentorship and prototype support"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

/** Shows how an idea progresses through architecture, design, prototype, and impact. */

function BuildOutputSection() {
  const ref = useScrollReveal(0.1)

  return (
    <section id="build-output" className="build-showcase-section" ref={ref}>
      <div className="wrap">
        <div className="build-showcase-visual reveal">
          <header className="build-showcase-heading">
            <div>
              <p>From Concept to Real-World Impact</p>
              <h2>What You Will <span>Build</span></h2>
            </div>
            <span className="build-showcase-heading-rule" aria-hidden="true" />
            <p className="build-showcase-intro">From idea to a working prototype that solves real-world problems and creates value.</p>
          </header>

          <div className="build-showcase-stage">
            <img className="build-showcase-main-image" src={buildMainProductImage} alt="A working connected hardware prototype developed from engineering drawings" decoding="async" />

            <svg className="build-showcase-connectors" viewBox="0 0 1536 614" preserveAspectRatio="none" aria-hidden="true">
              <path d="M307 88 H412 L501 195" pathLength="1" />
              <path d="M291 329 H377 L420 311" pathLength="1" />
              <path d="M566 420 L610 392" pathLength="1" />
              <path d="M1190 89 H1101 L1010 206" pathLength="1" />
              <path d="M1183 329 H1121 L1090 361" pathLength="1" />
              <circle cx="307" cy="88" r="4" /><circle cx="501" cy="195" r="4" />
              <circle cx="291" cy="329" r="4" /><circle cx="420" cy="311" r="4" />
              <circle cx="566" cy="420" r="4" /><circle cx="610" cy="392" r="4" />
              <circle cx="1190" cy="89" r="4" /><circle cx="1010" cy="206" r="4" />
              <circle cx="1183" cy="329" r="4" /><circle cx="1090" cy="361" r="4" />
            </svg>

            <div className="build-showcase-callouts">
              {buildStages.map((stage) => (
                <figure className={`build-showcase-callout ${stage.className}`} key={stage.title}>
                  <img src={stage.image} alt={stage.alt} decoding="async" />
                  <figcaption>{stage.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 13. REGISTRATION CTA
// ==========================================

/** Provides registration details and primary enrollment actions. */

function RegisterSection() {
  const ref = useScrollReveal(0.12)
  const termsDialogRef = useRef(null)

  return (
    <section id="register" ref={ref}>
      <div className="wrap">
        <div className="register-card-hero reveal">
          <div className="register-glow-top" aria-hidden="true" />
          <div className="register-glow-bottom" aria-hidden="true" />

          <div className="register-inner-grid">
            <div className="register-content-left">
              <div className="register-kicker">
                <span className="diamond" aria-hidden="true">◆</span>
                REGISTRATION CLOSED
              </div>
              <h2 className="register-title">
                The journey <span className="register-title-hl">continues.</span>
              </h2>
              <p className="register-lede">
                Registration and idea submission closed on October 25. DPR submissions are closed, and results have been announced. Virtual project PPT presentations are scheduled for December 4, with shortlisted projects announced on December 5.
              </p>



              <div className="register-cta-wrap">
                <a href="#journey" className="register-btn-primary">
                  <span>View the Timeline</span>
                  <ArrowRight className="register-btn-arrow" aria-hidden="true" strokeWidth={2.2} />
                </a>
              </div>
            </div>

            <aside className="register-status-card" aria-label="Current marathon stage">
              <CalendarDays aria-hidden="true" />
              <p className="register-status-label">Current stage</p>
              <h3>DPR Results Announced</h3>
              <p className="register-status-date">DPR submissions closed</p>
              <p>Implementation runs from December 6 to January 4. Final demo dates and venue will be announced soon.</p>
            </aside>
          </div>
        </div>
        <p className="register-terms">
          <button type="button" className="register-terms-trigger" onClick={() => termsDialogRef.current?.showModal()} aria-haspopup="dialog">
            <strong>** <span className="register-terms-label">Terms and conditions apply</span></strong>
          </button>
        </p>
        <dialog
          ref={termsDialogRef}
          className="marathon-terms-dialog"
          aria-labelledby="marathon-terms-title"
          onClick={(event) => {
            if (event.target !== event.currentTarget) return
            const bounds = event.currentTarget.getBoundingClientRect()
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
              event.currentTarget.close()
            }
          }}
        >
          <div className="marathon-terms-header">
            <h2 id="marathon-terms-title">Terms &amp; Conditions</h2>
            <button type="button" className="marathon-terms-close" onClick={() => termsDialogRef.current?.close()} aria-label="Close Terms and Conditions" autoFocus>×</button>
          </div>
          <ul className="marathon-terms-list">
            <li>Participation in the VConnecTech Systems Engineering Marathon is subject to the eligibility criteria and guidelines communicated by the company.</li>
            <li>Participants are expected to submit their work within the specified timelines and follow the submission format and evaluation criteria provided by VConnecTech Systems.</li>
            <li>All submissions will be evaluated by an internal/expert panel based on parameters such as technical quality, innovation, implementation, presentation, originality, and overall performance.</li>
            <li><strong>The announced prize amount represents the maximum potential prize. The final prize money awarded may vary based on the participant's/team's overall performance, quality of the submission, achievement of the evaluation criteria, and the final decision of VConnecTech Systems.</strong></li>
            <li><strong>VConnecTech Systems reserves the right to revise, reduce, withhold, or restructure the prize amount based on the quality of submissions, evaluation results, participation levels, operational considerations, or other circumstances affecting the conduct of the Marathon.</strong></li>
            <li>Meeting the basic eligibility criteria or reaching the final round does not automatically guarantee the full announced prize amount.</li>
            <li>The decision of the evaluation panel and VConnecTech Systems regarding selection of winners, ranking, and prize allocation shall be final.</li>
            <li>Any plagiarism, misrepresentation, false information, or violation of the Marathon guidelines may result in disqualification.</li>
            <li>VConnecTech Systems reserves the right to modify the timelines, evaluation process, event format, venue, prize structure, or other Marathon-related conditions, if required.</li>
            <li>In case of circumstances beyond the company's reasonable control, VConnecTech Systems may postpone, modify, suspend, or cancel the Marathon.</li>
            <li>By registering for and participating in the Marathon, participants acknowledge and agree to these Terms &amp; Conditions.</li>
          </ul>
        </dialog>
      </div>
    </section>
  )
}

// ==========================================
// MAIN HACKATHON PAGE COMPONENT
// ==========================================

/** Composes every hackathon section into the complete program page. */

export default function Hackathon() {
  return (
    <main className="hackathon-page">
      <HeroSection />
      <AboutSection />
      <WhoSection />
      <EngineeringCapabilityCards />
      <EngineeringTeam />
      <DomainsSection />
      <JourneySection />
      <OutcomesSection />
      <WhyJoinSection />
      <CareerSection />
      <BuildOutputSection />
      <RegisterSection />
    </main>
  )
}
