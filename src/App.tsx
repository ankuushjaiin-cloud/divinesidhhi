import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { BookingModal, SacredBagModal, YantraSpecModal } from './components/Modals';
import { StoreProvider, useStore } from './context/StoreContext';
import { AstrologersPage } from './pages/AstrologersPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { YantraDetailPage } from './pages/YantraDetailPage';

function AppShell() {
  const { route } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header />

      {route.view === 'home' && <HomePage />}
      {route.view === 'yantra' && <YantraDetailPage yantraId={route.id} />}
      {route.view === 'astrologers' && (
        <AstrologersPage initialAstrologerId={route.astrologerId} />
      )}
      {route.view === 'checkout' && <CheckoutPage />}

      <Footer />

      <YantraSpecModal />
      <BookingModal />
      <SacredBagModal />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
