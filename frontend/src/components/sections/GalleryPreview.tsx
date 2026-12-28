'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function GalleryPreview() {
  return (
    <section className="section community-preview" style={{ background: 'var(--bg-0)' }}>
      <div className="wrap">
        <div className="community-preview-card">
          <div className="community-preview-image">
            <img
              src="/WhatsApp Image 2026-12-17 at 19.12.52 (1).jpeg"
              alt="SCSI mentors standing with a school outreach team and students"
              loading="lazy"
            />
          </div>
          <div className="community-preview-copy">
            <p className="eyebrow">Our community</p>
            <h2 className="h-serif">See mentorship in action</h2>
            <p>
              Explore moments from our student sessions, school visits, and
              community outreach in the photo gallery.
            </p>
          </div>
          <Link href="/gallery" className="btn btn-gold">
            See more photos <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <style>{`
        .community-preview-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: clamp(1.25rem, 4vw, 2rem);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          background: var(--bg-1);
        }
        .community-preview-image {
          width: clamp(180px, 26vw, 280px);
          height: clamp(150px, 16vw, 180px);
          flex: 0 0 auto;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          background: var(--bg-2);
        }
        .community-preview-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }
        .community-preview-copy { min-width: 0; flex: 1; }
        .community-preview-copy .eyebrow { margin-bottom: 0.4rem; }
        .community-preview-copy h2 {
          margin-bottom: 0.4rem;
          font-size: clamp(1.35rem, 3vw, 1.875rem);
          line-height: 1.25;
        }
        .community-preview-copy > p:last-child {
          max-width: 600px;
          color: var(--txt-2);
          font-size: 0.9rem;
          line-height: 1.7;
        }
        .community-preview-card > .btn { flex: 0 0 auto; min-height: 46px; }
        @media (max-width: 640px) {
          .community-preview-card {
            align-items: flex-start;
            flex-direction: column;
            gap: 1rem;
          }
          .community-preview-image {
            width: 100%;
            height: clamp(190px, 58vw, 280px);
          }
          .community-preview-card > .btn { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  )
}
