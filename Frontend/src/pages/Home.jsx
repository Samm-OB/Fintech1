import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useScrollReveal from '../hooks/useScrollReveal'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

/* ── Icons ── */
const ArrowRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const Tick = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M2 6.5l3 3 6-6" stroke="#00D4AA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

/* ── Review Data (mixing text and video) ── */
const REVIEWS = [
  { type: 'text', quote: "I've been using it for quite sometime and the app been really good to use.", name: 'Ashton Myvett', avatar: 'AM', color: '#C8A84B' },
  { type: 'text', quote: "It's now super easy and convenient to spend your crypto directly from your wallet.", name: 'HardyJamel', avatar: 'HJ', color: '#00D4AA' },
  {
    type: 'video',
    poster: '/assets/review-poster-1.avif',
    src: '/assets/review-video-1.mp4',
    name: 'Crypto Enthusiast',
    role: 'User'
  },
  { type: 'text', quote: "process sign up and use with apple pay is seamless. best is can connect to external wallet", name: 'ericlaiys', avatar: 'EL', color: '#8B8FFF' },
  { type: 'text', quote: "Oobit is a very helpful app, with the wallet that can transfer my crypto to real-world money faster!", name: 'Morgan_R399', avatar: 'MR', color: '#FF7B6B' },
  { type: 'text', quote: "I was impressed with how easy was the initial install and wallet connection.", name: 'Mikeyxz', avatar: 'MK', color: '#7EC8E3' },
  {
    type: 'video',
    poster: '/assets/review-poster-2.avif',
    src: '/assets/review-video-2.mp4',
    name: 'Trader Joe',
    role: 'User'
  },
  // Add more as needed
]

/* ── Animated Counter (unchanged) ── */
function Counter({ end, prefix = '', suffix = '', decimals = 0 }) {
  const [val, setVal] = useState(0)
  const [ref, vis] = useScrollReveal({ threshold: 0.3 })
  const started = useRef(false)
  useEffect(() => {
    if (!vis || started.current) return
    started.current = true
    let cur = 0; const step = end / (1800 / 16)
    const t = setInterval(() => {
      cur += step
      if (cur >= end) { setVal(end); clearInterval(t) } else { setVal(cur) }
    }, 16)
    return () => clearInterval(t)
  }, [vis, end])
  const display = decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString()
  return <span ref={ref}>{prefix}{display}{suffix}</span>
}

/* ── Hero Dashboard Mockup (unchanged) ── */
function HeroDashboard() {
  const [bars, setBars] = useState(false)
  useEffect(() => { const t = setTimeout(() => setBars(true), 1400); return () => clearTimeout(t) }, [])
  const data = [32, 55, 41, 70, 58, 83, 65, 90, 74, 88]

  return (
    <div className="relative flex items-center justify-center py-8">
      {/* Ambient glow */}
      <div className="absolute w-80 h-80 rounded-full blur-3xl pointer-events-none"
           style={{ background: 'conic-gradient(from 30deg, rgba(200,168,75,0.12), rgba(0,212,170,0.08), rgba(200,168,75,0.12))', animation: 'spin 25s linear infinite' }} />

      {/* Main card */}
      <div className="relative z-10 animate-float rounded-2xl p-6 w-72"
           style={{ background: 'linear-gradient(145deg,rgba(19,21,32,0.96),rgba(26,29,46,0.92))', border: '1px solid rgba(200,168,75,0.22)', backdropFilter: 'blur(20px)', boxShadow: '0 30px 70px rgba(0,0,0,0.65), 0 0 0 1px rgba(200,168,75,0.08)' }}>
        {/* Card chip */}
        <div className="flex items-center justify-between mb-5">
          <div className="w-10 h-7 rounded" style={{ background: 'linear-gradient(135deg,#C8A84B,#F0C040)' }} />
          <span style={{ fontFamily: 'Courier New,monospace', fontSize: '0.72rem', color: '#4A5168', letterSpacing: '2px' }}>•••• 4291</span>
        </div>
        {/* Balance */}
        <div style={{ fontFamily: 'Cormorant,serif', fontSize: '2rem', color: '#F7F2EC', fontWeight: 300, letterSpacing: '-0.5px', lineHeight: 1 }}>
          $24,891<span style={{ fontSize: '1.2rem', color: '#9BA3BB' }}>.50</span>
        </div>
        <div style={{ fontSize: '0.7rem', color: '#4A5168', textTransform: 'uppercase', letterSpacing: '1.2px', marginTop: '3px', marginBottom: '16px' }}>Total Balance</div>
        {/* Chart bars */}
        <div className="flex items-end gap-1" style={{ height: 48 }}>
          {data.map((h, i) => (
            <div key={i} className="flex-1 rounded-sm"
                 style={{ height: bars ? `${h}%` : '4px', transition: `height 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 55}ms`, background: i >= 7 ? 'linear-gradient(to top,#00D4AA,rgba(0,212,170,0.25))' : 'rgba(255,255,255,0.06)' }} />
          ))}
        </div>
        {/* Change */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <span style={{ color: '#00D4AA', fontSize: '0.85rem', fontWeight: 600 }}>↑ 12.4%</span>
            <span style={{ color: '#4A5168', fontSize: '0.72rem' }}>this month</span>
          </div>
          <span className="px-2 py-0.5 rounded" style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.2)', color: '#00D4AA', fontSize: '0.6rem', letterSpacing: '0.8px' }}>LIVE</span>
        </div>
      </div>

      {/* Floating: Transaction */}
      <div className="absolute -bottom-8 -left-10 z-20 glass-card-static rounded-xl p-3 w-52"
           style={{ animation: 'float 8s ease-in-out 1.5s infinite' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0"
               style={{ background: 'rgba(0,212,170,0.15)', color: '#00D4AA' }}>↑</div>
          <div className="flex-1 min-w-0">
            <div style={{ fontSize: '0.78rem', color: '#F7F2EC', fontWeight: 500 }}>Sent to Lagos</div>
            <div style={{ fontSize: '0.7rem', color: '#4A5168' }}>USD → NGN</div>
          </div>
          <div style={{ fontSize: '0.82rem', color: '#00D4AA', fontWeight: 600, flexShrink: 0 }}>$1,200</div>
        </div>
      </div>

      {/* Floating: Portfolio */}
      <div className="absolute -top-6 -right-8 z-20 glass-card-static rounded-xl p-4"
           style={{ animation: 'float 7s ease-in-out 0.8s infinite' }}>
        <div style={{ fontSize: '0.65rem', color: '#4A5168', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '3px' }}>Portfolio</div>
        <div style={{ fontFamily: 'Cormorant,serif', fontSize: '1.8rem', color: '#F7F2EC', lineHeight: 1 }}>+24.8%</div>
        <div style={{ fontSize: '0.65rem', color: '#00D4AA', marginTop: '2px' }}>All time</div>
      </div>
    </div>
  )
}

/* ── Data ── */
const STATS_BAR = [
  { v: '$2.4T+',    l: 'Volume Processed' },
  { v: '150+',      l: 'Countries' },
  { v: '2M+',       l: 'Active Users' },
  { v: '99.99%',    l: 'Uptime' },
  { v: '8M+',       l: 'Daily Transactions' },
  { v: '500+',      l: 'Integrations' },
  { v: '4.9★',      l: 'App Rating' },
  { v: '<2s',       l: 'Settlement Time' },
]

const FEATURES = [
  { icon: '→', tag: 'Payments', color: '#00D4AA', title: 'Instant Global Payments', desc: 'Send money across 150+ countries in seconds. Real-time settlement, zero hidden fees, 40+ deposit methods.' },
  { icon: '◎', tag: 'Wealth',   color: '#C8A84B', title: 'Smart Savings & Yield', desc: 'AI-optimised savings accounts earning up to 6.5% APY. Automated rules that build wealth while you sleep.' },
  { icon: '◇', tag: 'Invest',   color: '#8B8FFF', title: 'Global Investments', desc: 'Stocks, ETFs, crypto, and commodities — diversify from one dashboard with real-time market intelligence.' },
  { icon: '□', tag: 'Cards',    color: '#FF7B6B', title: 'Virtual & Physical Cards', desc: 'Spend anywhere with cards accepted at 80M+ merchants. Real-time controls and instant cashback rewards.' },
  { icon: '≡', tag: 'Business', color: '#7EC8E3', title: 'Business Tools', desc: 'Invoicing, payroll, multi-currency accounts, and expense management — built for teams of every size.' },
  { icon: '✦', tag: 'AI',       color: '#B4E096', title: 'AI Financial Insights', desc: 'Predictive spending alerts, personalised portfolio analysis, and goal tracking powered by machine learning.' },
]

const STEPS = [
  { n: '01', title: 'Create Account', body: 'Sign up in under 2 minutes. Streamlined KYC gets you verified and ready to transact in the same session.' },
  { n: '02', title: 'Connect & Fund', body: 'Link your existing bank or fund directly via 40+ methods. Wire, card, crypto — we speak every currency.' },
  { n: '03', title: 'Move & Grow', body: 'Send, save, invest, and spend from one powerful dashboard. Your financial life, finally unified.' },
]

const TESTIMONIALS = [
  { q: 'Fintech Temp1 transformed our cross-border payroll. What took 3 days now happens in under 30 seconds.', name: 'Sarah Chen', role: 'CFO, TechNova Global', av: 'SC', c: '#C8A84B' },
  { q: 'The savings automation returned more yield in Q1 than our traditional bank delivered all year.', name: 'Marcus Williams', role: 'Founder, Meridian Labs', av: 'MW', c: '#8B8FFF' },
  { q: 'Finally a platform that speaks modern finance. Cross-border transfers feel domestic.', name: 'Amara Osei', role: 'Head of Finance, Pulse Africa', av: 'AO', c: '#00D4AA' },
  { q: "We migrated our entire treasury in a weekend. The API documentation is some of the best I've read.", name: 'Diego Herrera', role: 'CTO, FinBridge', av: 'DH', c: '#FF7B6B' },
  { q: 'The AI flagged three suspicious transactions before our compliance team noticed anything.', name: 'Yuki Tanaka', role: 'VP Finance, Orbital Co.', av: 'YT', c: '#7EC8E3' },
  { q: 'Our investors were wowed by the real-time treasury dashboard. It looks and feels enterprise-grade.', name: 'Priya Sharma', role: 'CEO, Nuvari Payments', av: 'PS', c: '#B4E096' },
]

/* ── Review Card Component (handles text & video) ── */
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
              video.play().catch(e => console.log('Autoplay prevented:', e))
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
            <svg className="icon-play w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            <svg className="icon-pause w-5 h-5 text-white hidden" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
            </svg>
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-bold">
            {review.name[0]}
          </div>
          <div>
            <div className="text-sm font-medium text-fin-text">{review.name}</div>
            <div className="text-xs text-fin-muted">{review.role}</div>
          </div>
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
        <div>
          <div style={{ fontSize: '0.8rem', color: '#F7F2EC', fontWeight: 500 }}>{review.name}</div>
          <div style={{ fontSize: '0.7rem', color: '#4A5168' }}>User</div>
        </div>
      </div>
    </div>
  )
}

/* ── Main Component ── */
export default function Home() {
  const [featRef, featVis] = useScrollReveal()
  const [statsRef, statsVis] = useScrollReveal()
  const [stepsRef, stepsVis] = useScrollReveal()
  const [testRef, testVis] = useScrollReveal()
  const [ctaRef, ctaVis] = useScrollReveal()

  // Refs for hero split-screen
  const heroRevealRef = useRef(null)
  const heroContentRef = useRef(null)
  const heroParallaxElements = useRef([])

  // Hero split-screen effect
  useEffect(() => {
    if (!heroRevealRef.current) return

    const element = heroRevealRef.current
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
      {
        y: '0%',
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top top',
          end: `+=${scrollDistance}`,
          scrub: true
        }
      }
    )

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: 'top top',
        end: `+=${scrollDistance}`,
        scrub: true,
        pin: true
      }
    })

    tl.fromTo(heroBox,
      {
        clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%, 0 50%, 100% 50%, 100% 100%, 0 100%)'
      },
      {
        clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%, 0 100%, 100% 100%, 100% 100%, 0 100%)',
        duration: 0.4,
        ease: 'power4.inOut'
      }
    )

    tl.fromTo(splitItems[0], { y: '0%' }, { y: '-30%', ease: 'power3.inOut' }, 0)
    tl.fromTo(splitItems[1], { y: '0%' }, { y: '30%', ease: 'power3.inOut' }, 0)

    // Parallax for floating elements
    const parallaxElements = heroParallaxElements.current
    if (parallaxElements.length) {
      parallaxElements.forEach((el, idx) => {
        const speed = idx === 0 ? 15 : idx === 1 ? 13 : idx === 2 ? 6 : idx === 3 ? 23 : 5
        gsap.to(el, {
          yPercent: (speed - 1) * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top top',
            end: `+=${scrollDistance * 2}`,
            scrub: true
          }
        })
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  // Additional scroll-triggered animations for other sections
  useEffect(() => {
    // Feature cards stagger
    gsap.utils.toArray('.feature-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.08,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    // Step cards stagger
    gsap.utils.toArray('.step-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: i * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    // Stats counters (already handled by useScrollReveal + Counter)
  }, [])

  return (
    <main>
      {/* ========== SPLIT-SCREEN HERO ========== */}
      <section ref={heroRevealRef} className="hero-reveal">
        <div className="hero-reveal__header">
          <div className="hero-reveal_split">
            <div className="hero-reveal_split_item">
              <h1 className="hero-reveal__title">Finance,<br/>Reimagined</h1>
            </div>
            <div className="hero-reveal_split_item">
              <h1 className="hero-reveal__title">for All.</h1>
            </div>
          </div>
        </div>

        <div ref={heroContentRef} className="hero-reveal__content">
          <div className="hero-reveal__content-inner">
            <div className="relative min-h-screen flex flex-col justify-center py-20">
              <div className="container-site grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
                       style={{ background: 'rgba(200,168,75,0.08)', border: '1px solid rgba(200,168,75,0.18)' }}>
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full animate-pulse-dot"
                            style={{ background: '#00D4AA', opacity: 0.75 }} />
                      <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: '#00D4AA' }} />
                    </span>
                    <span style={{ fontFamily: 'DM Sans', fontSize: '0.8rem', fontWeight: 500, color: '#C8A84B' }}>
                      Now active in 150+ countries
                    </span>
                  </div>

                  <h1 className="font-display display-xl" style={{ color: '#F7F2EC' }}>
                    Finance,<br/>
                    <span className="shimmer-text">Reimagined</span><br/>
                    for All.
                  </h1>

                  <p className="body-lg max-w-lg mt-6" style={{ color: '#9BA3BB' }}>
                    One unified platform for payments, savings, investments, and global transfers.
                    Built for individuals and businesses ready to move at the speed of now.
                  </p>

                  <div className="flex flex-wrap gap-4 mt-10">
                    <Link to="/features" className="btn-gold">
                      Start for Free <ArrowRight size={14} />
                    </Link>
                    <Link to="/about" className="btn-ghost">Explore Platform</Link>
                  </div>

                  <div className="flex flex-wrap gap-6 mt-10">
                    {['SOC 2 Certified', 'ISO 27001', 'FDIC Insured'].map(b => (
                      <span key={b} className="flex items-center gap-2" style={{ fontSize: '0.8rem', color: '#4A5168' }}>
                        <Tick />{b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="hidden lg:block">
                  <HeroDashboard />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Parallax floating elements (abstract shapes) */}
        <div ref={el => heroParallaxElements.current[0] = el} className="hero-reveal__parallax hero-reveal__parallax-book" style={{ position: 'absolute', left: '-200px', top: '-400px' }}>
          <div className="w-24 h-24 rounded-2xl bg-gold/20 blur-sm" />
        </div>
        <div ref={el => heroParallaxElements.current[1] = el} className="hero-reveal__parallax hero-reveal__parallax-clock" style={{ position: 'absolute', left: '-100px', top: '-400px' }}>
          <div className="w-20 h-20 rounded-full bg-gold/10 blur-md" />
        </div>
        <div ref={el => heroParallaxElements.current[2] = el} className="hero-reveal__parallax hero-reveal__parallax-alice" style={{ position: 'absolute', top: '-500px', left: '200px' }}>
          <div className="w-32 h-32 rounded-full bg-teal/10 blur-xl" />
        </div>
        <div ref={el => heroParallaxElements.current[3] = el} className="hero-reveal__parallax hero-reveal__parallax-kattle" style={{ position: 'absolute', left: '500px', top: '-300px' }}>
          <div className="w-28 h-28 bg-gold/15 rounded-full blur-2xl" />
        </div>
        <div ref={el => heroParallaxElements.current[4] = el} className="hero-reveal__parallax hero-reveal__parallax-card" style={{ position: 'absolute', left: '400px', top: '-400px' }}>
          <div className="w-40 h-24 rounded-xl bg-white/5 backdrop-blur border border-gold/20" />
        </div>
      </section>

      {/* Stats bar marquee */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: 'rgba(13,15,26,0.6)', backdropFilter: 'blur(8px)' }}>
        <div className="marquee-wrap py-4">
          <div className="marquee-track marquee-track-left flex items-center">
            {[...STATS_BAR, ...STATS_BAR].map((s, i) => (
              <div key={i} className="flex items-center gap-2 px-8 whitespace-nowrap flex-shrink-0">
                <span style={{ fontFamily: 'Cormorant,serif', fontSize: '1.05rem', fontWeight: 600, color: '#C8A84B' }}>{s.v}</span>
                <span style={{ fontSize: '0.78rem', color: '#4A5168' }}>{s.l}</span>
                <span style={{ color: '#2A2D3E', marginLeft: '8px', fontSize: '0.5rem' }}>◆</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features section with modern cards */}
      <section ref={featRef} className="py-28 lg:py-36">
        <div className="container-site">
          <div className={`max-w-2xl mb-16 reveal ${featVis ? 'visible' : ''}`}>
            <div className="eyebrow mb-4">What We Offer</div>
            <h2 className="font-display display-md mb-5" style={{ color: '#F7F2EC' }}>
              Everything you need,<br/>nothing you don't.
            </h2>
            <p className="body-lg" style={{ color: '#9BA3BB', maxWidth: '480px' }}>
              From day-to-day spending to long-term wealth building — our platform adapts to every stage of your financial journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="feature-card group relative rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                style={{
                  background: 'linear-gradient(145deg, rgba(19,21,32,0.8), rgba(13,15,26,0.9))',
                  border: '1px solid rgba(200,168,75,0.12)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                     style={{ background: `radial-gradient(circle at 30% 30%, ${f.color}20, transparent 70%)` }} />
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all duration-300 group-hover:scale-110"
                         style={{ background: `${f.color}18`, border: `1px solid ${f.color}30`, color: f.color }}>
                      {f.icon}
                    </div>
                    <span className="tag text-xs px-3 py-1 rounded-full" style={{ background: `${f.color}10`, color: f.color, border: `1px solid ${f.color}20` }}>
                      {f.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-xl mb-2" style={{ color: '#F7F2EC' }}>{f.title}</h3>
                  <p style={{ color: '#9BA3BB', fontSize: '0.875rem', lineHeight: 1.65 }}>{f.desc}</p>
                  <div className="flex items-center gap-1.5 mt-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0"
                       style={{ color: f.color, fontSize: '0.8rem', fontWeight: 500 }}>
                    Learn more <ArrowRight size={12} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section (unchanged but keep counters) */}
      <section ref={statsRef} className="py-24 relative overflow-hidden"
               style={{ background: 'linear-gradient(180deg,#0D0F1A 0%,#131520 100%)' }}>
        <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
        <div className="container-site relative z-10">
          <div className={`text-center mb-16 reveal ${statsVis ? 'visible' : ''}`}>
            <h2 className="font-display display-md" style={{ color: '#F7F2EC' }}>
              Trusted at{' '}
              <span className="shimmer-text">global scale.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
            {[
              { end: 2400, pre: '$', suf: 'B+', label: 'Volume Processed', dec: 0 },
              { end: 150,  pre: '',  suf: '+',  label: 'Countries Served',  dec: 0 },
              { end: 2,    pre: '',  suf: 'M+', label: 'Active Users',      dec: 0 },
              { end: 99,   pre: '',  suf: '.99%', label: 'Platform Uptime',  dec: 0 },
            ].map((s, i) => (
              <div key={i} className={`text-center reveal delay-${i + 1} ${statsVis ? 'visible' : ''}`}>
                <div className="font-display shimmer-text" style={{ fontSize: 'clamp(2.8rem,5vw,4.5rem)', lineHeight: 1 }}>
                  <Counter end={s.end} prefix={s.pre} suffix={s.suf} decimals={s.dec} />
                </div>
                <div style={{ color: '#4A5168', fontSize: '0.85rem', letterSpacing: '0.3px', marginTop: '6px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section with staggered cards */}
      <section ref={stepsRef} className="py-28 lg:py-36">
        <div className="container-site">
          <div className={`text-center max-w-2xl mx-auto mb-20 reveal ${stepsVis ? 'visible' : ''}`}>
            <div className="eyebrow mb-4">Get Started</div>
            <h2 className="font-display display-md mb-5" style={{ color: '#F7F2EC' }}>
              Up and running<br/>in 3 simple steps.
            </h2>
            <p className="body-lg" style={{ color: '#9BA3BB' }}>
              No complex onboarding. No weeks of integration. Just a clear path from signup to your first transaction.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
            <div className="hidden lg:block absolute top-16 left-[28%] right-[28%] h-px"
                 style={{ background: 'linear-gradient(to right,transparent,rgba(200,168,75,0.25),rgba(200,168,75,0.25),transparent)' }} />
            {STEPS.map((s, i) => (
              <div key={i} className="step-card text-center p-8 rounded-2xl transition-all duration-400 group"
                   style={{ background: 'rgba(13,15,26,0.6)', border: '1px solid rgba(200,168,75,0.07)' }}
                   onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(200,168,75,0.2)'}
                   onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(200,168,75,0.07)'}>
                <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center font-display text-2xl transition-all duration-300 group-hover:scale-110"
                     style={{ background: 'rgba(200,168,75,0.08)', border: '1px solid rgba(200,168,75,0.22)', color: '#C8A84B' }}>
                  {s.n}
                </div>
                <h3 className="font-display text-2xl mb-3" style={{ color: '#F7F2EC' }}>{s.title}</h3>
                <p style={{ color: '#9BA3BB', fontSize: '0.9rem', lineHeight: 1.65 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: REVIEW MARQUEE SECTION (like Oobit) */}
      <section className="py-24 overflow-hidden" style={{ background: 'rgba(13,15,26,0.5)' }}>
        <div className="container-site text-center mb-14">
          <div className="eyebrow mb-4">Built for everyday money</div>
          <h2 className="font-display display-md" style={{ color: '#F7F2EC' }}>See how people pay, send, and move money with Fintech Temp1 in real life.</h2>
        </div>

        {/* Row 1 – left scrolling */}
        <div className="marquee-row is-top">
          <div className="marquee-track" data-marquee-ready="true">
            {[...REVIEWS, ...REVIEWS].slice(0, 12).map((review, idx) => (
              <ReviewCard key={idx} review={review} />
            ))}
          </div>
        </div>

        {/* Row 2 – right scrolling (reverse direction) */}
        <div className="marquee-row is-bottom mt-4">
          <div className="marquee-track" data-marquee-ready="true">
            {[...REVIEWS, ...REVIEWS].slice(6, 18).map((review, idx) => (
              <ReviewCard key={idx} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (original marquee) – keep as fallback, but could be removed if review section replaces it */}
      <section ref={testRef} className="py-24 overflow-hidden" style={{ background: 'rgba(13,15,26,0.5)' }}>
        <div className={`container-site text-center mb-14 reveal ${testVis ? 'visible' : ''}`}>
          <div className="eyebrow mb-4">Social Proof</div>
          <h2 className="font-display display-md" style={{ color: '#F7F2EC' }}>Loved by thousands.</h2>
        </div>
        <div className="marquee-wrap mb-4">
          <div className="marquee-track marquee-track-left">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <div key={i} className="mx-3 glass-card rounded-2xl p-5 flex-shrink-0" style={{ width: '320px' }}>
                <p style={{ color: '#9BA3BB', fontSize: '0.85rem', lineHeight: 1.65, marginBottom: '14px' }}>"{t.q}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                       style={{ background: `${t.c}18`, color: t.c, border: `1px solid ${t.c}28` }}>
                    {t.av}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#F7F2EC', fontWeight: 500 }}>{t.name}</div>
                    <div style={{ fontSize: '0.7rem', color: '#4A5168' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="marquee-wrap">
          <div className="marquee-track marquee-track-right">
            {[...TESTIMONIALS.slice(3), ...TESTIMONIALS, ...TESTIMONIALS.slice(0, 3)].map((t, i) => (
              <div key={i} className="mx-3 glass-card rounded-2xl p-5 flex-shrink-0" style={{ width: '320px' }}>
                <p style={{ color: '#9BA3BB', fontSize: '0.85rem', lineHeight: 1.65, marginBottom: '14px' }}>"{t.q}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                       style={{ background: `${t.c}18`, color: t.c, border: `1px solid ${t.c}28` }}>
                    {t.av}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#F7F2EC', fontWeight: 500 }}>{t.name}</div>
                    <div style={{ fontSize: '0.7rem', color: '#4A5168' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-32 lg:py-40 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%,rgba(200,168,75,0.06) 0%,transparent 70%)' }} />
          <div className="absolute inset-0 grid-bg opacity-40" />
        </div>
        <div className={`container-site text-center relative z-10 reveal ${ctaVis ? 'visible' : ''}`}>
          <div className="eyebrow mb-6">Ready to Begin</div>
          <h2 className="font-display display-xl mb-6" style={{ color: '#F7F2EC' }}>
            Your money should<br/>
            <span className="shimmer-text">work harder.</span>
          </h2>
          <p className="body-lg mx-auto mb-10" style={{ color: '#9BA3BB', maxWidth: '480px' }}>
            Join over 2 million people who've upgraded their financial future with Fintech Temp1.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/features" className="btn-gold" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
              Start for Free <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn-ghost" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
              Learn Our Story
            </Link>
          </div>
          <p className="mt-8" style={{ fontSize: '0.78rem', color: '#2A2D3E' }}>
            No credit card required · Free forever plan · Cancel anytime
          </p>
        </div>
      </section>
    </main>
  )
}