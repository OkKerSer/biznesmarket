import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { Briefcase, Search, Heart, Bell, Plus, Sparkles } from 'lucide-react';
import InfoModal from './InfoModal';
import SellModal from './SellModal';
import { useAppState } from '../state';

type ModalKind = 'how' | 'sellers' | null;

export default function Header() {
  const { search, setSearch, favorites, section, setSection, sellOpen, setSellOpen } = useAppState();
  const [modal, setModal] = useState<ModalKind>(null);
  const [bellOpen, setBellOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [draft, setDraft] = useState(search);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearch(draft.trim());
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7e7e3] bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-4 md:gap-5 md:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          aria-label="БизнесМаркет — на главную"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16493c]">
            <Briefcase size={18} className="text-white" />
          </span>
          <span className="hidden text-lg font-extrabold tracking-tight text-[#1a1d1f] sm:block">
            БизнесМаркет
          </span>
        </Link>

        <form onSubmit={submitSearch} className="flex min-w-0 flex-1 items-center gap-2" role="search">
          <div className="relative min-w-0 flex-1">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
            <input
              type="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Поиск по названию, отрасли или городу"
              className="h-10 w-full rounded-full border border-transparent bg-[#f2f2ef] pl-10 pr-4 text-sm text-[#1a1d1f] placeholder:text-[#9ca3af] focus:border-[#16493c] focus:bg-white focus:outline-none"
              aria-label="Поиск по названию, отрасли или городу"
            />
          </div>
          <button
            type="submit"
            className="hidden h-10 shrink-0 cursor-pointer rounded-full bg-[#16493c] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c] sm:block"
          >
            Найти
          </button>
        </form>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Основная навигация">
          <button
            type="button"
            onClick={() => setModal('how')}
            className="cursor-pointer text-sm font-medium text-[#3f4548] transition-colors hover:text-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            Как это работает
          </button>
          <button
            type="button"
            onClick={() => setModal('sellers')}
            className="cursor-pointer text-sm font-medium text-[#3f4548] transition-colors hover:text-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            Для продавцов
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            to="/"
            onClick={() => setSection('favorites')}
            aria-label={`Избранное, ${favorites.length}`}
            aria-pressed={section === 'favorites'}
            className="relative cursor-pointer rounded-full p-2.5 text-[#3f4548] transition-colors hover:bg-[#f2f2ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            <Heart size={19} className={section === 'favorites' ? 'fill-[#16493c] text-[#16493c]' : ''} />
            {favorites.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#16493c] px-1 text-[10px] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setBellOpen((v) => !v);
                setAiOpen(false);
              }}
              aria-label="Уведомления"
              aria-expanded={bellOpen}
              className="cursor-pointer rounded-full p-2.5 text-[#3f4548] transition-colors hover:bg-[#f2f2ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
            >
              <Bell size={19} />
            </button>
            {bellOpen && (
              <div className="absolute right-0 top-12 w-64 rounded-xl border border-[#e7e7e3] bg-white p-4 text-sm text-[#6b7280] shadow-lg">
                Новых уведомлений нет
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setAiOpen((v) => !v);
                setBellOpen(false);
              }}
              aria-label="AI-помощник"
              aria-expanded={aiOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#e8f0ec] text-[#16493c] transition-colors hover:bg-[#d9e8e0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
            >
              <Sparkles size={16} />
            </button>
            {aiOpen && (
              <div className="absolute right-0 top-12 w-72 rounded-xl border border-[#e7e7e3] bg-white p-4 text-sm shadow-lg">
                <p className="font-semibold text-[#1a1d1f]">AI-помощник</p>
                <p className="mt-1 text-[#6b7280]">
                  Появится в следующей версии: будет отвечать на вопросы по бизнесам и отчётам проверки.
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wide text-[#9ca3af]">Демо-версия</p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSellOpen(true)}
            className="ml-1 hidden h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#16493c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c] md:flex"
          >
            <Plus size={16} />
            Разместить бизнес
          </button>

          <button
            type="button"
            onClick={() => setSellOpen(true)}
            aria-label="Разместить бизнес"
            className="ml-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#16493c] text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c] md:hidden"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      <SellModal open={sellOpen} onClose={() => setSellOpen(false)} />

      <InfoModal open={modal === 'how'} onClose={() => setModal(null)} title="Как это работает">
        <ol className="space-y-3 text-sm text-[#3f4548]">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8f0ec] text-xs font-bold text-[#16493c]">1</span>
            Выберите бизнес в каталоге — фильтры помогут сузить поиск по отрасли, городу и цене.
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8f0ec] text-xs font-bold text-[#16493c]">2</span>
            Запустите проверку: банк проверит документы, финансы, юридическую чистоту и задолженности, а бизнес получит значок «Проверено полностью».
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8f0ec] text-xs font-bold text-[#16493c]">3</span>
            Оставьте заявку на сделку — расчёт проходит через безопасную сделку банка: деньги блокируются до перехода прав на бизнес.
          </li>
        </ol>
        <p className="mt-4 rounded-lg bg-[#f6f6f4] p-3 text-xs text-[#6b7280]">
          Учебная демонстрационная версия: данные бизнесов и результаты проверок — демо.
        </p>
      </InfoModal>

      <InfoModal open={modal === 'sellers'} onClose={() => setModal(null)} title="Для продавцов">
        <p className="text-sm text-[#3f4548]">
          Продавец размещает бизнес с описанием, фото и документами. Банк проверяет документы и транзакции, по итогам бизнес
          получает отчёт и значок «Проверено полностью» — так покупателю проще выбрать, а сделка проходит быстрее.
        </p>
        <p className="mt-3 rounded-lg bg-[#f6f6f4] p-3 text-xs text-[#6b7280]">
          Размещение бизнеса появится в следующей версии — сейчас работает учебный сценарий покупателя.
        </p>
      </InfoModal>

    </header>
  );
}
