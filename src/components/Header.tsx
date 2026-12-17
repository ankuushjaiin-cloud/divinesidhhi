import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/yantras';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from './ResilientImage';

export function Header() {
  const { route, navigate, totalBagQty, setIsBagModalOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isCatalogActive = route.view === 'yantra';
  const isAstrologersActive = route.view === 'astrologers';
  const isCheckoutActive = route.view === 'checkout';

  const handleNavClick = (target: Parameters<typeof navigate>[0]) => {
    setMobileMenuOpen(false);
    navigate(target);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-3 flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => handleNavClick({ view: 'home' })}
          className="flex items-center gap-gutter-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded shrink-0"
        >
          <ResilientImage
            src={BRAND_LOGO_URL}
            alt="Divine Siddhi Lotus Emblem"
            variant="logo"
            className="h-12 w-12 object-contain rounded-sm"
          />
          <div className="hidden sm:flex flex-col">
            <span className="font-headline text-headline-sm text-light-on-surface leading-none whitespace-nowrap">
              Divine Siddhi
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tracking-wider uppercase whitespace-nowrap">
              Sacred Energy · Divine Blessings
            </span>
          </div>
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'home', section: 'catalog' })}
            aria-current={isCatalogActive ? 'page' : undefined}
            className={`font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              isCatalogActive
                ? 'text-light-primary border-b-2 border-light-primary pb-0.5'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            Yantra Catalog
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'yantra', id: 'surya-kuber-combo' })}
            className="font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Two-Yantra Combos
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'home', section: 'ritual-provenance' })}
            className="font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Energization Ritual
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'astrologers' })}
            aria-current={isAstrologersActive ? 'page' : undefined}
            className={`font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              isAstrologersActive
                ? 'text-light-primary border-b-2 border-light-primary pb-0.5'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            Consult Astrologers
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'astrologers' })}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              person_search
            </span>
            <span>Consult Acharya</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (route.view === 'checkout') {
                const el = document.getElementById('checkout-main');
                el?.scrollIntoView({ behavior: 'smooth' });
              } else {
                setIsBagModalOpen(true);
              }
            }}
            aria-current={isCheckoutActive ? 'page' : undefined}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span>
              Sacred Bag (<span className="tabular-nums">{totalBagQty}</span>)
            </span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md py-3 flex flex-col gap-2"
        >
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'home', section: 'catalog' })}
            className="text-left py-2 font-label text-label-md text-light-on-surface hover:text-light-primary"
          >
            Yantra Catalog
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'yantra', id: 'surya-kuber-combo' })}
            className="text-left py-2 font-label text-label-md text-light-on-surface hover:text-light-primary"
          >
            Two-Yantra Combos
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'home', section: 'ritual-provenance' })}
            className="text-left py-2 font-label text-label-md text-light-on-surface hover:text-light-primary"
          >
            Energization Ritual
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'astrologers' })}
            className="text-left py-2 font-label text-label-md text-light-on-surface hover:text-light-primary"
          >
            Consult Astrologers
          </button>
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'checkout' })}
            className="text-left py-2 font-label text-label-md text-light-primary"
          >
            Sacred Bag &amp; Bundle Checkout
          </button>
        </nav>
      )}
    </header>
  );
}
