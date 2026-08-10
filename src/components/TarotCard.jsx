import { useEffect, useState } from 'react'

function CardBack() {
  return (
    <svg viewBox="0 0 200 320" className="card__art" role="presentation">
      <defs>
        <linearGradient id="backGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#241c47" />
          <stop offset="55%" stopColor="#160f31" />
          <stop offset="100%" stopColor="#2a1a4d" />
        </linearGradient>
      </defs>
      <rect width="200" height="320" fill="url(#backGrad)" />
      <rect x="10" y="10" width="180" height="300" fill="none" stroke="rgba(226,193,120,.45)" strokeWidth="1" />
      <rect x="16" y="16" width="168" height="288" fill="none" stroke="rgba(226,193,120,.2)" strokeWidth=".5" />
      <g stroke="rgba(226,193,120,.55)" fill="none" strokeWidth="1">
        <circle cx="100" cy="160" r="46" />
        <circle cx="100" cy="160" r="30" strokeOpacity=".5" />
        <circle cx="100" cy="160" r="60" strokeOpacity=".25" />
      </g>
      <g fill="rgba(226,193,120,.8)">
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180
          return (
            <circle key={deg} cx={100 + Math.cos(rad) * 60} cy={160 + Math.sin(rad) * 60} r="2.4" />
          )
        })}
      </g>
      <text
        x="100"
        y="172"
        textAnchor="middle"
        fill="rgba(240,214,155,.92)"
        fontSize="30"
        fontFamily="Cormorant Garamond, serif"
      >
        ✧
      </text>
    </svg>
  )
}

function CardFace({ card, reversed }) {
  return (
    <svg viewBox="0 0 200 320" className="card__art" role="presentation">
      <defs>
        <radialGradient id={`faceGrad-${card.id}`} cx="50%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#2c2359" />
          <stop offset="100%" stopColor="#120c28" />
        </radialGradient>
      </defs>
      <rect width="200" height="320" fill={`url(#faceGrad-${card.id})`} />
      <rect x="9" y="9" width="182" height="302" fill="none" stroke="rgba(226,193,120,.5)" strokeWidth="1" />
      <g transform={reversed ? 'rotate(180 100 148)' : undefined}>
        <circle cx="100" cy="148" r="52" fill="none" stroke="rgba(226,193,120,.28)" strokeWidth="1" />
        <circle cx="100" cy="148" r="38" fill="rgba(226,193,120,.05)" />
        <text
          x="100"
          y="167"
          textAnchor="middle"
          fill="rgba(243,222,171,.95)"
          fontSize="46"
          fontFamily="Cormorant Garamond, serif"
        >
          {card.glyph}
        </text>
      </g>
      <text
        x="100"
        y="42"
        textAnchor="middle"
        fill="rgba(226,193,120,.75)"
        fontSize="13"
        letterSpacing="3"
        fontFamily="Inter, sans-serif"
      >
        {card.numeral}
      </text>
      <text
        x="100"
        y="252"
        textAnchor="middle"
        fill="rgba(245,240,255,.94)"
        fontSize="18"
        fontFamily="Cormorant Garamond, serif"
      >
        {card.name}
      </text>
      <line x1="60" y1="266" x2="140" y2="266" stroke="rgba(226,193,120,.35)" strokeWidth=".75" />
      <text
        x="100"
        y="288"
        textAnchor="middle"
        fill="rgba(200,190,230,.7)"
        fontSize="10"
        letterSpacing="2"
        fontFamily="Inter, sans-serif"
      >
        {reversed ? 'REVERSED' : 'UPRIGHT'}
      </text>
    </svg>
  )
}

export default function TarotCard({ draw, position, index, onSelect, active }) {
  const [flipped, setFlipped] = useState(false)

  // Stagger the reveal so the spread turns over one card at a time.
  useEffect(() => {
    setFlipped(false)
    const t = setTimeout(() => setFlipped(true), 420 + index * 260)
    return () => clearTimeout(t)
  }, [draw, index])

  const { card, reversed } = draw

  return (
    <div className="slot" style={{ '--i': index }}>
      <div className="slot__label">
        <span className="slot__name">{position.label}</span>
        <span className="slot__hint">{position.hint}</span>
      </div>

      <button
        type="button"
        className={`card ${flipped ? 'is-flipped' : ''} ${active ? 'is-active' : ''}`}
        onClick={() => flipped && onSelect(index)}
        aria-label={
          flipped
            ? `${card.name}${reversed ? ', reversed' : ''} — read interpretation`
            : 'Card turning over'
        }
      >
        <span className="card__inner">
          <span className="card__side card__side--back">
            <CardBack />
          </span>
          <span className="card__side card__side--face">
            <CardFace card={card} reversed={reversed} />
          </span>
        </span>
      </button>

      <p className={`slot__essence ${flipped ? 'is-visible' : ''}`}>
        {reversed ? `${card.name}, reversed` : card.name}
      </p>
    </div>
  )
}
