import { Link } from 'react-router';
import { Heart, MapPin, ShieldCheck, TriangleAlert, ArrowRight } from 'lucide-react';
import { type Business, formatRub, checkPassed } from '../data/businesses';
import { useAppState } from '../state';

export function badgeFor(b: Business): { label: string; tone: 'green' | 'amber' } {
  return checkPassed(b)
    ? { label: 'Проверено полностью', tone: 'green' }
    : { label: 'Требуется допроверка', tone: 'amber' };
}

export function Badge({ label, tone }: { label: string; tone: 'green' | 'amber' }) {
  const Icon = tone === 'green' ? ShieldCheck : TriangleAlert;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${
        tone === 'green'
          ? 'border-[#cde2d8] bg-[#f4faf7] text-[#17705a]'
          : 'border-[#f0dfc0] bg-[#fdf8ec] text-[#b45309]'
      }`}
    >
      <Icon size={13} />
      {label}
    </span>
  );
}

export function PremiumBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-[#f5ebc9] px-2.5 py-1 text-xs font-bold text-[#8a6414] shadow-sm">
      Премиум
    </span>
  );
}

interface CardProps {
  business: Business;
  listMode?: boolean;
}

export default function BusinessCard({ business: b, listMode }: CardProps) {
  const { favorites, toggleFavorite } = useAppState();
  const isFav = favorites.includes(b.id);
  const badge = badgeFor(b);

  const photo = (
    <div className={`relative overflow-hidden ${listMode ? 'h-full w-56 shrink-0' : 'aspect-[4/3] w-full'}`}>
      <img
        src={b.photo}
        alt={b.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(b.id);
        }}
        aria-label={isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
        aria-pressed={isFav}
        className="absolute right-2.5 top-2.5 cursor-pointer rounded-xl bg-white p-2 text-[#3f4548] shadow-sm transition-colors hover:text-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
      >
        <Heart size={16} className={isFav ? 'fill-[#16493c] text-[#16493c]' : ''} />
      </button>
      <span className="absolute bottom-2.5 right-2.5 rounded-lg bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">
        1/{b.photosCount}
      </span>
      <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-black/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
        Демо-данные
      </span>
    </div>
  );

  const body = (
    <div className="flex min-w-0 flex-1 flex-col p-4">
      <div className="mb-2 flex flex-wrap gap-1.5">
        <Badge label={badge.label} tone={badge.tone} />
        {b.premium && <PremiumBadge />}
      </div>
      <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
        <span className="text-[#17705a]">{b.industry}</span>
        <span className="text-[#c4c9c6]">·</span>
        <MapPin size={12} className="text-[#9ca3af]" />
        <span className="text-[#6b7280]">{b.city}</span>
      </p>
      <h3 className="mb-1.5 text-base font-bold leading-snug text-[#1a1d1f]">{b.title}</h3>
      <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-[#6b7280]">{b.description}</p>

      <div className="mt-auto grid grid-cols-3 divide-x divide-[#e7e7e3] border-t border-[#e7e7e3] pt-3">
        <div className="pr-3">
          <p className="text-[11px] text-[#9ca3af]">Прибыль/мес.</p>
          <p className="mt-0.5 text-sm font-bold text-[#1a1d1f]">{formatRub(b.monthlyProfit)}</p>
        </div>
        <div className="px-3">
          <p className="text-[11px] text-[#9ca3af]">Окупаемость</p>
          <p className="mt-0.5 text-sm font-bold text-[#1a1d1f]">{b.paybackMonths} мес.</p>
        </div>
        <div className="pl-3">
          <p className="text-[11px] text-[#9ca3af]">Возраст</p>
          <p className="mt-0.5 text-sm font-bold text-[#1a1d1f]">{b.ageLabel}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-lg font-extrabold text-[#1a1d1f]">{formatRub(b.price)}</p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e7e3] px-3.5 py-2 text-sm font-semibold text-[#1a1d1f] transition-colors group-hover:border-[#16493c] group-hover:text-[#16493c]">
          Подробнее
          <ArrowRight size={14} />
        </span>
      </div>
    </div>
  );

  return (
    <Link
      to={`/business/${b.id}`}
      className={`group flex overflow-hidden rounded-2xl border border-[#e7e7e3] bg-white transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c] ${
        listMode ? 'h-52 flex-row' : 'flex-col'
      }`}
    >
      {photo}
      {body}
    </Link>
  );
}
