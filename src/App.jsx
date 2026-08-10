import Starfield from './components/Starfield'
import Reading from './components/Reading'
import Reveal from './components/Reveal'

const PURPOSE = [
  {
    glyph: '☾',
    title: 'A mirror, not a crystal ball',
    body: 'Tarot does not predict. It gives a set of images vivid enough that your own thinking becomes visible — the thing you already suspected, finally in words you can look at.',
  },
  {
    glyph: '✧',
    title: 'Better questions than answers',
    body: 'The value of a card is the question it forces. Every reading here ends with something to consider rather than a verdict handed down, because the decision was always going to be yours.',
  },
  {
    glyph: '◎',
    title: 'A pause you can schedule',
    body: 'Three minutes of deliberate stillness with one question in mind. That is most of the practice. The cards are simply what keeps you sitting there long enough to hear yourself.',
  },
]

const STEPS = [
  { n: '01', title: 'Settle', body: 'Put the question in plain language. Specific beats profound.' },
  { n: '02', title: 'Choose a spread', body: 'One card for focus, three for an arc, five for a decision.' },
  { n: '03', title: 'Draw', body: 'The deck shuffles fresh; cards may land upright or reversed.' },
  { n: '04', title: 'Sit with it', body: 'Read the card that resists you first. That is usually the one.' },
]

export default function App() {
  return (
    <>
      <Starfield />

      <header className="nav">
        <a className="brand" href="#top">
          <span className="brand__mark">✦</span>
          <span className="brand__text">
            Celestial <em>Tarot</em>
          </span>
        </a>
        <nav>
          <a href="#purpose">Purpose</a>
          <a href="#how">How it works</a>
          <a href="#reading" className="nav__cta">
            Begin a reading
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__orbit" aria-hidden="true">
            <span className="orbit orbit--1" />
            <span className="orbit orbit--2" />
            <span className="orbit orbit--3" />
            <span className="orbit__moon" />
          </div>

          <Reveal className="hero__copy">
            <span className="eyebrow">Since the first person looked up</span>
            <h1>
              Readings under
              <br />
              an <em>open sky</em>
            </h1>
            <p className="lede">
              A quiet, modern tarot practice. Twenty-two Major Arcana, shuffled honestly, read as
              what they actually are — a way of asking yourself a better question.
            </p>
            <div className="hero__actions">
              <a className="btn btn--gold" href="#reading">
                Draw your cards
              </a>
              <a className="btn btn--ghost" href="#purpose">
                Why tarot works
              </a>
            </div>
            <dl className="hero__stats">
              <div>
                <dt>22</dt>
                <dd>Major Arcana</dd>
              </div>
              <div>
                <dt>3</dt>
                <dd>Spreads</dd>
              </div>
              <div>
                <dt>44</dt>
                <dd>Interpretations</dd>
              </div>
            </dl>
          </Reveal>
        </section>

        <section className="purpose" id="purpose">
          <Reveal className="section-head">
            <span className="eyebrow">Our Purpose</span>
            <h2>What this is for</h2>
            <p className="lede">
              We are not in the fortune business. Celestial Tarot exists to give you a structured
              moment of reflection — one question, a few images, and enough quiet to think clearly
              about something that matters.
            </p>
          </Reveal>

          <div className="purpose__grid">
            {PURPOSE.map((p, i) => (
              <Reveal key={p.title} className="pcard" delay={i * 110}>
                <span className="pcard__glyph" aria-hidden="true">
                  {p.glyph}
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="creed" delay={120}>
            <p>
              “The cards hold no power over your life. They hold your attention long enough for you
              to admit what you already know.”
            </p>
          </Reveal>
        </section>

        <section className="how" id="how">
          <Reveal className="section-head">
            <span className="eyebrow">The Practice</span>
            <h2>How a reading works</h2>
          </Reveal>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.n} className="step" delay={i * 90}>
                <span className="step__n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <Reveal>
          <Reading />
        </Reveal>
      </main>

      <footer className="foot">
        <div className="foot__inner">
          <span className="brand__mark">✦</span>
          <p>
            Celestial Tarot — for reflection and entertainment. Nothing here replaces medical,
            legal, or financial advice.
          </p>
          <span className="foot__note">Built with React</span>
        </div>
      </footer>
    </>
  )
}
