'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="public-hero" aria-label="SCSI Academy mentorship">
      <div className="wrap public-hero-layout">
        <div className="public-hero-copy">
          <p className="eyebrow anim-up">Student Counseling Services International</p>
          <h1 className="h-serif anim-up d1">
            Build a life that <em>moves.</em>
          </h1>
          <p className="public-hero-description anim-up d2">
            One-to-one guidance and practical tools to help students and young
            leaders find direction, build confidence, and make progress.
          </p>
          <div className="public-hero-actions anim-up d3">
            <a
              href={`https://wa.me/2349018053015?text=${encodeURIComponent('Hello Coach Precious, I would like to ask about one-to-one mentorship and guidance.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Ask about mentorship <ArrowRight size={16} />
            </a>
            <Link href="/services" className="btn btn-ghost">
              Explore services
            </Link>
          </div>
          <p className="public-hero-note">
            Personal guidance <span aria-hidden="true">·</span> Practical next steps
          </p>
        </div>
      </div>
    </section>
  )
}
