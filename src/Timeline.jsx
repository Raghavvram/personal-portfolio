import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { milestones } from './milestone'
import './Timeline.css'

gsap.registerPlugin(ScrollTrigger)

const statusColor = {
  COMPLETED: '#ff5a61',
  CURRENT: '#22c55e',
  LOADING: '#94a3b8',
}

function TimelineCard({ item, index }) {
  const color = statusColor[item.status] ?? statusColor.COMPLETED
  const isLeft = index % 2 === 0
  const isCurrent = item.status === 'CURRENT'

  return (
    <li
      className={`tl-row ${isLeft ? 'tl-left' : 'tl-right'} ${isCurrent ? 'tl-row-current' : ''}`}
      data-timeline-card
    >
      <div className="tl-side tl-side-card">
        <article
          className={`tl-card ${isCurrent ? 'tl-card-current' : ''}`}
          style={{ '--card-color': color }}
        >
          <div className="tl-meta">
            <span>{item.year}</span>
            <span>[{item.status}]</span>
          </div>

          <div className="tl-heading">
            <span className="tl-icon" aria-hidden="true">
              {item.icon}
            </span>
            <h2>{item.title}</h2>
          </div>

          <p className="tl-description">{item.description}</p>

          <ul className="tl-tags" role="list" aria-label="Technologies and topics">
            {item.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className="tl-card-footer">
            <span>NODE_{String(item.year).replaceAll('?', 'X')}</span>
            <span className="tl-card-footer-end">
              {item.link && (
                <a
                  className="tl-repo-link"
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  SOURCE
                  <span className="visually-hidden"> for {item.title} (opens in new tab)</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              <span className="tl-card-indicator" aria-hidden="true">
                ●
              </span>
            </span>
          </div>
        </article>
      </div>

      <div className="tl-node-wrap" aria-hidden="true">
        <span
          className={`tl-node ${item.status === 'LOADING' ? 'tl-node-loading' : ''}`}
          style={{ '--node-color': color }}
        />
      </div>

      <div className="tl-side tl-side-year" aria-hidden="true">
        <span className="tl-year">{item.year}</span>
      </div>
    </li>
  )
}

export default function Timeline() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const line = lineRef.current

    if (!section || !track || !line) return

    let isActive = true
    const mm = gsap.matchMedia()

    mm.add(
      {
        isDesktop: '(min-width: 721px)',
        isMobile: '(max-width: 720px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions

        if (reduceMotion) {
          gsap.set(line, { scaleY: 1 })
          gsap.set('[data-timeline-card]', { autoAlpha: 1, x: 0, y: 0 })
          return
        }

        // Draw the central timeline line as the user scrolls through the track.
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: track,
              start: 'top 70%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          },
        )

        // Reveal each milestone as it enters the viewport.
        gsap.utils.toArray('[data-timeline-card]').forEach((card, index) => {
          const fromX = isDesktop ? (card.classList.contains('tl-left') ? -35 : 35) : 0

          gsap.fromTo(
            card,
            { autoAlpha: 0, x: fromX, y: 18 },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true,
              },
              delay: isDesktop ? (index % 2) * 0.08 : 0,
            },
          )
        })
      },
      section,
    )

    // Recalculate trigger positions after web fonts finish loading.
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (isActive) {
          ScrollTrigger.refresh()
        }
      })
    }

    return () => {
      isActive = false
      mm.revert()
    }
  }, [])

  return (
    <main className="cyber-timeline" ref={sectionRef}>
      <div className="tl-container">
        <header className="tl-header">
          <p className="tl-kicker">// Dawn of the Beginning</p>
          <h1 className="tl-title">
            MY <span>JOURNEY</span>
          </h1>
          <p className="tl-subtitle">
            [ ACCESSING CAREER DATABASE ... CONNECTION ESTABLISHED ]
          </p>
        </header>

        <div className="tl-track" ref={trackRef}>
          <div className="tl-track-base" aria-hidden="true">
            <div className="tl-track-line" ref={lineRef} />
          </div>

          <ol className="tl-list" role="list" aria-label="Career and technology milestones">
            {milestones.map((item, index) => (
              <TimelineCard key={`${item.year}-${item.title}`} item={item} index={index} />
            ))}
          </ol>
        </div>

        <footer className="tl-footer">
          <p className="tl-kicker">
            // END_OF_LOG{' '}
            <span className="tl-blink" aria-hidden="true">
              █
            </span>
          </p>
        </footer>
      </div>
    </main>
  )
}
