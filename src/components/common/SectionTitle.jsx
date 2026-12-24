import React from 'react'

export default function SectionTitle({ eyebrow, title, link, href }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span className="section-marker" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {link && <a className="text-link" href={href}>{link} →</a>}
    </div>
  )
}
