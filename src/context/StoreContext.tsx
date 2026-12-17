import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getYantraById, IMG_SURYA_KUBER_COMBO } from '../data/yantras';

export type AppRoute =
  | { view: 'home'; section?: string }
  | { view: 'yantra'; id: string }
  | { view: 'astrologers'; astrologerId?: string }
  | { view: 'checkout' };

export interface BagItem {
  id: string;
  title: string;
  spec: string;
  img: string;
  price: number;
  qty: number;
}

export interface ConsultationBooking {
  id: string;
  astrologerId: string;
  astrologerName: string;
  fee: number;
  format: string;
  slot: string;
  seekerName: string;
  birthDate: string;
  birthCity: string;
  focus: string;
  createdAt: string;
}

export interface OrderRecord {
  orderNumber: string;
  total: number;
  itemCount: number;
  sankalpaName: string;
  shippingCountry: string;
  placedAt: string;
}

interface StoreContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  bag: BagItem[];
  totalBagQty: number;
  bagSubtotal: number;
  addToBag: (yantraId: string, openBagDrawer?: boolean) => void;
  addCustomBundle: (firstYantra: string, secondYantra: string) => void;
  restoreRecommendedPair: () => void;
  updateBagQty: (id: string, delta: number) => void;
  removeBagItem: (id: string) => void;
  clearBag: () => void;
  isBagModalOpen: boolean;
  setIsBagModalOpen: (open: boolean) => void;
  inspectedYantraId: string | null;
  openSpecModal: (id: string) => void;
  closeSpecModal: () => void;
  bookingModalAstrologerId: string | null;
  openBookingModal: (astrologerId: string) => void;
  closeBookingModal: () => void;
  bookings: ConsultationBooking[];
  recordBooking: (booking: Omit<ConsultationBooking, 'id' | 'createdAt'>) => ConsultationBooking;
  lastOrder: OrderRecord | null;
  completeOrder: (details: Omit<OrderRecord, 'orderNumber' | 'placedAt'>) => OrderRecord;
}

const BAG_STORAGE_KEY = 'divine_siddhi_sacred_bag_v1';
const BOOKINGS_STORAGE_KEY = 'divine_siddhi_bookings_v1';

const INITIAL_BAG: BagItem[] = [
  {
    id: 'surya-kuber-combo',
    title: 'Surya + Kuber Yantra Combo',
    spec: '24K Gold-Plated Copper · Dual 3" × 3" · Paired Pooja',
    img: IMG_SURYA_KUBER_COMBO,
    price: 145,
    qty: 1
  }
];

function loadInitialBag(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return INITIAL_BAG;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_BAG;
  } catch {
    return INITIAL_BAG;
  }
}

function loadInitialBookings(): ConsultationBooking[] {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>({ view: 'home' });
  const [bag, setBag] = useState<BagItem[]>(loadInitialBag);
  const [bookings, setBookings] = useState<ConsultationBooking[]>(loadInitialBookings);
  const [isBagModalOpen, setIsBagModalOpen] = useState(false);
  const [inspectedYantraId, setInspectedYantraId] = useState<string | null>(null);
  const [bookingModalAstrologerId, setBookingModalAstrologerId] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const navigate = (next: AppRoute) => {
    setRoute(next);
    if (next.view === 'home' && next.section) {
      setTimeout(() => {
        const el = document.getElementById(next.section!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addToBag = (yantraId: string, openBagDrawer = false) => {
    const item = getYantraById(yantraId);
    setBag((prev) => {
      const existing = prev.find((b) => b.id === item.id);
      if (existing) {
        return prev.map((b) => (b.id === item.id ? { ...b, qty: b.qty + 1 } : b));
      }
      return [
        ...prev,
        {
          id: item.id,
          title: item.title,
          spec: `${item.specLine} · Prana Pratishtha Included`,
          img: item.img,
          price: item.price,
          qty: 1
        }
      ];
    });
    if (openBagDrawer) {
      setIsBagModalOpen(true);
    }
  };

  const addCustomBundle = (firstYantra: string, secondYantra: string) => {
    const customId = `custom-${firstYantra.toLowerCase().replace(/\s+/g, '-')}-${secondYantra
      .toLowerCase()
      .replace(/\s+/g, '-')}-${Date.now()}`;
    setBag((prev) => [
      ...prev,
      {
        id: customId,
        title: `${firstYantra} + ${secondYantra} Combo`,
        spec: '24K Gold-Plated Copper · Dual 3" × 3" · Paired Pooja',
        img: IMG_SURYA_KUBER_COMBO,
        price: 145,
        qty: 1
      }
    ]);
  };

  const restoreRecommendedPair = () => {
    const suryaKuber = getYantraById('surya-kuber-combo');
    const mangal = getYantraById('mangal-yantra');
    setBag([
      {
        id: suryaKuber.id,
        title: suryaKuber.title,
        spec: '24K Gold-Plated Copper · Dual 3" × 3" · Paired Pooja',
        img: suryaKuber.img,
        price: suryaKuber.price,
        qty: 1
      },
      {
        id: mangal.id,
        title: mangal.title,
        spec: 'Pure Copper · 3" × 3" · 1,008 Mars Mantras',
        img: mangal.img,
        price: mangal.price,
        qty: 1
      }
    ]);
  };

  const updateBagQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeBagItem = (id: string) => {
    setBag((prev) => prev.filter((item) => item.id !== id));
  };

  const clearBag = () => setBag([]);

  const recordBooking = (booking: Omit<ConsultationBooking, 'id' | 'createdAt'>) => {
    const created: ConsultationBooking = {
      ...booking,
      id: `DS-APT-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString()
    };
    setBookings((prev) => [created, ...prev]);
    return created;
  };

  const completeOrder = (details: Omit<OrderRecord, 'orderNumber' | 'placedAt'>) => {
    const record: OrderRecord = {
      ...details,
      orderNumber: `DS-${Math.floor(10000 + Math.random() * 90000)}`,
      placedAt: new Date().toISOString()
    };
    setLastOrder(record);
    setBag([]);
    return record;
  };

  const totalBagQty = useMemo(() => bag.reduce((sum, item) => sum + item.qty, 0), [bag]);
  const bagSubtotal = useMemo(() => bag.reduce((sum, item) => sum + item.price * item.qty, 0), [bag]);

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        bag,
        totalBagQty,
        bagSubtotal,
        addToBag,
        addCustomBundle,
        restoreRecommendedPair,
        updateBagQty,
        removeBagItem,
        clearBag,
        isBagModalOpen,
        setIsBagModalOpen,
        inspectedYantraId,
        openSpecModal: (id) => setInspectedYantraId(id),
        closeSpecModal: () => setInspectedYantraId(null),
        bookingModalAstrologerId,
        openBookingModal: (id) => setBookingModalAstrologerId(id),
        closeBookingModal: () => setBookingModalAstrologerId(null),
        bookings,
        recordBooking,
        lastOrder,
        completeOrder
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
