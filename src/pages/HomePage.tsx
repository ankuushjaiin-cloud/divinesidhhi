import { useMemo, useState } from 'react';
import { ASTROLOGERS } from '../data/astrologers';
import { YANTRAS, YantraGoal } from '../data/yantras';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

const GOAL_FILTERS: Array<{ id: 'all' | YantraGoal; label: string }> = [
  { id: 'all', label: 'All Intentions' },
  { id: 'wealth', label: 'Wealth & Treasury' },
  { id: 'career', label: 'Career & Leadership' },
  { id: 'courage', label: 'Courage & Protection' },
  { id: 'harmony', label: 'Harmony & Wisdom' }
];

export function HomePage() {
  const { addToBag, openSpecModal, openBookingModal, navigate } = useStore();
  const [activeType, setActiveType] = useState<'all' | 'combo' | 'individual'>('all');
  const [activeGoal, setActiveGoal] = useState<'all' | YantraGoal>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const featuredCombo = YANTRAS[0];

  const filteredYantras = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return YANTRAS.filter((item) => {
      const typeMatch = activeType === 'all' || item.type === activeType;
      const goalMatch = activeGoal === 'all' || item.goals.includes(activeGoal);
      const searchMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.cardSummary.toLowerCase().includes(q) ||
        item.searchKeywords.includes(q);
      return typeMatch && goalMatch && searchMatch;
    });
  }, [activeType, activeGoal, searchQuery]);

  const handleQuickAdd = (id: string) => {
    addToBag(id, false);
    setJustAddedId(id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === id ? null : curr));
    }, 1800);
  };

  return (
    <main id="top" className="flex-1">
      {/* Split Discovery Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-xs self-start px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-low">
              <span className="material-symbols-outlined text-body-sm text-light-primary" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Prana Pratishtha Energized · Worldwide Delivery
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Sacred Vedic Yantras, Energized for Clarity &amp; Abundance
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Choose an individual copper-gold yantra or a synergistic two-yantra pairing—each
              consecrated through traditional pooja and 1,008 mantra chants by seasoned Jyotish
              astrologers.
            </p>

            {/* Search & Intent Bar */}
            <div className="flex flex-col sm:flex-row gap-gutter-sm max-w-xl">
              <label htmlFor="yantra-search" className="sr-only">
                Search yantras by name or life goal
              </label>
              <div className="relative flex-1">
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  id="yantra-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Surya, Kuber, Mangal, or wealth..."
                  className="w-full pl-10 pr-4 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Yantras</span>
              </button>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant max-w-xl">
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  1,008
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Vedic mantras per plate
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  24K
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Gold-plated pure copper
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  45+
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Countries served globally
                </span>
              </div>
            </div>
          </div>

          {/* Featured Two-Yantra Combo Card */}
          <div className="lg:col-span-5">
            <article className="flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg gap-gutter-md">
              <button
                type="button"
                onClick={() => navigate({ view: 'yantra', id: featuredCombo.id })}
                className="overflow-hidden rounded-sm border border-light-outline-variant block text-left cursor-pointer"
              >
                <ResilientImage
                  src={featuredCombo.img}
                  alt={featuredCombo.alt}
                  fallbackLabel={featuredCombo.title}
                  className="w-full h-64 object-cover hover:scale-[1.02] transition-transform duration-surface-enter"
                />
              </button>
              <header className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-light-secondary">
                    Featured Two-Yantra Combo
                  </span>
                  <span className="font-body text-title-lg text-light-on-surface tabular-nums">
                    ${featuredCombo.price}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'yantra', id: featuredCombo.id })}
                  className="text-left cursor-pointer hover:text-light-primary transition-colors"
                >
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {featuredCombo.title}
                  </h2>
                </button>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Leadership Radiance &amp; Financial Stewardship · Dual 3&quot; × 3&quot; Plates
                </p>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Ideal for business owners, executives, and professionals seeking both decisive
                authority (Surya) and steady wealth retention (Kuber).
              </p>
              <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => handleQuickAdd(featuredCombo.id)}
                  className="flex-1 inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                >
                  <span>
                    {justAddedId === featuredCombo.id
                      ? 'Added to Sacred Bag'
                      : `Add Combo ($${featuredCombo.price})`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => openSpecModal(featuredCombo.id)}
                  className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Uses &amp; Specs</span>
                </button>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* Interactive Yantra Catalog (Individual & Two-Yantra Combos) */}
      <section
        id="catalog"
        className="py-12 lg:py-section bg-light-surface-container-low border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Sacred Yantra Collection
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Every yantra includes full planetary uses, metal specifications, placement
                direction, and an Acharya-signed Prana Pratishtha certificate.
              </p>
            </div>

            {/* Horizontal Tabs: All / Two-Yantra Combos / Individual */}
            <div
              role="tablist"
              aria-label="Yantra catalog categories"
              className="inline-flex flex-wrap border border-light-outline-variant rounded bg-light-surface-container-lowest p-1 gap-1 self-start lg:self-auto"
            >
              <button
                role="tab"
                type="button"
                aria-selected={activeType === 'all'}
                onClick={() => setActiveType('all')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                  activeType === 'all'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                All Plates (7)
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={activeType === 'combo'}
                onClick={() => setActiveType('combo')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                  activeType === 'combo'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Two-Yantra Combos (3)
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={activeType === 'individual'}
                onClick={() => setActiveType('individual')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                  activeType === 'individual'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Individual Yantras (4)
              </button>
            </div>
          </div>

          {/* Goal Filter Chips */}
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter by life intention">
            <span className="font-label text-label-sm text-light-on-surface-variant mr-1">
              Filter by intention:
            </span>
            {GOAL_FILTERS.map((goal) => {
              const selected = activeGoal === goal.id;
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => setActiveGoal(goal.id)}
                  className={`px-3 py-1.5 rounded-full border font-label text-label-sm transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {goal.label}
                </button>
              );
            })}
          </div>

          {/* Catalog Grid */}
          {filteredYantras.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-body text-body-md text-light-on-surface-variant">
                No yantras match that filter. Try clearing the search or selecting All Intentions.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveType('all');
                  setActiveGoal('all');
                  setSearchQuery('');
                }}
                className="px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-sm hover:border-light-primary cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredYantras.map((yantra) => (
                <article
                  key={yantra.id}
                  className="h-full flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg gap-gutter-md hover:-translate-y-0.5 transition-transform duration-state-change"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <button
                      type="button"
                      onClick={() => navigate({ view: 'yantra', id: yantra.id })}
                      className="overflow-hidden rounded-sm border border-light-outline-variant block w-full text-left cursor-pointer"
                    >
                      <ResilientImage
                        src={yantra.img}
                        alt={yantra.alt}
                        fallbackLabel={yantra.title}
                        className="w-full h-52 object-cover hover:scale-[1.02] transition-transform duration-surface-enter"
                      />
                    </button>
                    <header className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span
                          className={`font-label text-label-sm uppercase ${
                            yantra.type === 'combo' ? 'text-light-secondary' : 'text-light-primary'
                          }`}
                        >
                          {yantra.typeLabel}
                        </span>
                        <span className="font-body text-title-md text-light-on-surface tabular-nums">
                          ${yantra.price}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate({ view: 'yantra', id: yantra.id })}
                        className="text-left cursor-pointer hover:text-light-primary transition-colors"
                      >
                        <h3 className="font-headline text-headline-sm text-light-on-surface">
                          {yantra.title}
                        </h3>
                      </button>
                      <p className="font-mono text-mono-sm text-light-on-surface-variant">
                        {yantra.specLine}
                      </p>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {yantra.cardSummary}
                    </p>
                  </div>

                  <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(yantra.id)}
                      className="flex-1 inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                    >
                      <span>{justAddedId === yantra.id ? 'Added!' : 'Add to Bag'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openSpecModal(yantra.id)}
                      className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Uses &amp; Specs</span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Own an Energized Yantra & Prana Pratishtha Ritual */}
      <section id="ritual-provenance" className="py-12 lg:py-section bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              Vedic Provenance &amp; Purpose
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Why Every Yantra Must Be Energized Before Placement
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              An unblessed metal plate is simply art. In Vedic tradition, a yantra becomes an
              active focal instrument only after <strong>Prana Pratishtha</strong>—ritual
              purification, Sankalpa intention, and 1,008 mantra recitations performed by a
              qualified Acharya during an auspicious planetary hour.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Whether you are navigating a career transition, stabilizing business finances, or
              harmonizing a new home, a consecrated yantra anchors daily discipline and planetary
              balance.
            </p>
          </div>

          <div id="combos-highlight" className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            <article className="h-full flex flex-col bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">
                water_drop
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Panchamrit Purification
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Plates are cleansed with sacred Ganga water, raw milk, and sandalwood paste prior to
                consecration.
              </p>
            </article>

            <article className="h-full flex flex-col bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">
                record_voice_over
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                1,008 Mantra Chants
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Vedic scholars recite the ruling deity&apos;s Beej mantra at sunrise or auspicious
                Muhurat windows.
              </p>
            </article>

            <article className="h-full flex flex-col bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">
                workspace_premium
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Signed Ritual Seal
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Ships globally with a dated certificate naming the performing astrologer and
                placement direction.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Astrologer Consultation Directory */}
      <section
        id="astrologers"
        className="py-12 lg:py-section bg-light-surface-container-low border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-sm uppercase text-light-secondary">
                1-on-1 Jyotish Guidance
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Consult Our Knowledgeable Astrologers
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Unsure which individual yantra or two-yantra combination fits your birth chart? Book
                a private paid video or audio consultation with our senior Acharyas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'astrologers' })}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:border-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
            >
              <span>View Full Directory</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {ASTROLOGERS.slice(0, 3).map((astro) => (
              <article
                key={astro.id}
                className="h-full flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'astrologers', astrologerId: astro.id })}
                    className="flex items-center gap-gutter-md text-left cursor-pointer group"
                  >
                    <ResilientImage
                      src={astro.img}
                      alt={astro.name}
                      fallbackLabel={astro.name}
                      variant="astrologer"
                      className="w-16 h-16 rounded-full object-cover border border-light-outline-variant shrink-0"
                    />
                    <div className="flex flex-col">
                      <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                        {astro.name}
                      </h3>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {astro.shortExperience}
                      </span>
                    </div>
                  </button>
                  <div className="flex flex-col gap-gutter-xs">
                    <p className="font-label text-label-md text-light-primary">
                      {astro.specialtyTitle}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {astro.shortSummary}
                    </p>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant">
                      Languages: {astro.languagesDisplay.replace(/ · /g, ', ')}
                    </p>
                  </div>
                </div>
                <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                  <div className="flex flex-col">
                    <span className="font-body text-title-md text-light-on-surface tabular-nums">
                      ${astro.fee}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {astro.duration.replace(' private session', ' session')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBookingModal(astro.id)}
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book Consultation</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
