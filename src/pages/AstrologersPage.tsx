import React, { useEffect, useMemo, useState } from 'react';
import { ASTROLOGERS, getAstrologerById } from '../data/astrologers';
import { getYantraById } from '../data/yantras';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

export function AstrologersPage({ initialAstrologerId }: { initialAstrologerId?: string }) {
  const { navigate, recordBooking } = useStore();
  const [selectedId, setSelectedId] = useState(initialAstrologerId || ASTROLOGERS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [languageFilter, setLanguageFilter] = useState('all');

  const [sessionFormat, setSessionFormat] = useState('Private Video Call (Zoom / Meet)');
  const [sessionSlot, setSessionSlot] = useState('Tomorrow · 10:00 AM (Local)');
  const [seekerName, setSeekerName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthCity, setBirthCity] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialAstrologerId) {
      setSelectedId(initialAstrologerId);
    }
  }, [initialAstrologerId]);

  useEffect(() => {
    setConfirmedRef(null);
  }, [selectedId]);

  const filteredAstrologers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ASTROLOGERS.filter((a) => {
      const matchQ =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.specialtyTitle.toLowerCase().includes(q) ||
        a.searchKeywords.includes(q);
      const matchS = specialtyFilter === 'all' || a.specialty === specialtyFilter;
      const matchL = languageFilter === 'all' || a.languages.includes(languageFilter);
      return matchQ && matchS && matchL;
    });
  }, [searchQuery, specialtyFilter, languageFilter]);

  const selectedProfile = getAstrologerById(selectedId);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = recordBooking({
      astrologerId: selectedProfile.id,
      astrologerName: selectedProfile.name,
      fee: selectedProfile.fee,
      format: sessionFormat,
      slot: sessionSlot,
      seekerName: seekerName.trim(),
      birthDate,
      birthCity: birthCity.trim(),
      focus: `Direct profile booking (${selectedProfile.specialtyTitle})`
    });
    setConfirmedRef(record.id);
  };

  return (
    <main id="directory" className="flex-1">
      {/* Page Header & Filter Bar */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-10 lg:py-12 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-3xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">
              Vedic Jyotish &amp; Yantra Guidance
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Consult Our Knowledgeable Astrologers
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Every Acharya on Divine Siddhi performs authentic Prana Pratishtha rituals and offers
              private paid consultations for men and women worldwide—helping you choose the right
              individual yantra or two-yantra combination.
            </p>
          </div>

          {/* Filter Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-center pt-gutter-sm">
            <div className="md:col-span-5 relative">
              <label htmlFor="astro-search" className="sr-only">
                Search astrologer by name or specialty
              </label>
              <span
                className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="astro-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Acharya name, Dosha, Vastu, or Yantra..."
                className="w-full pl-10 pr-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <div className="md:col-span-4">
              <label htmlFor="specialty-filter" className="sr-only">
                Filter by specialty
              </label>
              <select
                id="specialty-filter"
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
                className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
              >
                <option value="all">All Specialties</option>
                <option value="career">Career, Surya &amp; Kuber Alignment</option>
                <option value="vastu">Vastu, Shree Vidya &amp; Harmony</option>
                <option value="mangal">Mangal Dosha &amp; Property Remedies</option>
                <option value="numerology">Vedic Numerology &amp; Life Transitions</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="language-filter" className="sr-only">
                Filter by language
              </label>
              <select
                id="language-filter"
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
              >
                <option value="all">All Languages (Global)</option>
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
                <option value="sanskrit">Sanskrit</option>
                <option value="tamil">Tamil</option>
                <option value="marathi">Marathi</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Master-Detail Directory & Full Astrologer Profile */}
      <section className="py-10 lg:py-12 bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Astrologer Directory List */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Acharya Directory
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                {filteredAstrologers.length}{' '}
                {filteredAstrologers.length === 1 ? 'Acharya' : 'Acharyas'}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {filteredAstrologers.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant text-center py-6 px-4 bg-light-surface-container-lowest border border-light-outline-variant rounded">
                  No astrologers match your current filter. Try selecting All Specialties or All
                  Languages.
                </p>
              ) : (
                filteredAstrologers.map((astro) => {
                  const active = astro.id === selectedProfile.id;
                  return (
                    <button
                      key={astro.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedId(astro.id)}
                      className={`text-left cursor-pointer flex flex-col gap-gutter-sm bg-light-surface-container-lowest rounded p-gutter-lg transition-colors duration-state-change ${
                        active
                          ? 'border-2 border-light-primary'
                          : 'border border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      <div className="flex items-center gap-gutter-md">
                        <ResilientImage
                          src={astro.img}
                          alt={astro.name}
                          fallbackLabel={astro.name}
                          variant="astrologer"
                          className="w-16 h-16 rounded-full object-cover border border-light-outline-variant shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-headline text-headline-sm text-light-on-surface">
                            {astro.name}
                          </h3>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {astro.shortExperience}
                          </p>
                        </div>
                      </div>
                      <p className="font-label text-label-md text-light-primary">
                        {astro.specialtyTitle}
                      </p>
                      <div className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant w-full">
                        <span className="font-mono text-mono-sm text-light-on-surface-variant">
                          {astro.languagesDisplay}
                        </span>
                        <span className="font-body text-title-md text-light-on-surface tabular-nums">
                          ${astro.fee} / {astro.duration.replace(' private session', '')}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Full Selected Astrologer Profile & Paid Booking */}
          <div className="lg:col-span-7">
            <article className="flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl gap-gutter-lg">
              {/* Profile Header */}
              <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-lg border-b border-light-outline-variant">
                <div className="flex items-center gap-gutter-md">
                  <ResilientImage
                    src={selectedProfile.img}
                    alt={selectedProfile.name}
                    fallbackLabel={selectedProfile.name}
                    variant="astrologer"
                    className="w-24 h-24 rounded-full object-cover border border-light-outline-variant shrink-0"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
                      <span
                        className="material-symbols-outlined text-body-sm text-light-primary"
                        aria-hidden="true"
                      >
                        verified
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Verified Vedic Acharya
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      {selectedProfile.name}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {selectedProfile.credentials}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:items-end shrink-0">
                  <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    ${selectedProfile.fee}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {selectedProfile.duration}
                  </span>
                </div>
              </header>

              {/* Bio & Lineage */}
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-label text-label-md uppercase text-light-primary">
                  About &amp; Lineage
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {selectedProfile.bio}
                </p>
              </div>

              {/* Yantras Energized & Prescribed */}
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-label text-label-md uppercase text-light-primary">
                  Yantras Consecrated &amp; Prescribed
                </h3>
                <div className="flex flex-wrap gap-gutter-sm">
                  {selectedProfile.yantraIds.map((yId) => {
                    const y = getYantraById(yId);
                    return (
                      <button
                        key={y.id}
                        type="button"
                        onClick={() => navigate({ view: 'yantra', id: y.id })}
                        className="px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm text-light-on-surface hover:border-light-primary transition-colors cursor-pointer"
                      >
                        {y.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seeker Reviews */}
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-label text-label-md uppercase text-light-primary">
                  Recent Seeker Feedback
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {selectedProfile.reviews.map((r) => (
                    <div
                      key={r.author}
                      className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
                    >
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {r.text}
                      </p>
                      <span className="font-label text-label-sm text-light-on-surface">
                        {r.author}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Paid Consultation Booking Form */}
              <form
                id="profile-booking"
                onSubmit={handleBookingSubmit}
                className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    Schedule &amp; Pay Consultation Fee
                  </h3>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {selectedProfile.languagesDisplay}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="session-format"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Session Format
                    </label>
                    <select
                      id="session-format"
                      value={sessionFormat}
                      onChange={(e) => setSessionFormat(e.target.value)}
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                    >
                      <option>Private Video Call (Zoom / Meet)</option>
                      <option>Private Audio Call</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="session-slot"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Available Time Slot
                    </label>
                    <select
                      id="session-slot"
                      value={sessionSlot}
                      onChange={(e) => setSessionSlot(e.target.value)}
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                    >
                      <option>Tomorrow · 10:00 AM (Local)</option>
                      <option>Tomorrow · 4:30 PM (Local)</option>
                      <option>Saturday · 9:00 AM (Local)</option>
                      <option>Saturday · 6:00 PM (Local)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="seeker-name"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Full Name
                    </label>
                    <input
                      id="seeker-name"
                      type="text"
                      required
                      value={seekerName}
                      onChange={(e) => setSeekerName(e.target.value)}
                      placeholder="e.g., Vikram Mehta"
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="seeker-dob"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Birth Date
                    </label>
                    <input
                      id="seeker-dob"
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="seeker-city"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Birth City &amp; Country
                    </label>
                    <input
                      id="seeker-city"
                      type="text"
                      value={birthCity}
                      onChange={(e) => setBirthCity(e.target.value)}
                      placeholder="e.g., Toronto, Canada"
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                    />
                  </div>
                </div>

                {confirmedRef && (
                  <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-primary text-light-on-surface font-body text-body-sm">
                    Your paid consultation ({confirmedRef}) with {selectedProfile.name} for{' '}
                    <span className="font-semibold">{sessionSlot}</span> is confirmed. Calendar
                    invite and Kundali preparation notes have been sent.
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Includes personalized Yantra recommendation &amp; placement guide.
                  </span>
                  <button
                    type="submit"
                    className="shrink-0 inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                  >
                    <span>Confirm &amp; Pay ${selectedProfile.fee}</span>
                  </button>
                </div>
              </form>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
