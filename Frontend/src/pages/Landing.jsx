// src/pages/Landing.jsx (enhanced)
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Marquee from '../components/Marquee'

gsap.registerPlugin(ScrollTrigger)

// ========== Helper Hooks ==========
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

function useCountUp(end, duration = 2000, decimals = 0) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !done.current) {
        done.current = true
        const t0 = performance.now()
        const step = ts => {
          const prog = Math.min((ts - t0) / duration, 1)
          const ease = 1 - Math.pow(1 - prog, 3)
          setVal(decimals ? +(ease * end).toFixed(decimals) : Math.floor(ease * end))
          if (prog < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end, duration, decimals])

  return [val, ref]
}

// ========== Sub‑Components ==========
function FloatingCard() { /* unchanged – keep your original */ }
function Stat({ val, prefix = '', suffix = '', label, decimals = 0 }) { /* unchanged */ }

// ========== Data ==========
const marqueeItems = [ /* your original list */ ]
const feats = [ /* your original features */ ]
const steps = [ /* your original steps */ ]
const testimonials = [ /* your original testimonials */ ]

// Review data (mix text & video – add your own video files)
const REVIEWS = [
  { type: 'text', quote: "Incredible speed. Cross‑border payments in seconds.", name: 'Sarah Chen', avatar: 'SC', color: '#C8A84B' },
  { type: 'text', quote: "Finally a platform that speaks modern finance.", name: 'Amara Osei', avatar: 'AO', color: '#00D4AA' },
  {
    type: 'video',
    poster: '/assets/review-poster-1.avif',
    src: '/assets/review-video-1.mp4',
    name: 'Crypto Enthusiast',
    role: 'User'
  },
  { type: 'text', quote: "The AI insights saved us thousands.", name: 'Marcus Reeves', avatar: 'MR', color: '#8B8FFF' },
  // Add more as needed
]

// ========== Review Card Component ==========
function ReviewCard({ review }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    if (review.type === 'video' && videoRef.current) {
      const video = videoRef.current
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isPlaying) {
              video.muted = true
              video.play().catch(() => {})
              setIsPlaying(true)
            } else if (!entry.isIntersecting && isPlaying) {
              video.pause()
              setIsPlaying(false)
            }
          })
        },
        { threshold: 0.3, rootMargin: '100px' }
      )
      observer.observe(video)
      return () => observer.disconnect()
    }
  }, [review.type, isPlaying])

  const togglePlay = (e) => {
    e.stopPropagation()
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.muted = false
      videoRef.current.play()
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  if (review.type === 'video') {
    return (
      <div className="marquee-item review-card-media relative group" style={{ width: '320px', flexShrink: 0 }}>
        <div className="relative overflow-hidden rounded-2xl">
          <video
            ref={videoRef}
            className="review-video w-full h-full object-cover"
            poster={review.poster}
            muted
            loop
            playsInline
            preload="none"
          >
            <source src={review.src} type="video/mp4" />
          </video>
          <button
            onClick={togglePlay}
            className="video-toggle absolute bottom-3 right-3 w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center z-10"
            aria-label="Play/Pause"
          >
            <svg className="icon-play w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            <svg className="icon-pause w-5 h-5 text-white hidden" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z" /></svg>
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-bold">{review.name[0]}</div>
          <div><div className="text-sm font-medium text-fin-text">{review.name}</div><div className="text-xs text-fin-muted">{review.role}</div></div>
        </div>
      </div>
    )
  }

  return (
    <div className="marquee-item glass-card rounded-2xl p-5 flex-shrink-0" style={{ width: '320px' }}>
      <p style={{ color: '#9BA3BB', fontSize: '0.85rem', lineHeight: 1.65, marginBottom: '14px' }}>"{review.quote}"</p>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
             style={{ background: `${review.color}18`, color: review.color, border: `1px solid ${review.color}28` }}>
          {review.avatar}
        </div>
        <div><div style={{ fontSize: '0.8rem', color: '#F7F2EC', fontWeight: 500 }}>{review.name}</div><div style={{ fontSize: '0.7rem', color: '#4A5168' }}>User</div></div>
      </div>
    </div>
  )
}

// ========== Main Component ==========
export default function Landing() {
  const heroRef = useRef(null)
  const heroContentRef = useRef(null)
  const heroParallaxElements = useRef([])

  useReveal()

  // Split‑screen hero effect (same as your Home.jsx)
  useEffect(() => {
    if (!heroRef.current) return
    const element = heroRef.current
    const splitItems = element.querySelectorAll('.hero-reveal_split_item')
    const heroBox = element.querySelector('.hero-reveal__header')
    const content = heroContentRef.current

    if (!splitItems.length || !heroBox || !content) return

    const heroBoxHeight = heroBox.offsetHeight
    const contentHeight = content.offsetHeight
    const scrollDistance = Math.max(heroBoxHeight, contentHeight)

    // Content scroll up
    gsap.fromTo(content,
      { y: '50%' },
      { y: '0%', ease: 'none', scrollTrigger: { trigger: element, start: 'top top', end: `+=${scrollDistance}`, scrub: true } }
    )

    // Main clipPath animation + split items movement
    const tl = gsap.timeline({
      scrollTrigger: { trigger: element, start: 'top top', end: `+=${scrollDistance}`, scrub: true, pin: true }
    })
    tl.fromTo(heroBox,
      { clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%, 0 50%, 100% 50%, 100% 100%, 0 100%)' },
      { clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%, 0 100%, 100% 100%, 100% 100%, 0 100%)', duration: 0.4, ease: 'power4.inOut' }
    )
    tl.fromTo(splitItems[0], { y: '0%' }, { y: '-30%', ease: 'power3.inOut' }, 0)
    tl.fromTo(splitItems[1], { y: '0%' }, { y: '30%', ease: 'power3.inOut' }, 0)

    // Parallax elements
    heroParallaxElements.current.forEach((el, idx) => {
      const speed = [15, 13, 6, 23, 5][idx] || 10
      gsap.to(el, {
        yPercent: (speed - 1) * 100,
        ease: 'none',
        scrollTrigger: { trigger: element, start: 'top top', end: `+=${scrollDistance * 2}`, scrub: true }
      })
    })

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }, [])

  // Additional scroll animations for cards, etc.
  useEffect(() => {
    // Feature cards stagger
    gsap.utils.toArray('.feature-card').forEach((card, i) => {
      gsap.fromTo(card, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, delay: i * 0.08,
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
      })
    })
    // Step cards stagger
    gsap.utils.toArray('.step-card').forEach((card, i) => {
      gsap.fromTo(card, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.5, delay: i * 0.1,
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
      })
    })
  }, [])

  return (
    <main className="overflow-x-hidden">
      {/* ========== SPLIT‑SCREEN HERO ========== */}
      <section ref={heroRef} className="hero-reveal">
        <div className="hero-reveal__header">
          <div className="hero-reveal_split">
            <div className="hero-reveal_split_item"><h1 className="hero-reveal__title">Move<br />Money</h1></div>
            <div className="hero-reveal_split_item"><h1 className="hero-reveal__title">Instantly.</h1></div>
          </div>
        </div>

        <div ref={heroContentRef} className="hero-reveal__content">
          <div className="hero-reveal__content-inner">
            <div className="relative min-h-screen flex flex-col justify-center py-20">
              <div className="container-site grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                {/* Copy (your original hero text) */}
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={{ background: 'rgba(200,168,75,0.08)', border: '1px solid rgba(200,168,75,0.18)' }}>
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full animate-pulse-dot" style={{ background: '#00D4AA', opacity: 0.75 }} />
                      <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: '#00D4AA' }} />
                    </span>
                    <span style={{ fontFamily: 'DM Sans', fontSize: '0.8rem', fontWeight: 500, color: '#C8A84B' }}>All‑In‑One Finance Platform</span>
                  </div>
                  <h1 className="font-display text-6xl md:text-8xl font-light text-fin-text leading-tight">
                    Move <br />
                    <span className="text-gold-grad italic">Money</span><br />
                    Instantly.
                  </h1>
                  <p className="text-fin-muted text-lg max-w-md mt-6">One platform for payments, cards, wallets & analytics. Built for businesses that refuse to slow down.</p>
                  <div className="flex flex-wrap gap-4 mt-10">
                    <Link to="/features" className="btn-gold">Start Free Today</Link>
                    <Link to="/features" className="btn-ghost">Explore Features →</Link>
                  </div>
                  <div className="flex flex-wrap gap-6 mt-10">
                    {['SOC 2 Certified', 'ISO 27001', 'FDIC Insured'].map(b => (
                      <span key={b} className="flex items-center gap-2 text-xs text-fin-muted"><Tick />{b}</span>
                    ))}
                  </div>
                </div>
                {/* Floating Card (original) */}
                <div className="hidden lg:block"><FloatingCard /></div>
              </div>
            </div>
          </div>
        </div>

        {/* Parallax elements (abstract shapes) */}
        <div ref={el => heroParallaxElements.current[0] = el} className="hero-reveal__parallax" style={{ left: '-200px', top: '-400px' }}><div className="w-24 h-24 rounded-2xl bg-gold/20 blur-sm" /></div>
        <div ref={el => heroParallaxElements.current[1] = el} className="hero-reveal__parallax" style={{ left: '-100px', top: '-400px' }}><div className="w-20 h-20 rounded-full bg-gold/10 blur-md" /></div>
        <div ref={el => heroParallaxElements.current[2] = el} className="hero-reveal__parallax" style={{ top: '-500px', left: '200px' }}><div className="w-32 h-32 rounded-full bg-teal/10 blur-xl" /></div>
        <div ref={el => heroParallaxElements.current[3] = el} className="hero-reveal__parallax" style={{ left: '500px', top: '-300px' }}><div className="w-28 h-28 bg-gold/15 rounded-full blur-2xl" /></div>
        <div ref={el => heroParallaxElements.current[4] = el} className="hero-reveal__parallax" style={{ left: '400px', top: '-400px' }}><div className="w-40 h-24 rounded-xl bg-white/5 backdrop-blur border border-gold/20" /></div>
      </section>

      {/* ========== MARQUEE (Partner band) ========== */}
      <div className="bg-fin-surface border-y border-fin-gold/10 py-4 overflow-hidden">
        <Marquee items={marqueeItems} speed={35} />
      </div>

      {/* ========== STATS SECTION (unchanged, but enhanced with counters) ========== */}
      <section className="py-24 bg-fin-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-fin-gold/8">
            <Stat val={50} suffix="M+" label="Transactions Processed" />
            <Stat val={12} prefix="$" suffix="B+" label="Total Volume Moved" />
            <Stat val={150} suffix="+" label="Countries Supported" />
            <Stat val={0.3} suffix="s" label="Avg. Settlement Time" decimals={1} />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ========== FEATURES (modern card layout) ========== */}
      <section className="py-24 bg-fin-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <div className="gold-line mx-auto" />
            <h2 className="font-display text-5xl md:text-6xl font-light text-fin-text mb-4">One Platform, <span className="text-gold-grad italic">Infinite</span> Possibilities</h2>
            <p className="text-fin-muted max-w-md mx-auto text-sm">Everything your business needs to manage, move, and grow money — unified in a single elegant API.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {feats.map((f, i) => (
              <div key={i} className="feature-card group relative rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                   style={{ background: 'linear-gradient(145deg, rgba(19,21,32,0.8), rgba(13,15,26,0.9))', border: '1px solid rgba(200,168,75,0.12)', backdropFilter: 'blur(10px)' }}>
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                     style={{ background: `radial-gradient(circle at 30% 30%, ${f.color}20, transparent 70%)` }} />
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all duration-300 group-hover:scale-110"
                         style={{ background: `${f.color}18`, border: `1px solid ${f.color}30`, color: f.color }}>
                      {f.icon}
                    </div>
                    <span className="tag text-xs px-3 py-1 rounded-full" style={{ background: `${f.color}10`, color: f.color, border: `1px solid ${f.color}20` }}>{f.tag}</span>
                  </div>
                  <h3 className="font-sans font-bold text-fin-text text-xl mb-2 group-hover:text-gold-light transition-colors">{f.title}</h3>
                  <p className="text-sm text-fin-muted leading-relaxed">{f.desc}</p>
                  <div className="flex items-center gap-1.5 mt-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0"
                       style={{ color: f.color, fontSize: '0.8rem', fontWeight: 500 }}>Learn more <ArrowRight size={12} /></div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10 reveal">
            <Link to="/features" className="inline-flex items-center gap-2 text-sm text-fin-gold border border-fin-gold/22 px-6 py-3 rounded-full hover:bg-fin-gold/8 transition-all duration-200">View all features →</Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ========== HOW IT WORKS (improved cards) ========== */}
      <section className="py-24 bg-fin-bg relative overflow-hidden">
        <div className="orb w-96 h-96 bg-fin-gold/4 -top-24 right-0" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <div className="gold-line mx-auto" />
            <h2 className="font-display text-5xl md:text-6xl font-light text-fin-text mb-4">Up & Running in <span className="text-teal-grad italic">Minutes</span></h2>
            <p className="text-fin-muted text-sm max-w-sm mx-auto">No lengthy bank integrations. No compliance headaches. Just clean APIs and instant access.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[17%] right-[17%] h-px bg-gradient-to-r from-transparent via-fin-gold/20 to-transparent" />
            {steps.map((s, i) => (
              <div key={i} className="step-card text-center p-8 rounded-2xl transition-all duration-400 group"
                   style={{ background: 'rgba(13,15,26,0.6)', border: '1px solid rgba(200,168,75,0.07)' }}
                   onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(200,168,75,0.2)'}
                   onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(200,168,75,0.07)'}>
                <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center font-mono text-2xl transition-all duration-300 group-hover:scale-110"
                     style={{ background: 'rgba(200,168,75,0.08)', border: '1px solid rgba(200,168,75,0.22)', color: '#C8A84B' }}>{s.num}</div>
                <h3 className="font-sans font-bold text-fin-text text-lg mb-3">{s.title}</h3>
                <p className="text-sm text-fin-muted leading-relaxed max-w-xs mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ========== REVIEW MARQUEE (like Oobit) ========== */}
      <section className="py-24 overflow-hidden" style={{ background: 'rgba(13,15,26,0.5)' }}>
        <div className="container-site text-center mb-14">
          <div className="eyebrow mb-4">Built for everyday money</div>
          <h2 className="font-display display-md" style={{ color: '#F7F2EC' }}>See how people pay, send, and move money with FintechTemp1 in real life.</h2>
        </div>
        <div className="marquee-row is-top">
          <div className="marquee-track" data-marquee-ready="true">
            {[...REVIEWS, ...REVIEWS].slice(0, 12).map((review, idx) => <ReviewCard key={idx} review={review} />)}
          </div>
        </div>
        <div className="marquee-row is-bottom mt-4">
          <div className="marquee-track" data-marquee-ready="true">
            {[...REVIEWS, ...REVIEWS].slice(6, 18).map((review, idx) => <ReviewCard key={idx} review={review} />)}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS (original marquee, kept for variety) ========== */}
      <section className="py-24 bg-fin-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <div className="gold-line mx-auto" />
            <h2 className="font-display text-5xl md:text-6xl font-light text-fin-text">Trusted by the <span className="text-gold-grad italic">Best</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger">
            {testimonials.map((t, i) => (
              <div key={i} className="reveal glass p-7 flex flex-col hover:-translate-y-1 transition-transform duration-300">
                <div className="flex gap-0.5 mb-4">{[...Array(5)].map((_,j) => <span key={j} className="text-fin-gold text-sm">★</span>)}</div>
                <p className="font-display text-base italic text-fin-text/85 leading-relaxed flex-1 mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-fin-gold/10">
                  <div className="w-10 h-10 rounded-full bg-fin-gold/14 border border-fin-gold/22 flex items-center justify-center text-xs font-bold text-fin-gold shrink-0">{t.initials}</div>
                  <div><div className="text-sm font-semibold text-fin-text">{t.name}</div><div className="text-xs text-fin-muted">{t.role}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-28 bg-fin-bg relative overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-fin-gold/7 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="orb w-72 h-72 bg-fin-teal/5 top-0 right-1/4" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 reveal">
          <div className="gold-line mx-auto mb-2" />
          <h2 className="font-display text-6xl md:text-7xl lg:text-8xl font-light text-fin-text mb-6 leading-none">Ready to<br /><span className="text-gold-grad italic">Take Off?</span></h2>
          <p className="text-fin-muted text-lg mb-10 max-w-xl mx-auto">Join 50,000+ businesses already moving money smarter, faster, and further with FintechTemp1.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/features" className="px-9 py-4 rounded-full bg-fin-gold text-fin-bg font-bold text-sm hover:bg-fin-gold-light hover:shadow-2xl hover:shadow-fin-gold/30 hover:-translate-y-1 transition-all duration-200">Start Free — No Credit Card</Link>
            <Link to="/about" className="px-9 py-4 rounded-full border border-fin-gold/25 text-fin-text text-sm hover:border-fin-gold/50 hover:bg-fin-gold/5 transition-all duration-200">Learn About Us</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

// Helper component for the tick icon (used in hero)
function Tick() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M2 6.5l3 3 6-6" stroke="#00D4AA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
function ArrowRight({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}