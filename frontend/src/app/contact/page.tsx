'use client'

import { ArrowRight, Briefcase, GraduationCap, HeartHandshake, MessageCircle, Users } from 'lucide-react'

const options = [
  {
    title: 'Mindset & personal growth',
    description: 'Build clarity, discipline and a stronger mindset.',
    icon: <Users size={22} />,
    message: 'Hello SCSI Academy, I would like to book a mindset and personal growth session.',
  },
  {
    title: 'Career & academic guidance',
    description: 'Get direction for school, career and professional growth.',
    icon: <GraduationCap size={22} />,
    message: 'Hello SCSI Academy, I would like to book a career and academic guidance session.',
  },
  {
    title: 'Partnership or outreach',
    description: 'Discuss a school, organization or community partnership.',
    icon: <HeartHandshake size={22} />,
    message: 'Hello SCSI Academy, I would like to discuss a partnership or outreach opportunity.',
  },
  {
    title: 'Speaking or workshop',
    description: 'Invite SCSI Academy to speak or lead a group program.',
    icon: <Briefcase size={22} />,
    message: 'Hello SCSI Academy, I would like to discuss a speaking or workshop booking.',
  },
]

export default function ContactPage() {
  return (
    <>
      <section className="page-top contact-page-top">
        <div className="wrap">
          <p className="eyebrow">Contact SCSI</p>
          <h1 className="h-serif" style={{ fontSize:'clamp(2rem,5vw,3.25rem)', fontWeight:700, lineHeight:1.08, maxWidth:'700px', marginBottom:'0.875rem' }}>
            Book a session <span className="grad-text">on WhatsApp</span>
          </h1>
          <p style={{ color:'var(--txt-2)', fontSize:'1rem', lineHeight:1.75, maxWidth:'540px' }}>
            Choose what you need help with. WhatsApp opens with a ready message for a quick conversation.
          </p>
        </div>
      </section>

      <section className="section contact-options-section" style={{ background:'var(--bg-0)' }}>
        <div className="wrap contact-options-wrap">
          <div className="contact-options-grid">
            {options.map(option => {
              const href = `https://wa.me/2349018053015?text=${encodeURIComponent(option.message)}`
              return (
                <a
                  key={option.title}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-option"
                >
                  <div className="contact-option-icon">{option.icon}</div>
                  <div className="contact-option-copy">
                    <h2>{option.title}</h2>
                    <p>{option.description}</p>
                  </div>
                  <ArrowRight size={16} className="contact-option-arrow" />
                </a>
              )
            })}
          </div>

          <aside className="contact-direct-card">
            <div className="contact-direct-icon">
              <MessageCircle size={24} />
            </div>
            <div>
              <p className="fl">Chat directly</p>
              <h2>Not sure what to choose?</h2>
              <p>Send a simple WhatsApp message and tell us what you want to work on.</p>
            </div>
            <a
              href={`https://wa.me/2349018053015?text=${encodeURIComponent('Hello Coach Precious, I am not sure which service is right for me. Please help me choose the best next step.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
              style={{ justifyContent:'center', width:'100%', marginTop:'1.25rem' }}
            >
              Start WhatsApp chat <ArrowRight size={15} />
            </a>
          </aside>
        </div>
      </section>

      <style>{`
        .contact-page-top{padding-top:7.5rem;padding-bottom:3rem}
        .contact-options-wrap{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:1.25rem;align-items:start}
        .contact-options-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.75rem}
        .contact-option{min-height:150px;padding:1.25rem;display:grid;grid-template-columns:44px minmax(0,1fr) 20px;gap:.875rem;align-items:start;background:var(--bg-2);border:1px solid var(--border);border-radius:8px;text-decoration:none;transition:transform .2s,border-color .2s,background .2s}
        .contact-option:hover{transform:translateY(-3px);border-color:var(--border-hover);background:var(--bg-3)}
        .contact-option-icon,.contact-direct-icon{width:44px;height:44px;border-radius:8px;background:var(--gold-dim);border:1px solid rgba(201,162,75,.22);display:grid;place-items:center;color:var(--gold);flex-shrink:0}
        .contact-option-copy h2{font-family:var(--font-serif);font-size:1rem;line-height:1.25;margin-bottom:.375rem;color:var(--txt-1)}
        .contact-option-copy p{font-size:.82rem;line-height:1.55;color:var(--txt-2)}
        .contact-option-arrow{color:var(--gold);margin-top:.25rem}
        .contact-direct-card{padding:1.25rem;background:var(--bg-2);border:1px solid var(--border);border-radius:8px}
        .contact-direct-icon{margin-bottom:1rem}
        .contact-direct-card h2{font-family:var(--font-serif);font-size:1.125rem;margin:.25rem 0 .5rem}
        .contact-direct-card>div>p:last-child{font-size:.82rem;color:var(--txt-2);line-height:1.65}
        @media(max-width:767px){
          .contact-page-top{padding-top:6.25rem;padding-bottom:1.75rem}
          .contact-options-section{padding-top:2rem!important;padding-bottom:3rem!important}
          .contact-options-wrap{grid-template-columns:1fr!important}
          .contact-options-grid{grid-template-columns:1fr!important;gap:.625rem}
          .contact-option{min-height:112px;padding:1rem;grid-template-columns:40px minmax(0,1fr) 18px}
          .contact-option-icon{width:40px;height:40px}
          .contact-option-copy h2{font-size:.95rem}
          .contact-option-copy p{font-size:.78rem}
          .contact-direct-card{margin-top:.25rem}
        }
      `}</style>
    </>
  )
}
