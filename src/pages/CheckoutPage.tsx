import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

export function CheckoutPage() {
  const {
    bag,
    totalBagQty,
    bagSubtotal,
    updateBagQty,
    removeBagItem,
    addCustomBundle,
    restoreRecommendedPair,
    navigate,
    lastOrder,
    completeOrder
  } = useStore();

  const [bundleFirst, setBundleFirst] = useState('Surya Yantra');
  const [bundleSecond, setBundleSecond] = useState('Kuber Yantra');
  const [sankalpaName, setSankalpaName] = useState('');
  const [sankalpaGotra, setSankalpaGotra] = useState('');
  const [includeGuidance, setIncludeGuidance] = useState(false);

  const [shipName, setShipName] = useState('');
  const [shipEmail, setShipEmail] = useState('');
  const [shipCountry, setShipCountry] = useState('United States');
  const [shipAddress, setShipAddress] = useState('');
  const [shipCity, setShipCity] = useState('');
  const [shipZip, setShipZip] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const guidanceFee = includeGuidance ? 25 : 0;
  const shippingFee = bagSubtotal === 0 || bagSubtotal >= 120 ? 0 : 15;
  const grandTotal = bagSubtotal + guidanceFee + shippingFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalBagQty === 0) return;
    completeOrder({
      total: grandTotal,
      itemCount: totalBagQty,
      sankalpaName: sankalpaName.trim() || shipName.trim(),
      shippingCountry: shipCountry
    });
    setOrderPlaced(true);
  };

  return (
    <main
      id="checkout-main"
      className="flex-1 bg-light-surface-container-low py-10 lg:py-12 border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        {/* Breadcrumb & Title */}
        <div className="flex flex-col gap-gutter-xs">
          <button
            type="button"
            onClick={() => navigate({ view: 'home', section: 'catalog' })}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline self-start cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Continue Exploring Yantras</span>
          </button>
          <h1 className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface">
            Sacred Bag &amp; Combined Yantra Checkout
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Review your individual yantras or two-yantra combinations, personalize your Sankalpa
            name for the Prana Pratishtha pooja, and complete insured worldwide checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Bag Items + Custom Two-Yantra Bundle Builder + Sankalpa */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Active Bag Items */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Selected Sacred Plates
                </h2>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  {totalBagQty} {totalBagQty === 1 ? 'Item' : 'Items'}
                </span>
              </div>

              {bag.length === 0 ? (
                <div className="py-4 flex flex-col gap-gutter-sm items-start">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Your sacred bag is empty. Add a combined yantra bundle below or browse our
                    catalog.
                  </p>
                  <button
                    type="button"
                    onClick={restoreRecommendedPair}
                    className="px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm text-light-on-surface hover:border-light-primary cursor-pointer"
                  >
                    Load Surya + Kuber &amp; Mangal Sample Pair
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-md">
                  {bag.map((it) => (
                    <div
                      key={it.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center gap-gutter-md">
                        <ResilientImage
                          src={it.img}
                          alt={it.title}
                          fallbackLabel={it.title}
                          className="w-20 h-20 rounded-sm object-cover border border-light-outline-variant shrink-0"
                        />
                        <div className="flex flex-col gap-gutter-xs">
                          <h3 className="font-headline text-headline-sm text-light-on-surface">
                            {it.title}
                          </h3>
                          <p className="font-mono text-mono-sm text-light-on-surface-variant">
                            {it.spec}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-gutter-md">
                        <div className="inline-flex items-center border border-light-outline-variant rounded">
                          <button
                            type="button"
                            onClick={() => updateBagQty(it.id, -1)}
                            aria-label={`Decrease quantity of ${it.title}`}
                            className="px-2.5 py-1 text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 font-body text-body-sm tabular-nums">
                            {it.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateBagQty(it.id, 1)}
                            aria-label={`Increase quantity of ${it.title}`}
                            className="px-2.5 py-1 text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-body text-title-md text-light-on-surface tabular-nums w-14 text-right">
                          ${it.price * it.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeBagItem(it.id)}
                          className="font-label text-label-sm text-light-error hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Combined Two-Yantra Bundle Upsell / Builder */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-light-secondary">
                  Save $25 on Paired Consecration
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Add a Two-Yantra Combination Bundle
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Pair any two complementary yantras to be energized together in one unified Prana
                  Pratishtha ceremony.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm items-end">
                <div className="sm:col-span-5 flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="bundle-first"
                    className="font-label text-label-sm text-light-on-surface"
                  >
                    First Yantra
                  </label>
                  <select
                    id="bundle-first"
                    value={bundleFirst}
                    onChange={(e) => setBundleFirst(e.target.value)}
                    className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                  >
                    <option value="Surya Yantra">Surya Yantra (Sun)</option>
                    <option value="Mangal Yantra">Mangal Yantra (Mars)</option>
                    <option value="Shree Yantra">Shree Yantra (Lakshmi)</option>
                  </select>
                </div>
                <div className="sm:col-span-5 flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="bundle-second"
                    className="font-label text-label-sm text-light-on-surface"
                  >
                    Second Yantra
                  </label>
                  <select
                    id="bundle-second"
                    value={bundleSecond}
                    onChange={(e) => setBundleSecond(e.target.value)}
                    className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                  >
                    <option value="Kuber Yantra">Kuber Yantra (Wealth)</option>
                    <option value="Rahu Shanti Yantra">Rahu Shanti Yantra</option>
                    <option value="Saraswati Yantra">Saraswati Yantra (Wisdom)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="button"
                    onClick={() => {
                      addCustomBundle(bundleFirst, bundleSecond);
                      setOrderPlaced(false);
                    }}
                    className="w-full inline-flex items-center justify-center px-gutter-md py-2.5 rounded border border-light-primary bg-light-surface-container-low text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                  >
                    <span>Add ($145)</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Sankalpa & Pooja Personalization */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Sankalpa &amp; Ritual Personalization
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Our Acharya recites your name during the 1,008 mantra consecration and inscribes
                  it on your signed ritual certificate.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="sankalpa-name"
                    className="font-label text-label-sm text-light-on-surface"
                  >
                    Sankalpa Name (Recipient)
                  </label>
                  <input
                    id="sankalpa-name"
                    type="text"
                    value={sankalpaName}
                    onChange={(e) => setSankalpaName(e.target.value)}
                    placeholder="e.g., Arjun &amp; Meera Kapoor"
                    className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="sankalpa-gotra"
                    className="font-label text-label-sm text-light-on-surface"
                  >
                    Gotra or Primary Intention (Optional)
                  </label>
                  <input
                    id="sankalpa-gotra"
                    type="text"
                    value={sankalpaGotra}
                    onChange={(e) => setSankalpaGotra(e.target.value)}
                    placeholder="e.g., Business stability &amp; health"
                    className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                  />
                </div>
              </div>

              <label className="flex items-start gap-gutter-sm p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeGuidance}
                  onChange={(e) => setIncludeGuidance(e.target.checked)}
                  className="mt-1 rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                />
                <span className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Add 15-Min Astrologer Placement &amp; Mantra Call (+$25)
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Live guidance on compass direction, day of installation, and first-time diya
                    lighting.
                  </span>
                </span>
              </label>
            </section>
          </div>

          {/* Right Column: Worldwide Shipping & Payment */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleCheckoutSubmit}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-lg"
            >
              <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline-variant pb-gutter-sm">
                Worldwide Shipping &amp; Payment
              </h2>

              <div className="flex flex-col gap-gutter-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="ship-name"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Full Name
                    </label>
                    <input
                      id="ship-name"
                      type="text"
                      required
                      value={shipName}
                      onChange={(e) => setShipName(e.target.value)}
                      placeholder="e.g., Priya Nair"
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="ship-email"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Email for Certificate
                    </label>
                    <input
                      id="ship-email"
                      type="email"
                      required
                      value={shipEmail}
                      onChange={(e) => setShipEmail(e.target.value)}
                      placeholder="priya@domain.com"
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="ship-country"
                    className="font-label text-label-sm text-light-on-surface"
                  >
                    Country / Region
                  </label>
                  <select
                    id="ship-country"
                    value={shipCountry}
                    onChange={(e) => setShipCountry(e.target.value)}
                    className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                  >
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>India</option>
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>United Arab Emirates</option>
                    <option>Singapore</option>
                    <option>Germany</option>
                  </select>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="ship-address"
                    className="font-label text-label-sm text-light-on-surface"
                  >
                    Street Address
                  </label>
                  <input
                    id="ship-address"
                    type="text"
                    required
                    value={shipAddress}
                    onChange={(e) => setShipAddress(e.target.value)}
                    placeholder="240 Maple Avenue, Apt 4B"
                    className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                  />
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="ship-city"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      City
                    </label>
                    <input
                      id="ship-city"
                      type="text"
                      required
                      value={shipCity}
                      onChange={(e) => setShipCity(e.target.value)}
                      placeholder="Chicago"
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="ship-zip"
                      className="font-label text-label-sm text-light-on-surface"
                    >
                      Postal Code
                    </label>
                    <input
                      id="ship-zip"
                      type="text"
                      required
                      value={shipZip}
                      onChange={(e) => setShipZip(e.target.value)}
                      placeholder="60611"
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Card */}
              <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface">
                    Payment Card
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-body-sm text-light-primary" aria-hidden="true">
                      lock
                    </span>
                    Encrypted
                  </span>
                </div>

                <div>
                  <label htmlFor="card-number" className="sr-only">
                    Card number
                  </label>
                  <input
                    id="card-number"
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4242 •••• •••• 4242"
                    className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <div>
                    <label htmlFor="card-exp" className="sr-only">
                      Expiry
                    </label>
                    <input
                      id="card-exp"
                      type="text"
                      required
                      value={cardExp}
                      onChange={(e) => setCardExp(e.target.value)}
                      placeholder="MM / YY"
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="card-cvc" className="sr-only">
                      CVC
                    </label>
                    <input
                      id="card-cvc"
                      type="text"
                      required
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      placeholder="CVC"
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Order Totals */}
              <dl className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Sacred Plates Subtotal
                  </dt>
                  <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                    ${bagSubtotal}
                  </dd>
                </div>
                {includeGuidance && (
                  <div className="flex items-center justify-between">
                    <dt className="font-body text-body-sm text-light-on-surface-variant">
                      15-Min Placement Call
                    </dt>
                    <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                      $25
                    </dd>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Prana Pratishtha Pooja &amp; Certificate
                  </dt>
                  <dd className="font-body text-body-sm text-light-primary">Included</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Insured Worldwide Shipping
                  </dt>
                  <dd className="font-body text-body-sm text-light-primary tabular-nums">
                    {shippingFee === 0 ? 'Free' : `$${shippingFee}`}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                  <dt className="font-title text-title-md text-light-on-surface">Total</dt>
                  <dd className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    ${grandTotal}
                  </dd>
                </div>
              </dl>

              {orderPlaced && lastOrder && (
                <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-primary text-light-on-surface font-body text-body-sm">
                  Order <span className="font-mono font-semibold">{lastOrder.orderNumber}</span>{' '}
                  confirmed for <span className="font-semibold">{lastOrder.sankalpaName}</span>!
                  Your yantras are scheduled for tomorrow&apos;s sunrise Prana Pratishtha ritual,
                  followed by insured dispatch to {lastOrder.shippingCountry}.
                </div>
              )}

              <button
                type="submit"
                disabled={totalBagQty === 0}
                className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
              >
                <span>Pay ${grandTotal} &amp; Schedule Energization</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
