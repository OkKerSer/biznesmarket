import { useMemo, useRef, useState } from 'react';
import { LayoutGrid, List, SlidersHorizontal, X, SearchX } from 'lucide-react';
import { type Business } from '../data/businesses';
import { useAppState } from '../state';
import Sidebar from '../components/Sidebar';
import BusinessCard from '../components/BusinessCard';
import InfoModal from '../components/InfoModal';
import Header from '../components/Header';
import MobileTabbar from '../components/MobileTabbar';

type SortKey = 'default' | 'price-asc' | 'price-desc' | 'profit' | 'payback';

const SORTS: { value: SortKey; label: string }[] = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'price-desc', label: 'Сначала дороже' },
  { value: 'profit', label: 'По прибыли' },
  { value: 'payback', label: 'По окупаемости' },
];

export default function CatalogPage() {
  const { search, filters, section, favorites, myBusinesses, allBusinesses, resetFilters, setSection } = useAppState();
  const [sort, setSort] = useState<SortKey>('default');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [mobileFilters, setMobileFilters] = useState(false);
  const [stub, setStub] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const list = allBusinesses.filter((b) => {
      if (section === 'favorites' && !favorites.includes(b.id)) return false;
      if (section === 'mine' && !myBusinesses.some((m) => m.id === b.id)) return false;
      if (filters.industries.length && !filters.industries.includes(b.industry)) return false;
      if (filters.cities.length && !filters.cities.includes(b.city)) return false;
      if (filters.priceMin !== '' && b.price < Number(filters.priceMin)) return false;
      if (filters.priceMax !== '' && b.price > Number(filters.priceMax)) return false;
      if (filters.paybackMax !== null && b.paybackMonths > filters.paybackMax) return false;
      if (q && !`${b.title} ${b.industry} ${b.city}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const by: Record<SortKey, (a: Business, b: Business) => number> = {
      default: () => 0,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      profit: (a, b) => b.monthlyProfit - a.monthlyProfit,
      payback: (a, b) => a.paybackMonths - b.paybackMonths,
    };
    return [...list].sort(by[sort]);
  }, [search, filters, section, favorites, myBusinesses, allBusinesses, sort]);

  const scrollToList = () => {
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileFilters(false);
  };

  const sidebar = (
    <Sidebar filteredCount={filtered.length} onShowResults={scrollToList} onStubSection={setStub} />
  );

  return (
    <div className="min-h-dvh bg-[#f6f6f4]">
      <Header />

      <div className="mx-auto flex max-w-[1440px] gap-6 px-4 py-6 pb-24 md:px-6 lg:pb-6">
        <div className="sticky top-20 hidden self-start lg:block">{sidebar}</div>

        <main className="min-w-0 flex-1" ref={listRef}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#1a1d1f]">
              {section === 'favorites' ? 'Избранное' : section === 'mine' ? 'Мои объявления' : 'Готовый бизнес'}
              <span className="ml-2 text-sm font-semibold text-[#9ca3af]">{filtered.length} объявления</span>
            </h1>
            {section !== 'catalog' && (
              <button
                type="button"
                onClick={() => setSection('catalog')}
                className="cursor-pointer rounded-full bg-[#e8f0ec] px-3 py-1 text-xs font-semibold text-[#16493c] transition-colors hover:bg-[#d9e8e0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
              >
                Показать все
              </button>
            )}

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileFilters(true)}
                className="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#e7e7e3] bg-white px-4 text-sm font-semibold text-[#1a1d1f] transition-colors hover:border-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c] lg:hidden"
              >
                <SlidersHorizontal size={15} />
                Фильтры
              </button>

              <label className="sr-only" htmlFor="sort">Сортировка</label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-10 cursor-pointer rounded-full border border-[#e7e7e3] bg-white px-3.5 text-sm font-medium text-[#3f4548] transition-colors hover:border-[#16493c] focus:border-[#16493c] focus:outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>

              <div className="hidden overflow-hidden rounded-full border border-[#e7e7e3] bg-white sm:flex" role="group" aria-label="Вид списка">
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  aria-label="Сетка"
                  aria-pressed={view === 'grid'}
                  className={`cursor-pointer p-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#16493c] ${
                    view === 'grid' ? 'bg-[#e8f0ec] text-[#16493c]' : 'text-[#6b7280] hover:bg-[#f6f6f4]'
                  }`}
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  aria-label="Список"
                  aria-pressed={view === 'list'}
                  className={`cursor-pointer p-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#16493c] ${
                    view === 'list' ? 'bg-[#e8f0ec] text-[#16493c]' : 'text-[#6b7280] hover:bg-[#f6f6f4]'
                  }`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-[#e7e7e3] bg-white px-6 py-16 text-center">
              <SearchX size={40} className="mb-3 text-[#c4c9c6]" />
              <p className="text-lg font-bold text-[#1a1d1f]">
                {section === 'mine' ? 'У вас пока нет объявлений' : 'Ничего не найдено'}
              </p>
              <p className="mt-1 max-w-sm text-sm text-[#6b7280]">
                {section === 'mine'
                  ? 'Разместите первый бизнес через кнопку «Разместить бизнес» в шапке — объявление пройдёт проверку и появится в каталоге.'
                  : 'Попробуйте изменить параметры поиска или сбросить фильтры.'}
              </p>
              {section !== 'mine' && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 h-10 cursor-pointer rounded-full bg-[#16493c] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
                >
                  Сбросить фильтры
                </button>
              )}
            </div>
          ) : (
            <div className={view === 'grid' ? 'grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3' : 'flex flex-col gap-4'}>
              {filtered.map((b) => (
                <BusinessCard key={b.id} business={b} listMode={view === 'list'} />
              ))}
            </div>
          )}

          <footer className="mt-8 rounded-2xl border border-dashed border-[#d8d8d2] p-4 text-center text-xs text-[#9ca3af]">
            Учебная демонстрационная версия маркетплейса «БизнесМаркет». Все бизнесы, показатели и результаты проверок — демо-данные.
          </footer>
        </main>
      </div>

      {mobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Фильтры">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilters(false)} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto bg-[#f6f6f4] p-4">
            <button
              type="button"
              onClick={() => setMobileFilters(false)}
              aria-label="Закрыть фильтры"
              className="mb-3 cursor-pointer rounded-lg bg-white p-2 text-[#3f4548] transition-colors hover:bg-[#f0f0ed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
            >
              <X size={18} />
            </button>
            {sidebar}
          </div>
        </div>
      )}

      <InfoModal open={stub !== null} onClose={() => setStub(null)} title={stub ?? ''}>
        <p className="text-sm text-[#3f4548]">
          Раздел «{stub}» находится в разработке и появится в следующей версии.
        </p>
        <p className="mt-3 rounded-lg bg-[#f6f6f4] p-3 text-xs text-[#6b7280]">
          Учебная демонстрационная версия: активен сценарий покупателя — каталог, проверка бизнеса и заявка на сделку.
        </p>
      </InfoModal>

      <MobileTabbar />
    </div>
  );
}
