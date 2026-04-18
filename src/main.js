import './style.css'

const plants = [
  {
    name: 'Monstera deliciosa',
    commonName: 'Swiss cheese plant',
    light: 'Bright indirect',
    water: 'When top 2 in dry',
    humidity: '50–60%',
    soil: 'Chunky aroid mix',
    petSafe: false,
    growth: 'Large vine / climber',
    accent: 'from-emerald-600/90 to-teal-800/95',
  },
  {
    name: 'Sansevieria trifasciata',
    commonName: 'Snake plant',
    light: 'Low to bright indirect',
    water: 'Every 2–3 weeks',
    humidity: 'Tolerates dry air',
    soil: 'Well-draining cactus mix',
    petSafe: false,
    growth: 'Upright rosettes to 3–4 ft',
    accent: 'from-lime-700/85 to-green-900/95',
  },
  {
    name: 'Epipremnum aureum',
    commonName: 'Golden pothos',
    light: 'Medium indirect',
    water: 'Weekly in growing season',
    humidity: 'Average room',
    soil: 'Standard potting + perlite',
    petSafe: false,
    growth: 'Trailing / mounding',
    accent: 'from-amber-600/85 to-emerald-900/95',
  },
  {
    name: 'Chlorophytum comosum',
    commonName: 'Spider plant',
    light: 'Bright indirect',
    water: 'When top inch dry',
    humidity: '40%+',
    soil: 'All-purpose potting',
    petSafe: true,
    growth: 'Arching clumps with pups',
    accent: 'from-green-500/80 to-emerald-950/95',
  },
  {
    name: 'Ficus lyrata',
    commonName: 'Fiddle-leaf fig',
    light: 'Bright indirect (no drafts)',
    water: 'Even moisture; avoid soggy soil',
    humidity: '40–50%',
    soil: 'Well-draining indoor mix',
    petSafe: false,
    growth: 'Tree-like to 6–10 ft indoors',
    accent: 'from-olive-600/80 to-stone-900/95',
  },
  {
    name: 'Maranta leuconeura',
    commonName: 'Prayer plant',
    light: 'Medium indirect (no harsh sun)',
    water: 'Keep lightly moist',
    humidity: '50%+ preferred',
    soil: 'Peaty, airy mix',
    petSafe: true,
    growth: 'Low, spreading clumps',
    accent: 'from-rose-700/75 to-emerald-950/95',
  },
]

function attrRow(label, value) {
  return `
    <div class="flex flex-col gap-0.5 border-b border-white/10 py-2 last:border-0 sm:grid sm:grid-cols-[minmax(0,7.5rem)_1fr] sm:items-start sm:gap-3">
      <dt class="text-[11px] font-semibold uppercase tracking-wider text-white/55">${label}</dt>
      <dd class="text-sm text-white/90">${value}</dd>
    </div>
  `
}

function plantCard(p) {
  const pet = p.petSafe
    ? '<span class="rounded-full bg-emerald-500/25 px-2 py-0.5 text-xs font-medium text-emerald-100">Pet-friendly</span>'
    : '<span class="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-medium text-amber-100">Toxic if ingested</span>'

  return `
    <article class="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg shadow-black/20 backdrop-blur-sm transition hover:border-emerald-400/30 hover:shadow-emerald-900/20">
      <div class="relative h-36 bg-linear-to-br ${p.accent} px-5 pb-4 pt-5">
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.12),transparent_55%)]"></div>
        <p class="font-display relative text-lg font-semibold leading-snug text-white">${p.commonName}</p>
        <p class="relative mt-1 font-mono text-xs italic text-white/75">${p.name}</p>
        <div class="relative mt-3">${pet}</div>
      </div>
      <dl class="flex flex-1 flex-col px-4 pb-4 pt-1">
        ${attrRow('Light', p.light)}
        ${attrRow('Water', p.water)}
        ${attrRow('Humidity', p.humidity)}
        ${attrRow('Soil', p.soil)}
        ${attrRow('Growth habit', p.growth)}
      </dl>
    </article>
  `
}

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen bg-linear-to-b from-stone-950 via-emerald-950/40 to-stone-950 font-sans text-stone-100">
    <header class="border-b border-white/10 bg-stone-950/80 backdrop-blur-md">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#" class="font-display text-lg font-semibold tracking-tight text-white">Leaf &amp; Soil</a>
        <nav class="flex items-center gap-6 text-sm text-stone-300">
          <a href="#catalog" class="transition hover:text-emerald-300">Catalog</a>
          <a href="#care" class="transition hover:text-emerald-300">Care tips</a>
        </nav>
      </div>
    </header>

    <main>
      <section class="relative overflow-hidden border-b border-white/5 px-4 py-16 sm:px-6 sm:py-24">
        <div class="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl"></div>
        <div class="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-teal-600/15 blur-3xl"></div>
        <div class="relative mx-auto max-w-3xl text-center">
          <p class="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400/90">Indoor plants</p>
          <h1 class="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            Find the right plant, with clear care facts
          </h1>
          <p class="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-stone-400">
            Browse popular houseplants with light, water, humidity, soil, growth habit, and pet-safety at a glance—so you can match plants to your space before you buy.
          </p>
          <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#catalog" class="inline-flex rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-900/40 transition hover:bg-emerald-400">
              View plant list
            </a>
            <a href="#care" class="inline-flex rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-stone-200 transition hover:border-emerald-400/40 hover:bg-white/10">
              Quick care primer
            </a>
          </div>
        </div>
      </section>

      <section id="catalog" class="scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
        <div class="mx-auto max-w-6xl">
          <div class="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 class="font-display text-2xl font-semibold text-white sm:text-3xl">Plant catalog</h2>
              <p class="mt-2 max-w-2xl text-stone-400">Each card lists the attributes that matter most for healthy growth indoors.</p>
            </div>
            <p class="text-sm text-stone-500">${plants.length} plants</p>
          </div>
          <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            ${plants.map(plantCard).join('')}
          </div>
        </div>
      </section>

      <section id="care" class="scroll-mt-20 border-t border-white/10 bg-black/20 px-4 py-14 sm:px-6 sm:py-16">
        <div class="mx-auto max-w-3xl text-center">
          <h2 class="font-display text-2xl font-semibold text-white">How to read the list</h2>
          <ul class="mt-6 space-y-3 text-left text-sm leading-relaxed text-stone-400">
            <li class="flex gap-3"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"></span><span><strong class="text-stone-200">Light</strong> — distance from windows and direct sun matters more than “bright room” vibes.</span></li>
            <li class="flex gap-3"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"></span><span><strong class="text-stone-200">Water</strong> — schedules are a guide; always check soil moisture for your pot and climate.</span></li>
            <li class="flex gap-3"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"></span><span><strong class="text-stone-200">Pet safety</strong> — when in doubt, keep plants out of reach and confirm with your vet.</span></li>
          </ul>
        </div>
      </section>
    </main>

    <footer class="border-t border-white/10 px-4 py-8 text-center text-xs text-stone-500 sm:px-6">
      <p>Leaf &amp; Soil — sample catalog for learning plant needs.</p>
    </footer>
  </div>
`
