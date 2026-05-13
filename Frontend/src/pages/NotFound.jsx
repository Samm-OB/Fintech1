import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

const ArrowRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function NotFound() {
  useEffect(() => {
    gsap.fromTo(
      '.notfound-content',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    )
    gsap.fromTo(
      '.notfound-404',
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, delay: 0.2, ease: 'backOut(0.6)' }
    )
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center pt-20 pb-20 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb w-[560px] h-[560px] bg-fin-teal/7 -top-32 -right-24 animate-pulse-glow" />
        <div className="orb w-[420px] h-[420px] bg-fin-gold/5 bottom-0 -left-20 animate-pulse-glow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container-site text-center relative z-10">
        <div className="notfound-content max-w-2xl mx-auto">
          <div className="notfound-404 font-display text-[12rem] md:text-[16rem] font-bold leading-none text-gold-grad mb-6">
            404
          </div>
          <h1 className="font-display text-4xl md:text-5xl mb-4" style={{ color: '#F7F2EC' }}>
            Page not found
          </h1>
          <p className="body-lg text-fin-muted mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/" className="btn-gold inline-flex items-center gap-2">
            Back to Home <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  )
}