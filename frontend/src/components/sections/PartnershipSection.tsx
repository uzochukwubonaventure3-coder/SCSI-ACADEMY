'use client'

import { ArrowRight, Building2, GraduationCap, HeartHandshake, Users } from 'lucide-react'

const partners = [
  { icon: <GraduationCap size={22} />, title: 'Schools & universities', body: 'Student mentoring, leadership workshops and campus programs.' },
  { icon: <Building2 size={22} />, title: 'Organizations & institutions', body: 'Training partnerships for teams, youth groups and professionals.' },
  { icon: <HeartHandshake size={22} />, title: 'Community & NGOs', body: 'Co-created outreach, counseling initiatives and social impact programs.' },
]

export default function PartnershipSection() {
  return (
    <section className="section" style={{ background: 'var(--bg-1)' }}>
      <div className="wrap">
        <div className="partnership-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'clamp(2.5rem, 7vw, 6rem)', alignItems: 'center' }}>
          <div>
            <p className="eyebrow">Partner with SCSI</p>
            <h2 className="h-serif" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', lineHeight: 1.12, fontWeight: 700, marginBottom: '1.25rem' }}>
              Build meaningful impact <span className="grad-text">together.</span>
            </h2>
            <p style={{ color: 'var(--txt-2)', lineHeight: 1.85, maxWidth: '560px', marginBottom: '1.75rem' }}>
              We collaborate with schools, organizations and communities to deliver practical counseling, leadership development and outreach that reaches people where it matters.
            </p>
            <a href={`https://wa.me/2349018053015?text=${encodeURIComponent('Hello Coach Precious, I would like to discuss a partnership or outreach opportunity with SCSI Academy.')}`} target="_blank" rel="noopener noreferrer" className="btn btn-gold" style={{ width:'100%', justifyContent:'center', maxWidth:'260px' }}>
              Discuss a partnership <ArrowRight size={15} />
            </a>
          </div>

          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {partners.map(partner => (
              <div key={partner.title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.25rem', background: 'var(--bg-0)', border: '1px solid var(--border)', borderRadius: '8px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '8px', background: 'var(--gold-dim)', color: 'var(--gold)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  {partner.icon}
                </div>
                <div>
                  <h3 className="h-serif" style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{partner.title}</h3>
                  <p style={{ color: 'var(--txt-2)', fontSize: '0.875rem', lineHeight: 1.65 }}>{partner.body}</p>
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', color: 'var(--txt-3)', fontSize: '0.78rem', marginTop: '0.25rem' }}>
              <Users size={14} color="var(--gold)" /> Open to strategic and community partnerships
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:640px){
          .partnership-grid{grid-template-columns:minmax(0,1fr)!important;gap:1.5rem!important}
          .partnership-grid > div{min-width:0!important;width:100%!important}
          .partnership-grid h2{font-size:1.75rem!important;line-height:1.12!important;overflow-wrap:anywhere}
          .partnership-grid p{max-width:100%!important}
          .partnership-grid [style*="display: grid"]{min-width:0!important}
        }
      `}</style>
    </section>
  )
}
