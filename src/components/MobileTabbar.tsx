import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { LayoutGrid, Heart, Handshake, Plus, Menu, ClipboardList, MessageSquare, BarChart3, X } from 'lucide-react';
import { useAppState } from '../state';
import InfoModal from './InfoModal';

export default function MobileTabbar() {
  const { section, setSection, favorites, deals, myBusinesses, setSellOpen } = useAppState();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [stub, setStub] = useState<string | null>(null);

  const onDeals = location.pathname === '/deals';
  const activeDeals = deals.filter((d) => d.status !== 'done' && d.status !== 'cancelled').length;

  const tabCls = (active: boolean) =>
    `flex flex-1 cursor-pointer flex-col items-center gap-0.5 py-2 text-[10px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#16493c] ${
      active ? 'text-[#16493c]' : 'text-[#6b7280] hover:text-[#16493c]'
    }`;

  const goSection = (s: 'catalog' | 'favorites' | 'mine') => {
    setSection(s);
    setMenuOpen(false);
    navigate('/');
  };

  const menuItemCls =
    'flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#1a1d1f] transition-colors hover:bg-[#f6f6f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]';

  return (
    <>
      <nav
        className="fixed inset-x-0 bottom-0 z-40 flex items-stretch border-t border-[#e7e7e3] bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
        aria-label="Мобильная навигация"
      >
        <button type="button" onClick={() => goSection('catalog')} className={tabCls(!onDeals && section === 'catalog')} aria-current={!onDeals && section === 'catalog' ? 'page' : undefined}>
          <LayoutGrid size={20} />
          Каталог
        </button>
        <button type="button" onClick={() => goSection('favorites')} className={`relative ${tabCls(!onDeals && section === 'favorites')}`} aria-current={!onDeals && section === 'favorites' ? 'page' : undefined}>
          <Heart size={20} />
          Избранное
          {favorites.length > 0 && (
            <span className="absolute right-3 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#16493c] px-1 text-[9px] font-bold text-white">
              {favorites.length}
            </span>
          )}
        </button>

        <div className="flex flex-1 justify-center">
          <button
            type="button"
            onClick={() => setSellOpen(true)}
            aria-label="Разместить бизнес"
            className="-mt-4 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#16493c] text-white shadow-lg transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            <Plus size={22} />
          </button>
        </div>

        <Link to="/deals" className={`relative ${tabCls(onDeals)}`} aria-current={onDeals ? 'page' : undefined}>
          <Handshake size={20} />
          Сделки
          {activeDeals > 0 && (
            <span className="absolute right-3 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#16493c] px-1 text-[9px] font-bold text-white">
              {activeDeals}
            </span>
          )}
        </Link>
        <button type="button" onClick={() => setMenuOpen(true)} className={tabCls(false)} aria-expanded={menuOpen} aria-label="Меню разделов">
          <Menu size={20} />
          Меню
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Меню разделов">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-base font-bold text-[#1a1d1f]">Разделы</p>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Закрыть меню"
                className="cursor-pointer rounded-lg p-2 text-[#3f4548] transition-colors hover:bg-[#f2f2ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
              >
                <X size={18} />
              </button>
            </div>
            <button type="button" onClick={() => goSection('mine')} className={menuItemCls}>
              <ClipboardList size={18} className="text-[#17705a]" />
              Мои объявления
              {myBusinesses.length > 0 && (
                <span className="ml-auto rounded-full bg-[#16493c] px-1.5 py-0.5 text-[10px] font-bold text-white">{myBusinesses.length}</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setStub('Сообщения');
              }}
              className={menuItemCls}
            >
              <MessageSquare size={18} className="text-[#17705a]" />
              Сообщения
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setStub('Аналитика рынка');
              }}
              className={menuItemCls}
            >
              <BarChart3 size={18} className="text-[#17705a]" />
              Аналитика рынка
            </button>
          </div>
        </div>
      )}

      <InfoModal open={stub !== null} onClose={() => setStub(null)} title={stub ?? ''}>
        <p className="text-sm text-[#3f4548]">Раздел «{stub}» находится в разработке и появится в следующей версии.</p>
        <p className="mt-3 rounded-lg bg-[#f6f6f4] p-3 text-xs text-[#6b7280]">
          Учебная демонстрационная версия: активны каталог, проверка бизнеса, заявки и сделки.
        </p>
      </InfoModal>
    </>
  );
}
