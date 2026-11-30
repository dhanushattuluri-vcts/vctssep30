/**
 * Global Circular Notification Popup
 *
 * Renders a floating notification widget present across all pages.
 * Triggers open automatically when the user scrolls down ~120px on any page.
 * Resets per-page navigation so scrolling on new pages reveals the notification card.
 */

import { useState, useEffect, useRef } from 'react'
import { X, ArrowRight, Calendar, Trophy } from 'lucide-react'
import './NotificationPopup.css'

/**
 * @param {Object} props
 * @param {string} props.currentPage - Active route identifier.
 * @param {(page: string, targetId?: string) => void} props.setCurrentPage - Route navigator function.
 */
export default function NotificationPopup({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const hasTriggeredOnScroll = useRef(false)
  const wrapperRef = useRef(null)

  const isMarathonPage = currentPage === 'hackathon'

  // Keep the floating widget above the footer rather than covering its links.
  useEffect(() => {
    let frame = 0
    const updatePosition = () => {
      frame = 0
      const footer = document.querySelector('.site-footer')
      const overlap = footer
        ? Math.max(0, window.innerHeight - footer.getBoundingClientRect().top)
        : 0
      wrapperRef.current?.style.setProperty('--notification-footer-offset', `${overlap}px`)

    }
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updatePosition)
    }
    updatePosition()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(document.getElementById('root'))
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [currentPage])

  // Reset scroll trigger whenever the active page changes
  useEffect(() => {
    hasTriggeredOnScroll.current = false
    setIsOpen(false)
  }, [currentPage])

  useEffect(() => {
    const getScrollTop = () =>
      window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0

    const checkAndTrigger = () => {
      if (hasTriggeredOnScroll.current) return
      if (getScrollTop() > 120) {
        hasTriggeredOnScroll.current = true
        setIsOpen(true)
      }
    }

    // Check initial position (e.g., if page opens already scrolled)
    checkAndTrigger()

    window.addEventListener('scroll', checkAndTrigger, { passive: true })
    return () => window.removeEventListener('scroll', checkAndTrigger)
  }, [currentPage])

  const handleClose = (e) => {
    e.stopPropagation()
    setIsOpen(false)
    setHasInteracted(true)
  }

  const handleToggle = () => {
    setIsOpen((prev) => !prev)
    setHasInteracted(true)
  }

  const handleAction = () => {
    setIsOpen(false)
    setHasInteracted(true)

    if (isMarathonPage) {
      const registerEl = document.getElementById('journey')
      if (registerEl) {
        registerEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (typeof setCurrentPage === 'function') {
        setCurrentPage('hackathon', 'journey')
      }
    } else {
      if (typeof setCurrentPage === 'function') {
        setCurrentPage('hackathon', 'journey')
      }
    }
  }

  return (
    <div ref={wrapperRef} className={`notification-popup-wrapper ${isOpen ? 'is-open' : 'is-collapsed'}`}>
      {/* Expanded Notification Popup Card */}
      {isOpen && (
        <div
          className="notification-card"
          role="dialog"
          aria-labelledby="notification-popup-title"
          aria-describedby="notification-popup-desc notification-encouragement"
        >
          <button
            type="button"
            className="notification-close-btn"
            onClick={handleClose}
            aria-label="Dismiss notification"
          >
            <X aria-hidden="true" />
          </button>

          <div className="notification-card-body">
            <h3 id="notification-popup-title" className="notification-title">
              Engineering Marathon <span>2026</span>
            </h3>
            <p id="notification-popup-desc" className="notification-desc">
              <strong><span aria-hidden="true">🎉</span> DPR results announced.</strong> Submissions are closed.
            </p>
            <div id="notification-encouragement" className="notification-encouragement">
              <h4><Calendar size={16} aria-hidden="true" /> Upcoming</h4>
              <p><strong>Virtual project PPT:</strong> December 4<br />
                <strong>Shortlisted projects:</strong> December 5<br />
                <strong>Implementation:</strong> December 6 – January 4<br />
                <strong>Final demo:</strong> Dates and venue will be announced soon.</p>
            </div>
          </div>

          <div className="notification-card-footer">
            <button
              type="button"
              className="notification-cta-btn"
              onClick={handleAction}
            >
              <span>View the Timeline</span>
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Circle Launcher Button */}
      <button
        type="button"
        className={`notification-circle-trigger ${!hasInteracted ? 'has-pulse' : ''}`}
        onClick={handleToggle}
        aria-label={isOpen ? 'Collapse notification' : 'Open notification: Engineering Marathon updates'}
        aria-expanded={isOpen}
      >
        <span className="circle-aura" aria-hidden="true" />
        <span className="circle-inner">
          <Trophy className="trigger-icon" aria-hidden="true" />
        </span>
        <span className="live-indicator" aria-hidden="true" />
        {!isOpen && <span className="circle-tooltip">Marathon Updates</span>}
      </button>
    </div>
  )
}
