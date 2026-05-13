import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'

const links = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const logoRef = useRef(null)
  const mobileMenuRef = useRef(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Animate logo on scroll
  useEffect(() => {
    if (logoRef.current) {
      gsap.to(logoRef.current, {
        scale: scrolled ? 0.92 : 1,
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }, [scrolled])

  // Animate mobile menu
  useEffect(() => {
    if (mobileMenuRef.current) {
      if (open) {
        gsap.fromTo(mobileMenuRef.current,
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
        )
        // Staggered animation for menu items
        gsap.fromTo('.mobile-nav-item',
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, stagger: 0.05, duration: 0.3, delay: 0.2 }
        )
      } else {
        gsap.to(mobileMenuRef.current, { opacity: 0, y: -20, duration: 0.2 })
      }
    }
  }, [open])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(7,8,15,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200,168,75,0.12)' : '1px solid transparent',
      }}
    >
      <div className="container-site flex items-center justify-between h-16 lg:h-18">
        {/* Logo with scale effect */}
        <Link
          ref={logoRef}
          to="/"
          className="flex items-center gap-3 group no-underline transition-transform duration-300 hover:scale-105"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
            style={{ background: 'linear-gradient(135deg,#C8A84B,#F0C040)' }}
          >
            <span style={{ fontFamily: 'Cormorant,serif', fontWeight: 700, fontSize: '1.15rem', color: '#07080F', lineHeight: 1 }}>F</span>
          </div>
          <div>
            <div style={{ fontFamily: 'Cormorant,serif', fontWeight: 600, fontSize: '1.05rem', color: '#F7F2EC', lineHeight: 1, letterSpacing: '-0.3px' }}>
              Fintech Temp1
            </div>
            <div style={{ fontSize: '0.58rem', color: '#4A5168', letterSpacing: '1.8px', textTransform: 'uppercase', lineHeight: 1.2 }}>
              Finance Platform
            </div>
          </div>
        </Link>

        {/* Desktop nav with animated underline */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => {
            const active = pathname === l.to
            return (
              <Link
                key={l.to}
                to={l.to}
                className="relative px-4 py-2 rounded-lg transition-all duration-300 no-underline hover:bg-white/5"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.875rem',
                  fontWeight: active ? 500 : 400,
                  color: active ? '#F7F2EC' : '#6B7280',
                }}
              >
                {l.label}
                {/* Animated underline */}
                <span
                  className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-px bg-gold transition-all duration-300 group-hover:w-4"
                  style={{ width: active ? '1rem' : 0, background: active ? 'linear-gradient(to right,transparent,#C8A84B,transparent)' : 'none' }}
                />
              </Link>
            )
          })}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#"
            className="relative group"
            style={{ fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#6B7280', textDecoration: 'none', transition: 'color .2s' }}
            onMouseOver={e => e.target.style.color = '#F7F2EC'}
            onMouseOut={e => e.target.style.color = '#6B7280'}
          >
            Sign In
            <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
          </a>
          <Link
            to="/features"
            className="btn-gold relative overflow-hidden group"
            style={{ padding: '0.625rem 1.25rem', fontSize: '0.825rem' }}
          >
            <span className="relative z-10">Get Started</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="relative z-10 ml-1 transition-transform duration-300 group-hover:translate-x-1">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </Link>
        </div>

        {/* Burger button */}
        <button
          className="md:hidden w-9 h-9 flex flex-col gap-1.5 items-center justify-center rounded-lg transition-all duration-300"
          onClick={() => setOpen(v => !v)}
          aria-label="Menu"
          style={{
            background: open ? 'rgba(200,168,75,0.15)' : 'transparent',
            border: '1px solid rgba(200,168,75,0.2)',
          }}
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: '#F7F2EC',
                transform: open
                  ? i === 0 ? 'rotate(45deg) translate(2px,2px)' : i === 2 ? 'rotate(-45deg) translate(2px,-2px)' : 'scaleX(0)'
                  : 'none',
                opacity: open && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu with GSAP animation */}
      <div
        ref={mobileMenuRef}
        className="md:hidden overflow-hidden transition-all duration-400"
        style={{
          maxHeight: open ? '320px' : '0',
          background: 'rgba(7,8,15,0.98)',
          backdropFilter: 'blur(24px)',
          borderTop: open ? '1px solid rgba(200,168,75,0.1)' : 'none',
        }}
      >
        <div className="container-site py-5 flex flex-col gap-1">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className="mobile-nav-item px-4 py-3 rounded-xl no-underline transition-all duration-200 hover:bg-white/5"
              style={{
                fontFamily: 'DM Sans',
                fontSize: '0.95rem',
                color: pathname === l.to ? '#C8A84B' : '#9BA3BB',
                background: pathname === l.to ? 'rgba(200,168,75,0.06)' : 'transparent',
              }}
            >
              {l.label}
            </Link>
          ))}
          <div style={{ height: '1px', background: 'rgba(200,168,75,0.1)', margin: '8px 0' }} />
          <Link to="/features" className="btn-gold mt-2 mobile-nav-item" style={{ width: '100%', textAlign: 'center' }}>
            Get Started Free
          </Link>
        </div>
      </div>
    </header>
  )
}