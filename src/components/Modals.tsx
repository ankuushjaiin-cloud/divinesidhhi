import React, { useEffect, useState } from 'react';
import { getAstrologerById } from '../data/astrologers';
import { getYantraById } from '../data/yantras';
import { useStore } from '../context/StoreContext';

export function YantraSpecModal() {
  const { inspectedYantraId, closeSpecModal, addToBag, navigate } = useStore();
  const [activeTab, setActiveTab] = useState<'uses' | 'specs' | 'ritual'>('uses');

  useEffect(() => {
    setActiveTab('uses');
  }, [inspectedYantraId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && inspectedYantraId) closeSpecModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectedYantraId, closeSpecModal]);

  if (!inspectedYantraId) return null;
  const item = getYantraById(inspectedYantraId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      aria-describedby="spec-modal-subtitle"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/40"
      onClick={closeSpecModal}
    >
      <div
        className="w-full max-w-2xl rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-lg overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-light-outline-variant">
          <div>
            <h2 id="spec-modal-title" className="font-headline text-headline-md text-light-on-surface">
              {item.title}
            </h2>
            <p id="spec-modal-subtitle" className="font-body text-body-sm text-light-on-surface-variant">
              {item.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={closeSpecModal}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto">
          <div role="tablist" aria-label="Yantra details" className="flex border-b border-light-outline-variant gap-gutter-lg">
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'uses'}
              onClick={() => setActiveTab('uses')}
              className={`inline-flex items-center gap-gutter-xs pb-3 border-b-2 font-label text-label-md whitespace-nowrap cursor-pointer ${
                activeTab === 'uses'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                auto_awesome
              </span>
              <span>Uses &amp; Why</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'specs'}
              onClick={() => setActiveTab('specs')}
              className={`inline-flex items-center gap-gutter-xs pb-3 border-b-2 font-label text-label-md whitespace-nowrap cursor-pointer ${
                activeTab === 'specs'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                straighten
              </span>
              <span>Specifications</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'ritual'}
              onClick={() => setActiveTab('ritual')}
              className={`inline-flex items-center gap-gutter-xs pb-3 border-b-2 font-label text-label-md whitespace-nowrap cursor-pointer ${
                activeTab === 'ritual'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                temple_hindu
              </span>
              <span>Pooja &amp; Mantra</span>
            </button>
          </div>

          {activeTab === 'uses' && (
            <div role="tabpanel" className="pt-gutter-sm flex flex-col gap-gutter-md">
              <div>
                <h3 className="font-label text-label-md text-light-primary uppercase mb-1">
                  Why You Should Have This Yantra
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.why}</p>
              </div>
              <div>
                <h3 className="font-label text-label-md text-light-primary uppercase mb-2">
                  Key Uses &amp; Benefits
                </h3>
                <ul className="list-disc pl-5 space-y-1 font-body text-body-md text-light-on-surface-variant">
                  {item.uses.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div role="tabpanel" className="pt-gutter-sm">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-light-surface-container-low p-gutter-md rounded border border-light-outline-variant">
                {item.specs.map(([k, v, isMono]) => (
                  <div key={k}>
                    <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      {k}
                    </dt>
                    <dd
                      className={`text-light-on-surface ${
                        isMono ? 'font-mono text-mono-sm tabular-nums' : 'font-body text-body-md'
                      }`}
                    >
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {activeTab === 'ritual' && (
            <div role="tabpanel" className="pt-gutter-sm flex flex-col gap-gutter-md">
              <div>
                <h3 className="font-label text-label-md text-light-primary uppercase mb-1">
                  Consecration Protocol
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.ritual}</p>
              </div>
              <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-1">
                  Daily Energizing Mantra
                </span>
                <p className="font-mono text-mono-sm text-light-on-surface">{item.mantra}</p>
              </div>
            </div>
          )}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low">
          <span className="font-body text-title-lg text-light-on-surface tabular-nums">
            ${item.price}
          </span>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                closeSpecModal();
                navigate({ view: 'yantra', id: item.id });
              }}
              className="px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
            >
              Full Knowledge Guide
            </button>
            <button
              type="button"
              onClick={() => {
                addToBag(item.id, true);
                closeSpecModal();
              }}
              className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container whitespace-nowrap cursor-pointer"
            >
              Add to Sacred Bag
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export function BookingModal() {
  const { bookingModalAstrologerId, closeBookingModal, recordBooking } = useStore();
  const [slot, setSlot] = useState('Tomorrow · 10:00 AM');
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [focus, setFocus] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  useEffect(() => {
    setConfirmedId(null);
    setName('');
    setDob('');
    setFocus('');
  }, [bookingModalAstrologerId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && bookingModalAstrologerId) closeBookingModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingModalAstrologerId, closeBookingModal]);

  if (!bookingModalAstrologerId) return null;
  const astro = getAstrologerById(bookingModalAstrologerId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = recordBooking({
      astrologerId: astro.id,
      astrologerName: astro.name,
      fee: astro.fee,
      format: 'Private Video / Audio Session',
      slot,
      seekerName: name.trim(),
      birthDate: dob,
      birthCity: '',
      focus: focus.trim()
    });
    setConfirmedId(record.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/40"
      onClick={closeBookingModal}
    >
      <div
        className="w-full max-w-lg rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-light-outline-variant">
          <div>
            <h2 id="booking-modal-title" className="font-headline text-headline-md text-light-on-surface">
              Consult {astro.name}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Private Video / Audio Session · {astro.duration}
            </p>
          </div>
          <button
            type="button"
            onClick={closeBookingModal}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="booking-slot" className="font-label text-label-md text-light-on-surface">
              Select Time Slot (Your Local Time)
            </label>
            <select
              id="booking-slot"
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
              className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
            >
              <option>Tomorrow · 10:00 AM</option>
              <option>Tomorrow · 4:30 PM</option>
              <option>Saturday · 9:00 AM</option>
              <option>Saturday · 6:00 PM</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="booking-name" className="font-label text-label-md text-light-on-surface">
                Your Full Name
              </label>
              <input
                id="booking-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ananya Sharma"
                className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="booking-dob" className="font-label text-label-md text-light-on-surface">
                Birth Date (Optional)
              </label>
              <input
                id="booking-dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="booking-focus" className="font-label text-label-md text-light-on-surface">
              Primary Question or Yantra Goal
            </label>
            <textarea
              id="booking-focus"
              rows={2}
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              placeholder="e.g., Choosing between Surya+Kuber combo or individual Kuber Yantra..."
              className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
            />
          </div>

          {confirmedId && (
            <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-primary text-light-on-surface font-body text-body-sm">
              Consultation confirmed ({confirmedId})! A calendar link and payment receipt for{' '}
              <span className="font-semibold">{slot}</span> have been prepared for your session.
            </div>
          )}

          <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
            <span className="font-body text-title-lg text-light-on-surface tabular-nums">
              ${astro.fee}
            </span>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={closeBookingModal}
                className="px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md whitespace-nowrap cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container whitespace-nowrap cursor-pointer"
              >
                Confirm &amp; Pay Fee
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export function SacredBagModal() {
  const {
    bag,
    bagSubtotal,
    isBagModalOpen,
    setIsBagModalOpen,
    updateBagQty,
    removeBagItem,
    navigate
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isBagModalOpen) setIsBagModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBagModalOpen, setIsBagModalOpen]);

  if (!isBagModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/40"
      onClick={() => setIsBagModalOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-lg overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-light-outline-variant">
          <div>
            <h2 id="bag-modal-title" className="font-headline text-headline-md text-light-on-surface">
              Your Sacred Bag
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Energized upon order with your Sankalpa name
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsBagModalOpen(false)}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-gutter-lg flex flex-col gap-gutter-sm overflow-y-auto">
          {bag.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant">
              Your sacred bag is currently empty. Add an individual yantra or two-yantra combo to begin.
            </p>
          ) : (
            bag.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-gutter-sm py-2.5 border-b border-light-outline-variant last:border-b-0"
              >
                <div className="min-w-0">
                  <p className="font-title text-title-md text-light-on-surface truncate">
                    {item.title}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Prana Pratishtha Included
                  </p>
                </div>
                <div className="flex items-center gap-gutter-sm shrink-0">
                  <div className="inline-flex items-center border border-light-outline-variant rounded">
                    <button
                      type="button"
                      onClick={() => updateBagQty(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.title}`}
                      className="px-2 py-0.5 text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-2.5 py-0.5 font-body text-body-sm tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateBagQty(item.id, 1)}
                      aria-label={`Increase quantity of ${item.title}`}
                      className="px-2 py-0.5 text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-body text-title-md text-light-on-surface tabular-nums w-12 text-right">
                    ${item.price * item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeBagItem(item.id)}
                    className="text-label-sm font-label text-light-error hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="flex items-center justify-between gap-gutter-sm p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
              Subtotal
            </span>
            <span className="font-body text-title-lg text-light-on-surface tabular-nums">
              ${bagSubtotal}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsBagModalOpen(false);
              navigate({ view: 'checkout' });
            }}
            className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container whitespace-nowrap cursor-pointer"
          >
            Proceed to Energized Order
          </button>
        </footer>
      </div>
    </div>
  );
}
