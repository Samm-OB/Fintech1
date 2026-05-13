import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Marquee from '../components/Marquee'

gsap.registerPlugin(ScrollTrigger)

// Helper components (same as in Home)
const Tick = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M2 6.5l3 3 6-6" stroke="#00D4AA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ArrowRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// Mission/vision cards data
const values = [
  {
    title: 'Radical Transparency',
    desc: 'We believe in open communication, clear pricing, and honest feedback. No hidden fees, no surprises.',
    icon: '🔍',
    color: '#C8A84B',
  },
  {
    title: 'Customer First',
    desc: 'Every decision starts with how it serves our users. We build tools that people actually love to use.',
    icon: '❤️',
    color: '#00D4AA',
  },
  {
    title: 'Innovation at Speed',
    desc: 'We move fast to bring the best financial technology to market, without compromising security or reliability.',
    icon: '⚡',
    color: '#8B8FFF',
  },
  {
    title: 'Global Mindset',
    desc: 'Finance knows no borders. Our platform is built for a world where money flows freely and instantly.',
    icon: '🌍',
    color: '#FF7B6B',
  },
  {
    title: 'Security First',
    desc: 'We protect your assets with bank-grade encryption, constant monitoring, and rigorous compliance.',
    icon: '🔒',
    color: '#7EC8E3',
  },
  {
    title: 'Sustainable Growth',
    desc: 'We build for the long term, balancing innovation with responsibility to create lasting value.',
    icon: '🌱',
    color: '#B4E096',
  },
]

const team = [
  { name: 'Alex Morgan', role: 'CEO & Co-founder', avatar: 'AM', bio: 'Former fintech executive with 15+ years in payments.', color: '#C8A84B' },
  { name: 'Jordan Lee', role: 'CTO', avatar: 'JL', bio: 'Architect of high‑scale financial systems, ex‑Google.', color: '#00D4AA' },
  { name: 'Taylor Chen', role: 'Head of Product', avatar: 'TC', bio: 'Product leader focused on user‑centric design.', color: '#8B8FFF' },
  { name: 'Casey Kim', role: 'Head of Engineering', avatar: 'CK', bio: 'Full‑stack engineer passionate about developer experience.', color: '#FF7B6B' },
  { name: 'Riley Smith', role: 'Head of Growth', avatar: 'RS', bio: 'Scaling fintech products across global markets.', color: '#7EC8E3' },
  { name: 'Morgan Williams', role: 'Head of Compliance', avatar: 'MW', bio: 'Regulatory expert ensuring we operate safely worldwide.', color: '#B4E096' },
]

export default function About() {
  const heroRef = useRef(null)
  const missionRef = useRef(null)
  const valuesRef = useRef(null)
  const teamRef = useRef(null)

  // Hero fade‑up animation
  useEffect(() => {
    gsap.fromTo(
      '.hero-content',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [])

  // Mission section fade‑up
  useEffect(() => {
    gsap.fromTo(
      '.mission-text',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        scrollTrigger: {
          trigger: missionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [])

  // Values cards stagger
  useEffect(() => {
    gsap.utils.toArray('.value-card').forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: i * 0.08,
          scrollTrigger: {
            trigger: valuesRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, [])

  // Team cards stagger
  useEffect(() => {
    gsap.utils.toArray('.team-card').forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          delay: i * 0.07,
          scrollTrigger: {
            trigger: teamRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, [])

  return (
    <main className="overflow-x-hidden">
      {/* ========== HERO ========== */}
      <section
        ref={heroRef}
        className="relative min-h-[70vh] flex items-center pt-28 pb-20 overflow-hidden grid-bg"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="orb w-[560px] h-[560px] bg-fin-teal/7 -top-32 -right-24 animate-pulse-glow" />
          <div className="orb w-[420px] h-[420px] bg-fin-gold/5 bottom-0 -left-20 animate-pulse-glow" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container-site relative z-10">
          <div className="hero-content max-w-3xl mx-auto text-center">
            <div className="eyebrow mb-6">Our Story</div>
            <h1 className="font-display display-xl mb-6" style={{ color: '#F7F2EC' }}>
              Building the future<br />
              of <span className="shimmer-text">global finance</span>
            </h1>
            <p className="body-lg text-fin-muted max-w-2xl mx-auto">
              We started Fintech Temp1 with a simple belief: moving money should be instant, borderless, and accessible to everyone.
              Today, we're proud to power millions of transactions for individuals and businesses worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* ========== MISSION SECTION ========== */}
      <section ref={missionRef} className="py-24 bg-fin-surface">
        <div className="container-site">
          <div className="mission-text max-w-4xl mx-auto text-center">
            <div className="gold-line mx-auto mb-8" />
            <h2 className="font-display display-md mb-6" style={{ color: '#F7F2EC' }}>
              Our mission is to <span className="text-gold-grad italic">democratize</span> financial access.
            </h2>
            <p className="body-lg text-fin-muted leading-relaxed">
              We believe that financial tools should empower people, not frustrate them.
              By combining cutting‑edge technology with a human‑centred approach,
              we're building a platform that makes managing money feel effortless.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-8">
              <div className="flex items-center gap-2">
                <Tick />
                <span className="text-fin-text">Trusted by 2M+ users</span>
              </div>
              <div className="flex items-center gap-2">
                <Tick />
                <span className="text-fin-text">150+ countries served</span>
              </div>
              <div className="flex items-center gap-2">
                <Tick />
                <span className="text-fin-text">99.99% platform uptime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== VALUES SECTION ========== */}
      <section ref={valuesRef} className="py-24 bg-fin-bg">
        <div className="container-site">
          <div className="text-center mb-16">
            <div className="eyebrow mb-4">What We Stand For</div>
            <h2 className="font-display display-md mb-5" style={{ color: '#F7F2EC' }}>
              Our core values
            </h2>
            <p className="body-lg text-fin-muted max-w-2xl mx-auto">
              These principles guide everything we do, from product decisions to how we treat our customers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val, idx) => (
              <div
                key={idx}
                className="value-card group relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2"
                style={{
                  background: 'linear-gradient(145deg, rgba(19,21,32,0.8), rgba(13,15,26,0.9))',
                  border: '1px solid rgba(200,168,75,0.12)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 30% 30%, ${val.color}20, transparent 70%)` }}
                />
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{val.icon}</div>
                  <h3 className="font-display text-xl mb-2" style={{ color: '#F7F2EC' }}>
                    {val.title}
                  </h3>
                  <p style={{ color: '#9BA3BB', fontSize: '0.875rem', lineHeight: 1.65 }}>
                    {val.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TEAM SECTION ========== */}
      <section ref={teamRef} className="py-24 bg-fin-surface">
        <div className="container-site">
          <div className="text-center mb-16">
            <div className="eyebrow mb-4">The People Behind the Platform</div>
            <h2 className="font-display display-md mb-5" style={{ color: '#F7F2EC' }}>
              Meet our team
            </h2>
            <p className="body-lg text-fin-muted max-w-2xl mx-auto">
              A diverse group of engineers, designers, and dreamers united by a shared mission.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="team-card text-center p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'rgba(13,15,26,0.6)',
                  border: '1px solid rgba(200,168,75,0.1)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <div
                  className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-2xl font-bold mb-4"
                  style={{ background: `${member.color}18`, color: member.color, border: `2px solid ${member.color}30` }}
                >
                  {member.avatar}
                </div>
                <h3 className="font-display text-xl mb-1" style={{ color: '#F7F2EC' }}>
                  {member.name}
                </h3>
                <div className="text-sm text-fin-gold mb-2">{member.role}</div>
                <p className="text-sm text-fin-muted">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STATS BANNER (like Home) ========== */}
      <div className="py-16 bg-fin-bg border-t border-fin-gold/10">
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="font-display text-3xl md:text-4xl text-gold-grad">2M+</div>
              <div className="text-sm text-fin-muted uppercase tracking-wide mt-2">Active Users</div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl text-gold-grad">150+</div>
              <div className="text-sm text-fin-muted uppercase tracking-wide mt-2">Countries</div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl text-gold-grad">$2.4B+</div>
              <div className="text-sm text-fin-muted uppercase tracking-wide mt-2">Volume Processed</div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl text-gold-grad">24/7</div>
              <div className="text-sm text-fin-muted uppercase tracking-wide mt-2">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* ========== CTA ========== */}
      <section className="py-28 bg-fin-surface relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="orb w-[500px] h-[500px] bg-fin-gold/7 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="container-site text-center relative z-10">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-display display-lg mb-6" style={{ color: '#F7F2EC' }}>
            Ready to join us?
          </h2>
          <p className="body-lg text-fin-muted max-w-xl mx-auto mb-10">
            Come be part of the financial revolution. Start building with Fintech Temp1 today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/features" className="btn-gold px-8 py-3">
              Get Started <ArrowRight size={14} />
            </Link>
            <Link to="/careers" className="btn-ghost px-8 py-3">
              View Careers
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}