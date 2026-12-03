import { useEffect, useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const clamp01 = (value) => Math.min(1, Math.max(0, value))

function App() {
  const [count, setCount] = useState(0)
  const [scrollPct, setScrollPct] = useState(0)
  const [phase, setPhase] = useState(0)
  const scrollZoneRef = useRef(null)

  useEffect(() => {
    let rafId = 0

    const updateScrollAnimation = () => {
      rafId = 0
      const el = scrollZoneRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight)
      const progress = clamp01(-rect.top / scrollableDistance)

      const logoProgress = clamp01(progress / 0.45)
      const introProgress = clamp01((progress - 0.14) / 0.3)
      const nameProgress = clamp01((progress - 0.48) / 0.34)

      el.style.setProperty('--p', progress.toFixed(4))
      el.style.setProperty('--p-logo', logoProgress.toFixed(4))
      el.style.setProperty('--p-intro', introProgress.toFixed(4))
      el.style.setProperty('--p-name', nameProgress.toFixed(4))

      const pct = Math.round(progress * 100)
      setScrollPct((prev) => (prev === pct ? prev : pct))

      const nextPhase = nameProgress > 0.2 ? 2 : introProgress > 0.15 ? 1 : 0
      setPhase((prev) => (prev === nextPhase ? prev : nextPhase))
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollAnimation)
      }
    }

    updateScrollAnimation()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const scrollToProgress = (targetProgress) => {
    const el = scrollZoneRef.current
    if (!el) return
    const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight)
    const zoneTop = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: zoneTop + scrollableDistance * targetProgress,
      behavior: 'smooth',
    })
  }

  return (
    <div className="valorant-shell">
      {/* Valorant Tactical Outer Frame Decor */}
      <div className="val-frame-decor" aria-hidden="true">
        <span className="val-corner val-corner--tl" />
        <span className="val-corner val-corner--tr" />
        <span className="val-corner val-corner--bl" />
        <span className="val-corner val-corner--br" />

        <div className="val-side-rail val-side-rail--left">
          <span className="rail-node" />
          <span className="rail-code">SEC // 01</span>
          <span className="rail-ticks" />
          <span className="rail-node" />
        </div>
        <div className="val-side-rail val-side-rail--right">
          <span className="rail-node" />
          <span className="rail-ticks" />
          <span className="rail-code">VLR // 33</span>
          <span className="rail-node" />
        </div>
      </div>

      {/* Top HUD Bar */}
      <header className="val-hud-bar">
        <div className="hud-left">
          <span className="hud-diamond" />
          <span className="hud-tag">PROTOCOL // VLR-033</span>
        </div>
        <div className="hud-center">
          <span className="hud-hazards" />
          <span className="hud-status">TACTICAL IDENTITY LOCK</span>
          <span className="hud-hazards" />
        </div>
        <div className="hud-right">
          <span className="hud-sync">SYNC {String(scrollPct).padStart(3, '0')}%</span>
        </div>
      </header>

      {/* Scroll-Driven Logo Animation Section */}
      <section ref={scrollZoneRef} className="logo-scroll-zone">
        <div className="logo-sticky-stage">
          <div className="valorant-hero-frame">
            <span className="frame-bracket frame-bracket--tl" aria-hidden="true" />
            <span className="frame-bracket frame-bracket--tr" aria-hidden="true" />
            <span className="frame-bracket frame-bracket--bl" aria-hidden="true" />
            <span className="frame-bracket frame-bracket--br" aria-hidden="true" />

            <div className="frame-meta-top">
              <span>// AGENT BRIEFING</span>
              <div className="phase-pills" role="navigation" aria-label="Scroll animation stages">
                <button
                  type="button"
                  className={`phase-pill ${phase === 0 ? 'is-active' : ''}`}
                  onClick={() => scrollToProgress(0)}
                >
                  01. LOGO
                </button>
                <button
                  type="button"
                  className={`phase-pill ${phase === 1 ? 'is-active' : ''}`}
                  onClick={() => scrollToProgress(0.42)}
                >
                  02. TÔI LÀ
                </button>
                <button
                  type="button"
                  className={`phase-pill ${phase >= 2 ? 'is-active' : ''}`}
                  onClick={() => scrollToProgress(0.88)}
                >
                  03. TRẦN BÌNH TRỌNG
                </button>
              </div>
            </div>

            <div className="hero-stage-content">
              {/* Animated Logo Lockup */}
              <div className="hero-logo-wrap">
                <div className="reticle-ring" aria-hidden="true">
                  <span className="reticle-crosshair" />
                </div>
                <div className="hero">
                  <img
                    src={heroImg}
                    className="base"
                    width="170"
                    height="179"
                    alt="Hero emblem"
                  />
                  <img src={reactLogo} className="framework" alt="React logo" />
                  <img src={viteLogo} className="vite" alt="Vite logo" />
                </div>
              </div>

              {/* Scroll-Revealed Identity: Tôi là -> Trần Bình Trọng */}
              <div className="identity-reveal">
                <div className="intro-line">
                  <span className="intro-slash"></span>
                  <span className="intro-text">Tôi là</span>
                </div>

                <div className="name-block">
                  <div className="name-title">Trần Bình Trọng</div>
                  <div className="name-underline" aria-hidden="true" />
                  <div className="name-sub">
                    <span>Ứng Dụng Web</span>
                    <span className="sub-dot" />
                    <span>STT #33</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Progress & Scroll Cue */}
            <div className="frame-meta-bottom">
              <div className="scroll-progress-track" aria-hidden="true">
                <div className="scroll-progress-fill" />
              </div>
              <button
                type="button"
                className="scroll-cue"
                onClick={() => scrollToProgress(phase < 2 ? 0.9 : 0)}
              >
                {phase < 2 ? (
                  <>
                    <span>CUỘN XUỐNG ĐỂ HIỂN THỊ</span>
                    <span className="cue-chevrons">▼ ▼</span>
                  </>
                ) : (
                  <>
                    <span>TRẦN BÌNH TRỌNG</span>
                    <span className="cue-chevrons">▲</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="ticks" />

      {/* Main Action Section (Documentation & Connect with us removed) */}
      <section id="center">
        <div className="center-card">
          <p className="center-kicker">// DEPLOYMENT CONSOLE</p>
          <h1>Get started</h1>
          <p className="center-desc">
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((c) => c + 1)}
        >
          <span className="counter-accent" aria-hidden="true" />
          <span>Count is {count}</span>
        </button>
      </section>

      <div className="ticks" />

      <footer className="val-footer-bar">
        <span>VALORANT // TACTICAL BORDER SYSTEM</span>
        <span>TRẦN BÌNH TRỌNG — 33</span>
      </footer>
    </div>
  )
}

export default App
