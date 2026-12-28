'use client'
import Link from 'next/link'
import { ArrowRight, Brain, GraduationCap, Mic } from 'lucide-react'

const services = [
  { id:'mindset',   icon:<Brain size={22}/>,         title:'Personal Mentorship',           sub:'One-to-one coaching',   desc:'Get personal guidance, set clear goals, and build habits that help you move forward.', tag:'One to one' },
  { id:'academic',  icon:<GraduationCap size={22}/>, title:'Academic & Career Guidance',    sub:'Your next step',        desc:'Make confident choices about school, work, and the transition into your career.', tag:null },
  { id:'speaking',  icon:<Mic size={22}/>,           title:'Leadership & Communication',    sub:'Find your voice',       desc:'Build confidence speaking up, sharing ideas, and leading with purpose.', tag:null },
]

export default function ServicesPreview() {
  return (
    <section className="section" style={{ background:'var(--bg-1)' }}>
      <div className="wrap">
        {/* Header */}
        <div style={{ display:'flex', flexWrap:'wrap', alignItems:'flex-end', justifyContent:'space-between', gap:'1.5rem', marginBottom:'3rem' }}>
          <div>
            <p className="eyebrow">Our Services</p>
            <h2 className="h-serif" style={{ fontSize:'clamp(1.875rem,4vw,2.625rem)', fontWeight:700 }}>
              How we can{' '}
              <span className="grad-text">support you</span>
            </h2>
          </div>
          <Link href="/services" className="btn btn-ghost btn-sm" style={{ flexShrink:0 }}>
            Explore all services <ArrowRight size={13}/>
          </Link>
        </div>

        {/* Grid */}
        <div className="services-preview-grid" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(min(100%,280px),1fr))', gap:'1.125rem' }}>
          {services.map(s => (
            <a key={s.id} href={`https://wa.me/2349018053015?text=${encodeURIComponent(`Hello Coach Precious, I would like to book a session for ${s.title}.`)}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration:'none', display:'block' }}>
              <div className="card" style={{ padding:'1.75rem', height:'100%', display:'flex', flexDirection:'column', gap:'1rem', cursor:'pointer' }}>
                {/* Icon + badge row */}
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
                  <div style={{ width:'48px', height:'48px', borderRadius:'12px', background:'var(--gold-dim)', border:'1px solid rgba(201,162,75,0.2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--gold)', flexShrink:0 }}>
                    {s.icon}
                  </div>
                  {s.tag && <span className="badge">{s.tag}</span>}
                </div>
                {/* Text */}
                <div style={{ flex:1 }}>
                  <p style={{ fontSize:'0.65rem', fontWeight:600, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--txt-3)', marginBottom:'0.3rem' }}>{s.sub}</p>
                  <h3 style={{ fontFamily:'var(--font-serif)', fontSize:'1.0625rem', fontWeight:700, color:'var(--txt-1)', lineHeight:1.3, marginBottom:'0.625rem' }}>{s.title}</h3>
                  <p style={{ fontSize:'0.875rem', color:'var(--txt-2)', lineHeight:1.7 }}>{s.desc}</p>
                </div>
                {/* Arrow */}
                <div style={{ display:'flex', alignItems:'center', gap:'0.375rem', fontSize:'0.75rem', fontWeight:600, color:'var(--gold)', paddingTop:'0.75rem', borderTop:'1px solid var(--border)' }}>
                  Book a session <ArrowRight size={12}/>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <style>{`
        @media(max-width:640px){
          .services-preview-grid{grid-template-columns:minmax(0,1fr)!important;gap:.875rem!important}
          .services-preview-grid .card{padding:1.125rem!important}
        }
      `}</style>
    </section>
  )
}
