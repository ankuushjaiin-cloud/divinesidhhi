import { BRAND_LOGO_URL } from '../data/yantras';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="bg-light-surface text-light-on-surface py-12 border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-start">
        <button
          type="button"
          onClick={() => navigate({ view: 'home' })}
          className="flex items-center gap-gutter-sm text-left cursor-pointer"
        >
          <ResilientImage
            src={BRAND_LOGO_URL}
            alt="Divine Siddhi Logo"
            variant="logo"
            className="h-12 w-12 object-contain rounded-sm"
          />
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm text-light-on-surface">
              Divine Siddhi
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Sacred Energy. Divine Blessings.
            </span>
          </div>
        </button>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface">
            Global Shipping &amp; Authenticity
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Insured worldwide dispatch to North America, Europe, UK, Australia, UAE, and India.
            Every yantra is individually consecrated before sealing.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs md:items-end">
          <span className="font-label text-label-md text-light-on-surface">Quick Links</span>
          <div className="flex flex-wrap gap-gutter-md">
            <button
              type="button"
              onClick={() => navigate({ view: 'home', section: 'catalog' })}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Yantras
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'yantra', id: 'surya-yantra' })}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Surya Yantra
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'yantra', id: 'kuber-yantra' })}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Kuber Yantra
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'astrologers' })}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Astrologers
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'checkout' })}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Sacred Bag
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
