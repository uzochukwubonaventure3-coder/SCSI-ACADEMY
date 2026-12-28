'use client'
import { useState, useEffect } from 'react'

export default function WhatsAppButton() {
  const [pulse, setPulse] = useState(true)

  useEffect(() => {
    const p = setTimeout(() => setPulse(false), 7000)
    return () => clearTimeout(p)
  }, [])

  return (
    <>
      <a
        href={`https://wa.me/2349018053015?text=${encodeURIComponent('Hello Coach Precious, I would like help choosing the right mentorship or coaching support for me.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="wa-button"
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          zIndex: 1000,
          width: '60px',
          height: '60px',
          minWidth: '60px',
          minHeight: '60px',
          borderRadius: '50%',
          background: '#25D366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(37,211,102,0.45)',
          transition: 'transform 0.25s ease, box-shadow 0.25s ease, opacity 0.4s ease',
          opacity: 1,
          transform: 'scale(1)',
          textDecoration: 'none',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(37,211,102,0.6)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)';    e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.45)' }}
      >
        {/* Pulse ring */}
        {pulse && (
          <span style={{ position: 'absolute', inset: '-4px', borderRadius: '50%', border: '2px solid rgba(37,211,102,0.5)', animation: 'waPulse 1.5s ease-out infinite' }} />
        )}
        {/* WhatsApp SVG */}
        <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
      {/* Tooltip */}
      {pulse && (
        <div className="wa-tooltip" style={{ position: 'fixed', bottom: '5rem', right: '1.25rem', zIndex: 998, background: 'rgba(8,5,6,0.92)', border: '1px solid rgba(37,211,102,0.25)', borderRadius: '8px', padding: '0.5rem 0.875rem', fontSize: '0.75rem', color: '#F0E6D0', fontWeight: 500, whiteSpace: 'nowrap', opacity: pulse ? 1 : 0, transition: 'opacity 1.5s ease', pointerEvents: 'none' }}>
          💬 Chat with Coach Precious
        </div>
      )}
      <style>{`
        @keyframes waPulse { 0%{transform:scale(1);opacity:1} 100%{transform:scale(1.6);opacity:0} }
        @media(max-width:767px){
          .wa-button{width:60px!important;height:60px!important;min-width:60px!important;min-height:60px!important;right:max(1rem,env(safe-area-inset-right))!important;bottom:max(1rem,env(safe-area-inset-bottom))!important}
          .wa-button svg{width:26px!important;height:26px!important}
          .wa-tooltip{display:none!important}
        }
        .wa-button:focus-visible{outline:3px solid white;outline-offset:4px}
        @media(prefers-reduced-motion:reduce){.wa-button{transition:none!important}.wa-button span{animation:none!important}}
      `}</style>
    </>
  )
}
