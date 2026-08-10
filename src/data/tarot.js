// The 22 Major Arcana. Each card carries an upright and reversed reading,
// a one-line essence used on the card face, and a glyph drawn in the art frame.
export const DECK = [
  {
    id: 0,
    name: 'The Fool',
    numeral: '0',
    glyph: '✦',
    essence: 'A beginning with nothing to lose',
    keywords: ['beginnings', 'faith', 'open road'],
    upright:
      'Something in you is ready to move before it feels ready. The Fool blesses the unproven step — the job you are underqualified for, the conversation you have rehearsed too long. You are not being reckless; you are being early.',
    reversed:
      'Hesitation has become its own decision. Either the leap is genuinely mistimed, or you are gathering information as a way of never starting. Ask honestly which one this is.',
  },
  {
    id: 1,
    name: 'The Magician',
    numeral: 'I',
    glyph: '☿',
    essence: 'Everything you need is already on the table',
    keywords: ['will', 'craft', 'resource'],
    upright:
      'The materials are in your hands — skill, contacts, timing. This is a card about focus rather than acquisition. Stop preparing to be capable and use what you already are.',
    reversed:
      'Power scattered across too many directions, or talent used to persuade rather than to build. Narrow the aim before you spend more of yourself.',
  },
  {
    id: 2,
    name: 'The High Priestess',
    numeral: 'II',
    glyph: '☾',
    essence: 'The answer arrives in silence, not argument',
    keywords: ['intuition', 'patience', 'inner knowing'],
    upright:
      'You already know. The knowledge simply has not found language yet. Resist the urge to force clarity through discussion — this one clarifies in stillness.',
    reversed:
      'You are talking over your own instinct, or trusting a voice outside you more than the one inside. Take the question somewhere quiet before you answer it.',
  },
  {
    id: 3,
    name: 'The Empress',
    numeral: 'III',
    glyph: '♀',
    essence: 'Growth that asks to be tended, not rushed',
    keywords: ['abundance', 'nurture', 'creation'],
    upright:
      'Something is fertile — a project, a relationship, a version of yourself. The Empress asks for care over speed. Feed it, protect it, and let it take the time growth actually takes.',
    reversed:
      'Care that has curdled into over-giving or smothering. You may be nurturing everyone but the one thing that was yours to grow.',
  },
  {
    id: 4,
    name: 'The Emperor',
    numeral: 'IV',
    glyph: '♂',
    essence: 'Structure is a form of freedom',
    keywords: ['order', 'authority', 'boundaries'],
    upright:
      'The chaos here is answered by structure, not more effort. Set the boundary, write the plan, name who decides. Discipline is not the opposite of your freedom — it is what protects it.',
    reversed:
      'Rigidity, or an authority — yours or someone else’s — that has stopped serving anyone. Control is being mistaken for leadership.',
  },
  {
    id: 5,
    name: 'The Hierophant',
    numeral: 'V',
    glyph: '⛭',
    essence: 'The old way exists for a reason — or it doesn’t',
    keywords: ['tradition', 'mentorship', 'belonging'],
    upright:
      'There is wisdom in the established path here: a mentor, an institution, a method that has been tested. You do not have to invent everything yourself.',
    reversed:
      'A convention you have outgrown. The rule you are obeying may belong to someone else’s life. Question it before you inherit it further.',
  },
  {
    id: 6,
    name: 'The Lovers',
    numeral: 'VI',
    glyph: '⚭',
    essence: 'A choice about what you value most',
    keywords: ['union', 'values', 'decision'],
    upright:
      'More than romance — this is alignment. Two things are being joined, or one path chosen over another, and the decision reveals what you actually value. Choose in the direction of your integrity.',
    reversed:
      'Values in conflict, or a bond held together by habit. Something here has been decided by default rather than by choice.',
  },
  {
    id: 7,
    name: 'The Chariot',
    numeral: 'VII',
    glyph: '⚔',
    essence: 'Momentum, held with both hands',
    keywords: ['drive', 'direction', 'victory'],
    upright:
      'You have the force to get there. The task is steering — holding opposing energies together long enough to arrive. Keep your eyes on the destination and refuse the detours.',
    reversed:
      'Motion without direction, or a will pushing against itself. Speed will not fix a heading problem.',
  },
  {
    id: 8,
    name: 'Strength',
    numeral: 'VIII',
    glyph: '∞',
    essence: 'Gentleness is the stronger grip',
    keywords: ['courage', 'patience', 'compassion'],
    upright:
      'The situation yields to steadiness rather than force. Meet the difficult thing — the fear, the person, the impulse — with patience. You are more resilient than the moment suggests.',
    reversed:
      'Self-doubt disguised as realism, or force applied where softness was needed. Return to your own kindness first.',
  },
  {
    id: 9,
    name: 'The Hermit',
    numeral: 'IX',
    glyph: '✧',
    essence: 'Step back far enough to see the shape',
    keywords: ['solitude', 'search', 'clarity'],
    upright:
      'Withdraw on purpose. Distance is not avoidance here — it is the only vantage from which this becomes legible. Carry your own light and go slowly.',
    reversed:
      'Isolation that has stopped producing insight. You have been alone with this long enough; the next answer comes from company.',
  },
  {
    id: 10,
    name: 'Wheel of Fortune',
    numeral: 'X',
    glyph: '☸',
    essence: 'The turn you did not schedule',
    keywords: ['cycles', 'change', 'timing'],
    upright:
      'A shift is arriving from outside your control. Fortune moves in cycles, and this one is turning toward you. Meet it with flexibility rather than a plan.',
    reversed:
      'Resistance to an inevitable change, or a cycle repeating because its lesson has not been taken. Notice the pattern before it comes around again.',
  },
  {
    id: 11,
    name: 'Justice',
    numeral: 'XI',
    glyph: '⚖',
    essence: 'Cause, meeting its effect',
    keywords: ['truth', 'balance', 'accountability'],
    upright:
      'Things are being weighed honestly. Whatever you set in motion is arriving. Tell the truth — especially the inconvenient part — and the outcome will be fair.',
    reversed:
      'An imbalance being tolerated, or accountability avoided. Someone is carrying more of the weight than they agreed to.',
  },
  {
    id: 12,
    name: 'The Hanged Man',
    numeral: 'XII',
    glyph: '⧖',
    essence: 'Suspension as a kind of progress',
    keywords: ['pause', 'perspective', 'surrender'],
    upright:
      'The pause is the work. Nothing is asked of you but a change of view — releasing the outcome you were gripping. What looks like stalling is a reorientation.',
    reversed:
      'Stalling that has lost its purpose, or a sacrifice made for no one’s benefit. Come down from the tree.',
  },
  {
    id: 13,
    name: 'Death',
    numeral: 'XIII',
    glyph: '⊘',
    essence: 'An ending that clears the ground',
    keywords: ['transition', 'release', 'renewal'],
    upright:
      'Rarely literal, always real: something is genuinely over. The kindest act is to let it finish. What comes next cannot arrive while you keep the old form on life support.',
    reversed:
      'Clinging to what has already ended. The fear of the gap is keeping you in a room that closed some time ago.',
  },
  {
    id: 14,
    name: 'Temperance',
    numeral: 'XIV',
    glyph: '⚗',
    essence: 'The right proportion, found slowly',
    keywords: ['balance', 'blending', 'moderation'],
    upright:
      'Two things are being combined into something better than either. This calls for a light hand and a long horizon — small adjustments, repeated. Extremes will spoil it.',
    reversed:
      'Excess in one direction, or impatience with a process that only works gradually. Recalibrate.',
  },
  {
    id: 15,
    name: 'The Devil',
    numeral: 'XV',
    glyph: '⛧',
    essence: 'The chain you could take off',
    keywords: ['attachment', 'shadow', 'honesty'],
    upright:
      'A dependency, a story, an arrangement that feels binding — and mostly isn’t. Name it plainly. What you refuse to look at directly is what keeps its hold.',
    reversed:
      'The loosening. Awareness has arrived and the grip is weakening. Keep going; this is what release looks like from the inside.',
  },
  {
    id: 16,
    name: 'The Tower',
    numeral: 'XVI',
    glyph: '⌁',
    essence: 'The sudden truth, and the clearing after',
    keywords: ['upheaval', 'revelation', 'rebuild'],
    upright:
      'A structure built on something untrue is coming down, and quickly. It is disorienting and it is not a punishment. What survives the fall is what was actually load-bearing.',
    reversed:
      'A collapse delayed, or one you are living through quietly. Bracing indefinitely costs more than the fall would.',
  },
  {
    id: 17,
    name: 'The Star',
    numeral: 'XVII',
    glyph: '★',
    essence: 'Hope, returning quietly after the storm',
    keywords: ['healing', 'faith', 'renewal'],
    upright:
      'After the difficulty, calm. The Star is soft-spoken: nothing dramatic, just the return of belief that things can be good. Let yourself be open again. You are being restored.',
    reversed:
      'Faith running low, or hope withheld as self-protection. The light is still there — you have simply stopped looking up.',
  },
  {
    id: 18,
    name: 'The Moon',
    numeral: 'XVIII',
    glyph: '☽',
    essence: 'Not everything visible is true',
    keywords: ['illusion', 'dreams', 'uncertainty'],
    upright:
      'The path is real but poorly lit. Fear is distorting distances and old feelings are wearing present-day faces. Move slowly and do not conclude anything at night.',
    reversed:
      'A confusion lifting; a deception seen through. Clarity is arriving, and with it, a truth you half-knew already.',
  },
  {
    id: 19,
    name: 'The Sun',
    numeral: 'XIX',
    glyph: '☉',
    essence: 'Plain, uncomplicated good',
    keywords: ['joy', 'clarity', 'vitality'],
    upright:
      'Warmth without a catch. Success, understanding, ease — and permission to enjoy them without waiting for the other shoe. Be visible. Say the good thing out loud.',
    reversed:
      'Joy delayed or dimmed, often by your own suspicion of it. The brightness is available; something in you is standing in the shade.',
  },
  {
    id: 20,
    name: 'Judgement',
    numeral: 'XX',
    glyph: '⌘',
    essence: 'The call you have been half-hearing',
    keywords: ['reckoning', 'awakening', 'calling'],
    upright:
      'A reckoning that liberates. You are being asked to look at the whole arc honestly, forgive what needs forgiving, and answer a call you have been half-hearing for a while.',
    reversed:
      'Self-judgement mistaken for self-knowledge, or a summons ignored. The verdict you keep issuing against yourself is not the truth.',
  },
  {
    id: 21,
    name: 'The World',
    numeral: 'XXI',
    glyph: '◎',
    essence: 'A circle closing, whole',
    keywords: ['completion', 'wholeness', 'arrival'],
    upright:
      'Completion — earned, and worth marking. A chapter closes with its lesson integrated. Stand in it fully before you rush toward the next beginning.',
    reversed:
      'A finish line left uncrossed, or closure skipped in favor of momentum. Something small remains before this can truly end.',
  },
]

export const SPREADS = {
  single: {
    key: 'single',
    name: 'Single Card',
    tagline: 'One question, one clear answer',
    positions: [{ label: 'Your Card', hint: 'The heart of the matter' }],
  },
  three: {
    key: 'three',
    name: 'Past · Present · Future',
    tagline: 'See the arc of a situation',
    positions: [
      { label: 'Past', hint: 'What shaped this' },
      { label: 'Present', hint: 'Where you stand now' },
      { label: 'Future', hint: 'Where it tends' },
    ],
  },
  cross: {
    key: 'cross',
    name: 'The Crossroads',
    tagline: 'For a decision with two paths',
    positions: [
      { label: 'The Situation', hint: 'What is actually happening' },
      { label: 'The Obstacle', hint: 'What stands in the way' },
      { label: 'Path One', hint: 'If you go this way' },
      { label: 'Path Two', hint: 'If you go the other' },
      { label: 'The Counsel', hint: 'What the reading advises' },
    ],
  },
}

// Fisher–Yates over a copy, then assign an orientation per drawn card.
export function drawSpread(count) {
  const pool = [...DECK]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count).map((card) => ({
    card,
    reversed: Math.random() < 0.32,
  }))
}
