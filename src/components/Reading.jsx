import { useEffect, useMemo, useRef, useState } from 'react'
import { SPREADS, drawSpread } from '../data/tarot'
import TarotCard from './TarotCard'

const SHUFFLE_MS = 1250

export default function Reading() {
  const [spreadKey, setSpreadKey] = useState('three')
  const [question, setQuestion] = useState('')
  const [draws, setDraws] = useState(null)
  const [askedAbout, setAskedAbout] = useState('')
  const [shuffling, setShuffling] = useState(false)
  const [selected, setSelected] = useState(0)
  const resultRef = useRef(null)
  const timerRef = useRef(null)

  const spread = SPREADS[spreadKey]

  useEffect(() => () => clearTimeout(timerRef.current), [])

  function handleDraw() {
    if (shuffling) return
    setShuffling(true)
    setDraws(null)
    setSelected(0)
    setAskedAbout(question.trim())
    timerRef.current = setTimeout(() => {
      setDraws(drawSpread(spread.positions.length))
      setShuffling(false)
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }, SHUFFLE_MS)
  }

  const focus = draws?.[selected]
  const focusText = focus ? (focus.reversed ? focus.card.reversed : focus.card.upright) : ''

  const summary = useMemo(() => {
    if (!draws) return ''
    const names = draws.map((d) => d.card.name)
    if (names.length === 1) return `${names[0]} stands alone in this reading.`
    return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} sit together in this spread.`
  }, [draws])

  return (
    <section className="reading" id="reading">
      <div className="section-head">
        <span className="eyebrow">The Reading Table</span>
        <h2>Ask, then draw</h2>
        <p className="lede">
          Hold a real question in mind — the specific one, not the polite version. The deck is
          shuffled fresh for every draw, and cards may arrive reversed.
        </p>
      </div>

      <div className="panel">
        <div className="spreads" role="radiogroup" aria-label="Choose a spread">
          {Object.values(SPREADS).map((s) => (
            <button
              key={s.key}
              type="button"
              role="radio"
              aria-checked={spreadKey === s.key}
              className={`spread ${spreadKey === s.key ? 'is-on' : ''}`}
              onClick={() => setSpreadKey(s.key)}
            >
              <span className="spread__count">{s.positions.length}</span>
              <span className="spread__body">
                <strong>{s.name}</strong>
                <em>{s.tagline}</em>
              </span>
            </button>
          ))}
        </div>

        <div className="ask">
          <label htmlFor="question">Your question <span>(optional)</span></label>
          <div className="ask__row">
            <input
              id="question"
              type="text"
              value={question}
              maxLength={140}
              placeholder="Should I take the offer, or wait for the right one?"
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleDraw()}
            />
            <button type="button" className="btn btn--gold" onClick={handleDraw} disabled={shuffling}>
              {shuffling ? 'Shuffling…' : `Draw ${spread.positions.length} card${spread.positions.length > 1 ? 's' : ''}`}
            </button>
          </div>
        </div>
      </div>

      <div className="stage" ref={resultRef}>
        {shuffling && (
          <div className="shuffling">
            <div className="shuffling__deck">
              <span /><span /><span />
            </div>
            <p>Shuffling the deck…</p>
          </div>
        )}

        {!shuffling && !draws && (
          <p className="stage__empty">Your cards will appear here.</p>
        )}

        {!shuffling && draws && (
          <>
            {askedAbout && <p className="asked">“{askedAbout}”</p>}
            <div className={`spread-grid spread-grid--${spreadKey}`}>
              {draws.map((draw, i) => (
                <TarotCard
                  key={`${draw.card.id}-${i}`}
                  draw={draw}
                  index={i}
                  position={spread.positions[i]}
                  onSelect={setSelected}
                  active={selected === i}
                />
              ))}
            </div>

            {focus && (
              <article className="interpretation" key={`${focus.card.id}-${selected}`}>
                <header>
                  <span className="interpretation__pos">{spread.positions[selected].label}</span>
                  <h3>
                    {focus.card.name}
                    {focus.reversed && <span className="tag">reversed</span>}
                  </h3>
                  <ul className="keywords">
                    {focus.card.keywords.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                </header>
                <p className="interpretation__essence">{focus.card.essence}</p>
                <p className="interpretation__body">{focusText}</p>
                {draws.length > 1 && (
                  <p className="interpretation__foot">
                    {summary} Select any card above to read its place in the spread.
                  </p>
                )}
              </article>
            )}

            <button type="button" className="btn btn--ghost redraw" onClick={handleDraw}>
              Draw again
            </button>
          </>
        )}
      </div>
    </section>
  )
}
