'use client'
import { useEffect } from 'react'
import { Target, Layers, Globe } from 'lucide-react'

const pillars = [
  { icon: <Target size={20}/>, title: 'Start with your goals', body: 'We listen to what matters to you and help you work out what is getting in the way.' },
  { icon: <Layers size={20}/>, title: 'Make a practical plan', body: 'Together, we turn your goals into clear steps you can take in everyday life.' },
  { icon: <Globe size={20}/>,  title: 'Keep growing', body: 'Get steady support as you build confidence, skills, and direction for what comes next.' },
]

export default function PhilosophySection() {
  useEffect(() => {
    const els = document.querySelectorAll('.sr')
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('sr-visible'); io.unobserve(e.target) } })
    }, { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="section hero-grid philosophy-section" style={{ background: 'var(--bg-0)' }}>
      <div className="wrap">
        <div className="philosophy-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,440px), 1fr))', gap: '4rem', alignItems: 'center' }}>

          {/* Left */}
          <div className="philosophy-copy">
            <p className="eyebrow sr">How mentorship works</p>
            <h2 className="h-serif sr delay-1" style={{ fontSize: 'clamp(1.875rem,4vw,2.625rem)', fontWeight: 700, marginBottom: '1.25rem' }}>
              Guidance for your <span className="grad-text">next step</span>
            </h2>
            <p className="sr delay-2" style={{ color: 'var(--txt-2)', fontSize: '1rem', lineHeight: 1.85, marginBottom: '1.75rem' }}>
              School, work, and life can make it hard to know what to do next. SCSI Academy gives students and young leaders a supportive place to think things through, set useful goals, and make progress at their own pace.
            </p>

            <div className="sr delay-3 grad-border philosophy-quote" style={{ padding: '1.75rem', background: 'var(--bg-2)', borderRadius: 'var(--radius-xl)' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.0625rem', fontStyle: 'italic', lineHeight: 1.8, color: 'var(--txt-1)', marginBottom: '1.25rem' }}>
                "Good mentorship helps you understand where you are, decide where you want to go, and take the next step with confidence."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', overflow: 'hidden', border: '1px solid rgba(201,162,75,0.35)', background: 'var(--gold-dim)', flexShrink: 0 }}>
                  <img
                    src="/coach-photo.jpg"
                    alt="Eze Tochukwu Precious, Founder of SCSI Academy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 18%' }}
                  />
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.875rem' }}>Eze Tochukwu Precious</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--gold)', letterSpacing: '0.08em' }}>Founder, SCSI Academy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: pillars */}
          <div className="philosophy-pillars" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {pillars.map((p, i) => (
              <div key={p.title} className={`sr delay-${i + 1}`} style={{ display: 'flex', gap: '1.125rem', padding: '1.5rem', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', transition: 'all 0.25s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.background = 'var(--bg-3)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg-2)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--gold-dim)', border: '1px solid rgba(201,162,75,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', flexShrink: 0 }}>
                  {p.icon}
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 700, color: 'var(--txt-1)', marginBottom: '0.375rem' }}>{p.title}</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--txt-2)', lineHeight: 1.7 }}>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:767px){
          .philosophy-grid{grid-template-columns:minmax(0,1fr)!important;gap:2rem!important}
          .philosophy-copy h2{font-size:clamp(1.75rem,7vw,2.25rem)!important;line-height:1.2!important}
          .philosophy-quote{padding:1.25rem!important}
          .philosophy-pillars{gap:.75rem!important}
          .philosophy-pillars > div{padding:1rem!important;gap:.875rem!important}
          .philosophy-pillars h4{font-size:.95rem!important}
          .philosophy-pillars p{font-size:.82rem!important}
        }
      `}</style>
    </section>
  )
}
