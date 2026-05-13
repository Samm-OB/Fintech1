// src/components/Footer.jsx
import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const cols = {
  Platform: [
    { label: 'Payments', to: '/features' },
    { label: 'Savings & Yield', to: '/features' },
    { label: 'Investments', to: '/features' },
    { label: 'Cards', to: '/features' },
    { label: 'Business Tools', to: '/features' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Careers', to: '/' },
    { label: 'Press', to: '/' },
    { label: 'Blog', to: '/' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/' },
    { label: 'Terms of Service', to: '/' },
    { label: 'Cookie Policy', to: '/' },
    { label: 'Licenses', to: '/' },
  ],
}

export default function Footer() {
  const footerRef = useRef(null)

  useEffect(() => {
    // Fade‑up animation for the entire footer when it enters viewport
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [])

  return (
    <footer
      ref={footerRef}
      style={{ background: '#0A0B12', borderTop: '1px solid rgba(200,168,75,0.07)' }}
    >
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2 max-w-xs">
            <Link to="/" className="flex items-center gap-3 mb-5 no-underline group">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                   style={{ background: 'linear-gradient(135deg,#C8A84B,#F0C040)' }}>
                <span style={{ fontFamily: 'Cormorant,serif', fontWeight: 700, fontSize: '1.25rem', color: '#07080F' }}>F</span>
              </div>
              <span style={{ fontFamily: 'Cormorant,serif', fontWeight: 600, fontSize: '1.1rem', color: '#F7F2EC' }}>Fintech Temp1</span>
            </Link>
            <p style={{ color: '#4A5168', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              One unified platform for payments, savings, investments, and global transfers. Built for everyone.
            </p>
            <div className="flex gap-3">
              {[
                { label: 'X', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.259 5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                { label: 'LI', path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
              ].map(s => (
                <a
                  key={s.label}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-lg"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                  onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(200,168,75,0.4)'}
                  onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(cols).map(([title, items]) => (
            <div key={title}>
              <div
                style={{
                  fontFamily: 'DM Sans',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#C8A84B',
                  marginBottom: '1rem',
                }}
              >
                {title}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {items.map(item => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="group relative inline-block no-underline transition-colors duration-200"
                      style={{ fontFamily: 'DM Sans', fontSize: '0.875rem', color: '#4A5168' }}
                      onMouseOver={e => e.target.style.color = '#9BA3BB'}
                      onMouseOut={e => e.target.style.color = '#4A5168'}
                    >
                      {item.label}
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Gold divider */}
        <div className="gold-line mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p style={{ fontFamily: 'DM Sans', fontSize: '0.8rem', color: '#2A2D3E' }}>
            © {new Date().getFullYear()} Fintech Temp1. All rights reserved. Not a bank — financial services provided by licensed partners.
          </p>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full animate-pulse"
               style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.15)' }}>
            <span className="w-2 h-2 rounded-full bg-teal" style={{ boxShadow: '0 0 6px rgba(0,212,170,0.7)' }} />
            <span style={{ fontFamily: 'DM Sans', fontSize: '0.72rem', color: '#00D4AA', letterSpacing: '0.05em' }}>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}