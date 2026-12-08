import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { BUSINESSES, type Business } from './data/businesses';

export type DealStatus = 'new' | 'meeting' | 'docs' | 'payment' | 'done' | 'cancelled';

export interface Deal {
  id: string;
  businessId: string;
  businessTitle: string;
  businessPhoto: string;
  price: number;
  buyerName: string;
  phone: string;
  createdAt: number;
  status: DealStatus;
}

export const DEAL_STEPS: { key: DealStatus; label: string }[] = [
  { key: 'new', label: 'Заявка' },
  { key: 'meeting', label: 'Знакомство' },
  { key: 'docs', label: 'Проверка документов' },
  { key: 'payment', label: 'Безопасный расчёт' },
  { key: 'done', label: 'Завершена' },
];

export interface Filters {
  industries: string[];
  cities: string[];
  priceMin: string;
  priceMax: string;
  paybackMax: number | null;
}

export const EMPTY_FILTERS: Filters = {
  industries: [],
  cities: [],
  priceMin: '',
  priceMax: '',
  paybackMax: null,
};

type Section = 'catalog' | 'favorites' | 'mine';

interface AppState {
  allBusinesses: Business[];
  myBusinesses: Business[];
  addMyBusiness: (b: Business) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  deals: Deal[];
  addDeal: (d: Deal) => void;
  advanceDeal: (id: string) => void;
  cancelDeal: (id: string) => void;
  section: Section;
  setSection: (s: Section) => void;
  search: string;
  setSearch: (v: string) => void;
  filters: Filters;
  setFilters: (f: Filters) => void;
  resetFilters: () => void;
  sellOpen: boolean;
  setSellOpen: (v: boolean) => void;
}

const Ctx = createContext<AppState | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => load('bm-favs', []));
  const [myBusinesses, setMyBusinesses] = useState<Business[]>(() => load('bm-my', []));
  const [deals, setDeals] = useState<Deal[]>(() => load('bm-deals', []));
  const [section, setSection] = useState<Section>('catalog');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sellOpen, setSellOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('bm-favs', JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    try {
      localStorage.setItem('bm-my', JSON.stringify(myBusinesses));
    } catch {
      // dataURL фото может не влезть в localStorage — для демо просто не сохраняем
    }
  }, [myBusinesses]);
  useEffect(() => {
    localStorage.setItem('bm-deals', JSON.stringify(deals));
  }, [deals]);

  const advanceDeal = (id: string) =>
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const order: DealStatus[] = ['new', 'meeting', 'docs', 'payment', 'done'];
        const idx = order.indexOf(d.status);
        return idx >= 0 && idx < order.length - 1 ? { ...d, status: order[idx + 1] } : d;
      }),
    );

  const value = useMemo<AppState>(
    () => ({
      allBusinesses: [...myBusinesses, ...BUSINESSES],
      myBusinesses,
      addMyBusiness: (b) => setMyBusinesses((prev) => [b, ...prev]),
      favorites,
      toggleFavorite: (id) =>
        setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id])),
      deals,
      addDeal: (d) => setDeals((prev) => [d, ...prev]),
      advanceDeal,
      cancelDeal: (id) => setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, status: 'cancelled' } : d))),
      section,
      setSection,
      search,
      setSearch,
      filters,
      setFilters,
      resetFilters: () => {
        setFilters(EMPTY_FILTERS);
        setSearch('');
        setSection('catalog');
      },
      sellOpen,
      setSellOpen,
    }),
    [favorites, myBusinesses, deals, section, search, filters, sellOpen],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAppState outside provider');
  return ctx;
}
