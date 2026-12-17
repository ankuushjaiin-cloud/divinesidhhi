import { useEffect, useState } from 'react';
import { getAstrologerById } from '../data/astrologers';
import { getYantraById, YANTRAS } from '../data/yantras';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

export function YantraDetailPage({ yantraId }: { yantraId: string }) {
  const { addToBag, navigate } = useStore();
  const yantra = getYantraById(yantraId);
  const leadAcharya = getAstrologerById(yantra.leadAcharyaId);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setAddedFeedback(false);
  }, [yantraId]);

  const handleAdd = () => {
    addToBag(yantra.id, false);
    setAddedFeedback(true);
  };

  return (
    <main className="flex-1">
      {/* Yantra Knowledge Switcher Bar (from Yantra Knowledge Template) */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-4 flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-light-secondary">
            Yantra Knowledge Guide · Select Plate:
          </span>
          <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="Switch yantra knowledge page">
            {YANTRAS.map((item) => {
              const active = item.id === yantra.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate({ view: 'yantra', id: item.id })}
                  className={`px-3 py-1.5 rounded-full border font-label text-label-sm transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {item.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Breadcrumb & Hero Product Knowledge Split */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-10 lg:py-12 flex flex-col gap-gutter-lg">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="hover:text-light-primary cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => navigate({ view: 'home', section: 'catalog' })}
              className="hover:text-light-primary cursor-pointer"
            >
              {yantra.type === 'combo' ? 'Two-Yantra Combos' : 'Individual Yantras'}
            </button>
            <span>/</span>
            <span className="text-light-on-surface">{yantra.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-sm">
                <ResilientImage
                  src={yantra.img}
                  alt={yantra.alt}
                  fallbackLabel={yantra.title}
                  className="w-full h-96 object-cover rounded-sm"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-gutter-xs self-start px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-low">
                <span className="material-symbols-outlined text-body-sm text-light-primary" aria-hidden="true">
                  {yantra.badgeIcon}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {yantra.badge}
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface">
                {yantra.title}
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                {yantra.detailSummary}
              </p>

              <div className="flex flex-wrap items-baseline gap-gutter-md py-gutter-sm border-y border-light-outline-variant">
                <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                  ${yantra.price}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Includes Prana Pratishtha Pooja &amp; Signed Certificate
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                >
                  <span>Add {yantra.title} (${yantra.price})</span>
                </button>

                {yantra.pairWith ? (
                  <button
                    type="button"
                    onClick={() => {
                      addToBag(yantra.pairWith!.comboId, false);
                      navigate({ view: 'checkout' });
                    }}
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                  >
                    <span>{yantra.pairWith.label}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ view: 'astrologers', astrologerId: leadAcharya.id })
                    }
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                  >
                    <span>Ask an Astrologer</span>
                  </button>
                )}
              </div>

              {addedFeedback && (
                <div className="flex flex-wrap items-center gap-gutter-sm font-body text-body-sm text-light-primary">
                  <span>
                    Added {yantra.title} to your Sacred Bag.
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'checkout' })}
                    className="font-label text-label-sm underline hover:text-light-primary-container cursor-pointer"
                  >
                    Proceed to Checkout →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Knowledge: Why Have It, Uses, Specifications */}
      <section className="py-12 lg:py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Why & Uses + Placement & Daily Sadhana */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-light-secondary">
                Vedic Rationale
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {yantra.whyTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {yantra.why}
              </p>
              <h3 className="font-title text-title-md text-light-on-surface pt-gutter-xs">
                Primary Uses &amp; Benefits
              </h3>
              <ul className="list-disc pl-5 space-y-2 font-body text-body-md text-light-on-surface-variant">
                {yantra.uses.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Placement &amp; Daily Sadhana
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                {yantra.sadhanaSteps.map((step) => (
                  <div
                    key={step.label}
                    className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <span className="font-label text-label-sm text-light-primary uppercase block mb-1">
                      {step.label}
                    </span>
                    <p
                      className={
                        step.isMono
                          ? 'font-mono text-mono-sm text-light-on-surface'
                          : 'font-body text-body-sm text-light-on-surface-variant'
                      }
                    >
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Specifications & Acharya Provenance */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Technical Specifications
              </h2>
              <dl className="divide-y divide-light-outline-variant">
                {yantra.specs.map(([k, v, isMono]) => (
                  <div key={k} className="py-2.5 flex justify-between gap-gutter-md">
                    <dt className="font-label text-label-sm uppercase text-light-on-surface-variant shrink-0">
                      {k}
                    </dt>
                    <dd
                      className={`text-light-on-surface text-right ${
                        isMono ? 'font-mono text-mono-sm tabular-nums' : 'font-body text-body-md'
                      }`}
                    >
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <ResilientImage
                  src={leadAcharya.img}
                  alt={leadAcharya.name}
                  fallbackLabel={leadAcharya.name}
                  variant="astrologer"
                  className="w-14 h-14 rounded-full object-cover border border-light-outline-variant shrink-0"
                />
                <div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {leadAcharya.name}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {yantra.leadAcharyaRole}
                  </p>
                </div>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Want to confirm whether {yantra.title} or a two-yantra combination matches your natal
                chart? Book a private consultation.
              </p>
              <button
                type="button"
                onClick={() =>
                  navigate({ view: 'astrologers', astrologerId: leadAcharya.id })
                }
                className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-md hover:border-light-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Consult Acharya (${leadAcharya.fee})</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
