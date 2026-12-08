import {
  LayoutGrid,
  Heart,
  ClipboardList,
  Handshake,
  MessageSquare,
  BarChart3,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { INDUSTRIES, CITIES } from '../data/businesses';
import { useAppState, EMPTY_FILTERS } from '../state';

interface SidebarProps {
  filteredCount: number;
  onShowResults: () => void;
  onStubSection: (name: string) => void;
}

const STUBS = [
  { key: 'messages', label: 'Сообщения', icon: MessageSquare, badge: 4 },
  { key: 'analytics', label: 'Аналитика рынка', icon: BarChart3 },
];

const PAYBACK_OPTIONS: { value: number | null; label: string }[] = [
  { value: null, label: 'Любая' },
  { value: 12, label: 'До 12 мес.' },
  { value: 15, label: 'До 15 мес.' },
  { value: 18, label: 'До 18 мес.' },
];

export default function Sidebar({ filteredCount, onShowResults, onStubSection }: SidebarProps) {
  const { allBusinesses, favorites, myBusinesses, deals, section, setSection, filters, setFilters, resetFilters } =
    useAppState();
  const navigate = useNavigate();
  const activeDeals = deals.filter((d) => d.status !== 'done' && d.status !== 'cancelled').length;

  const countByIndustry = (ind: string) => allBusinesses.filter((b) => b.industry === ind).length;
  const countByCity = (city: string) => allBusinesses.filter((b) => b.city === city).length;

  const toggleInList = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const filtersActive =
    filters.industries.length > 0 ||
    filters.cities.length > 0 ||
    filters.priceMin !== '' ||
    filters.priceMax !== '' ||
    filters.paybackMax !== null;

  const mainNav = [
    { key: 'catalog' as const, label: 'Каталог', icon: LayoutGrid },
    { key: 'favorites' as const, label: 'Избранное', icon: Heart, count: favorites.length },
    { key: 'mine' as const, label: 'Мои объявления', icon: ClipboardList, count: myBusinesses.length },
  ];

  return (
    <aside className="flex max-h-[calc(100dvh-6.5rem)] w-60 shrink-0 flex-col gap-6 overflow-y-auto pr-1">
      <nav aria-label="Разделы" className="rounded-2xl border border-[#e7e7e3] bg-white p-2">
        {mainNav.map((item) => {
          const active = section === item.key;
          return (
            <button
              key={item.key}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => setSection(item.key)}
              className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c] ${
                active ? 'bg-[#e8f0ec] text-[#16493c]' : 'text-[#3f4548] hover:bg-[#f6f6f4]'
              }`}
            >
              <item.icon size={17} />
              <span className="flex-1 text-left">{item.label}</span>
              {!!item.count && (
                <span className="rounded-full bg-[#16493c] px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => navigate('/deals')}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[#3f4548] transition-colors hover:bg-[#f6f6f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
        >
          <Handshake size={17} />
          <span className="flex-1 text-left">Сделки</span>
          {activeDeals > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#16493c] px-1 text-[10px] font-bold text-white">
              {activeDeals}
            </span>
          )}
        </button>
        {STUBS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onStubSection(item.label)}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[#3f4548] transition-colors hover:bg-[#f6f6f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            <item.icon size={17} />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#b45309] text-[10px] font-bold text-white">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <section className="rounded-2xl border border-[#e7e7e3] bg-white p-4" aria-label="Фильтры">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#1a1d1f]">Фильтры</h2>
          <button
            type="button"
            onClick={resetFilters}
            disabled={!filtersActive}
            className="cursor-pointer text-xs font-semibold text-[#17705a] transition-colors hover:text-[#0f3a2f] disabled:cursor-default disabled:text-[#c4c9c6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            Сбросить
          </button>
        </div>

        <fieldset className="mb-4">
          <legend className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6b7280]">Отрасль</legend>
          <div className="space-y-1.5">
            {INDUSTRIES.map((ind) => (
              <label
                key={ind}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-1 py-1 text-sm text-[#3f4548] transition-colors hover:bg-[#f6f6f4]"
              >
                <input
                  type="checkbox"
                  checked={filters.industries.includes(ind)}
                  onChange={() =>
                    setFilters({ ...filters, industries: toggleInList(filters.industries, ind) })
                  }
                  className="h-4 w-4 cursor-pointer accent-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#16493c]"
                />
                <span className="flex-1">{ind}</span>
                <span className="text-xs text-[#9ca3af]">{countByIndustry(ind)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mb-4">
          <legend className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6b7280]">Город</legend>
          <div className="space-y-1.5">
            {CITIES.map((city) => (
              <label
                key={city}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-1 py-1 text-sm text-[#3f4548] transition-colors hover:bg-[#f6f6f4]"
              >
                <input
                  type="checkbox"
                  checked={filters.cities.includes(city)}
                  onChange={() => setFilters({ ...filters, cities: toggleInList(filters.cities, city) })}
                  className="h-4 w-4 cursor-pointer accent-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#16493c]"
                />
                <span className="flex-1">{city}</span>
                <span className="text-xs text-[#9ca3af]">{countByCity(city)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mb-4">
          <legend className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6b7280]">Цена, ₽</legend>
          <div className="flex gap-2">
            <input
              type="number"
              min={0}
              placeholder="от"
              value={filters.priceMin}
              onChange={(e) => setFilters({ ...filters, priceMin: e.target.value })}
              aria-label="Цена от"
              className="h-9 w-full min-w-0 rounded-lg border border-[#e7e7e3] bg-[#f6f6f4] px-2.5 text-sm text-[#1a1d1f] focus:border-[#16493c] focus:bg-white focus:outline-none"
            />
            <input
              type="number"
              min={0}
              placeholder="до"
              value={filters.priceMax}
              onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
              aria-label="Цена до"
              className="h-9 w-full min-w-0 rounded-lg border border-[#e7e7e3] bg-[#f6f6f4] px-2.5 text-sm text-[#1a1d1f] focus:border-[#16493c] focus:bg-white focus:outline-none"
            />
          </div>
        </fieldset>

        <fieldset className="mb-5">
          <legend className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6b7280]">Окупаемость</legend>
          <div className="space-y-1.5">
            {PAYBACK_OPTIONS.map((opt) => (
              <label
                key={opt.label}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-1 py-1 text-sm text-[#3f4548] transition-colors hover:bg-[#f6f6f4]"
              >
                <input
                  type="radio"
                  name="payback"
                  checked={filters.paybackMax === opt.value}
                  onChange={() => setFilters({ ...filters, paybackMax: opt.value })}
                  className="h-4 w-4 cursor-pointer accent-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#16493c]"
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          onClick={onShowResults}
          className="h-11 w-full cursor-pointer rounded-xl bg-[#16493c] text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
        >
          Показать {filteredCount}{' '}
          {filteredCount % 10 === 1 && filteredCount !== 11
            ? 'объявление'
            : filteredCount % 10 >= 2 && filteredCount % 10 <= 4 && (filteredCount % 100 < 10 || filteredCount % 100 >= 20)
              ? 'объявления'
              : 'объявлений'}
        </button>
      </section>
    </aside>
  );
}

export function isFiltersEmpty(f: typeof EMPTY_FILTERS): boolean {
  return (
    f.industries.length === 0 &&
    f.cities.length === 0 &&
    f.priceMin === '' &&
    f.priceMax === '' &&
    f.paybackMax === null
  );
}
