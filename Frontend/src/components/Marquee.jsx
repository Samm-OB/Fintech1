// src/components/Marquee.jsx
import React, { useRef, useEffect } from 'react'

export default function Marquee({ items, reverse = false, className = '', speed = 30 }) {
  const trackRef = useRef(null)

  // Adjust animation speed dynamically (faster for fewer items, slower for many)
  const computedSpeed = speed || Math.max(20, items.length * 2.5)

  useEffect(() => {
    // Optional: touch handling for mobile – allows dragging to pause/resume
    const track = trackRef.current
    if (!track) return

    let startX, startTransform, isDragging = false

    const onTouchStart = (e) => {
      startX = e.touches[0].clientX
      startTransform = getComputedStyle(track).transform
      track.style.animationPlayState = 'paused'
      isDragging = true
    }

    const onTouchMove = (e) => {
      if (!isDragging) return
      const dx = e.touches[0].clientX - startX
      // optional: update transform manually while dragging
      track.style.transform = `translateX(${dx}px)`
    }

    const onTouchEnd = () => {
      isDragging = false
      track.style.transform = ''
      track.style.animationPlayState = ''
    }

    track.addEventListener('touchstart', onTouchStart)
    track.addEventListener('touchmove', onTouchMove)
    track.addEventListener('touchend', onTouchEnd)

    return () => {
      track.removeEventListener('touchstart', onTouchStart)
      track.removeEventListener('touchmove', onTouchMove)
      track.removeEventListener('touchend', onTouchEnd)
    }
  }, [])

  return (
    <div className={`marquee-wrapper overflow-hidden ${className}`}>
      <div
        ref={trackRef}
        className="marquee-track flex gap-4"
        style={{
          animation: `marquee-${reverse ? 'right' : 'left'} ${computedSpeed}s linear infinite`,
          width: 'max-content',
        }}
      >
        {/* Duplicate items for seamless loop */}
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center px-6 py-2 shrink-0">
            {typeof item === 'string' ? (
              <span className="text-sm font-medium tracking-wide uppercase text-slate-400 whitespace-nowrap select-none">
                {item}
              </span>
            ) : (
              item
            )}
          </div>
        ))}
      </div>

      <style jsx>{`
        .marquee-wrapper {
          position: relative;
          width: 100%;
        }
        .marquee-track {
          display: flex;
          will-change: transform;
        }
        .marquee-wrapper:hover .marquee-track {
          animation-play-state: paused;
        }
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}