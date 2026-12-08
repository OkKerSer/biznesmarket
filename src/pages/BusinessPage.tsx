import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router';
import {
  ArrowLeft,
  Heart,
  MapPin,
  FileText,
  ShieldCheck,
  TriangleAlert,
  Check,
  FileSearch,
  Landmark,
  Scale,
  Wallet,
} from 'lucide-react';
import { formatRub, checkPassed, checkDates, checkedAt, obligationsFor } from '../data/businesses';
import { useAppState } from '../state';
import Header from '../components/Header';
import MobileTabbar from '../components/MobileTabbar';
import ApplyModal from '../components/ApplyModal';
import InfoModal from '../components/InfoModal';
import { Badge, PremiumBadge, badgeFor } from '../components/BusinessCard';

const BLOCK_ICONS = { documents: FileSearch, finance: Landmark, legal: Scale, debts: Wallet } as const;
const BLOCK_LABELS = {
  documents: 'Документы',
  finance: 'Финансы и обороты',
  legal: 'Юридическая чистота',
  debts: 'Задолженности',
} as const;

export default function BusinessPage() {
  const { id } = useParams();
  const { allBusinesses, favorites, toggleFavorite } = useAppState();
  const business = allBusinesses.find((b) => b.id === id);
  const [applyOpen, setApplyOpen] = useState(false);
  const [docOpen, setDocOpen] = useState<string | null>(null);

  if (!business) return <Navigate to="/" replace />;

  const isFav = favorites.includes(business.id);
  const badge = badgeFor(business);
  const passed = checkPassed(business);
  const blocks = Object.entries(business.check) as [keyof typeof BLOCK_ICONS, (typeof business.check)['documents']][];
  const warnings = blocks.filter(([, v]) => v.status === 'warning');
  const dates = checkDates(business);
  const obligations = obligationsFor(business);

  const metrics = [
    { label: 'Выручка/мес.', value: business.monthlyRevenue > 0 ? formatRub(business.monthlyRevenue) : '—' },
    { label: 'Прибыль/мес.', value: formatRub(business.monthlyProfit) },
    { label: 'Окупаемость', value: `${business.paybackMonths} мес.` },
    { label: 'Возраст', value: business.ageLabel },
    ...(business.employees > 0 ? [{ label: 'Сотрудники', value: String(business.employees) }] : []),
    ...(business.format !== '—' ? [{ label: 'Формат', value: business.format }] : []),
  ];

  return (
    <div className="min-h-dvh bg-[#f6f6f4]">
      <Header />

      <main className="mx-auto max-w-[1440px] px-4 py-6 pb-24 md:px-6 lg:pb-6">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-[#17705a] transition-colors hover:text-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
        >
          <ArrowLeft size={16} />
          Назад к каталогу
        </Link>

        <p className="mb-4 rounded-xl border border-dashed border-[#d8d8d2] bg-white px-4 py-2.5 text-xs font-medium text-[#9ca3af]">
          Демонстрационные данные: бизнес, показатели и документы — учебный пример.
        </p>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Left column */}
          <div className="min-w-0 flex-1">
            <div className="relative overflow-hidden rounded-2xl border border-[#e7e7e3] bg-white">
              <img src={business.photo} alt={business.title} className="aspect-[16/9] w-full object-cover" />
              {business.photosCount > 0 && (
                <span className="absolute bottom-3 right-3 rounded-lg bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">
                  1/{business.photosCount}
                </span>
              )}
            </div>

            <div className="mt-4 rounded-2xl border border-[#e7e7e3] bg-white p-5">
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                <Badge label={badge.label} tone={badge.tone} />
                {business.premium && <PremiumBadge />}
              </div>
              <p className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold">
                <span className="text-[#17705a]">{business.industry}</span>
                <span className="text-[#c4c9c6]">·</span>
                <MapPin size={14} className="text-[#9ca3af]" />
                <span className="text-[#6b7280]">{business.city}</span>
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#1a1d1f]">{business.title}</h1>

              <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#e7e7e3] bg-[#e7e7e3] sm:grid-cols-3">
                {metrics.map((m) => (
                  <div key={m.label} className="bg-[#fafafa] px-4 py-3">
                    <p className="text-[11px] text-[#9ca3af]">{m.label}</p>
                    <p className="mt-0.5 text-sm font-bold text-[#1a1d1f]">{m.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3">
                {business.fullDescription.map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-[#3f4548]">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Documents */}
            <section className="mt-4 rounded-2xl border border-[#e7e7e3] bg-white p-5" aria-label="Документы">
              <h2 className="mb-3 text-lg font-bold text-[#1a1d1f]">Документы продавца</h2>
              {business.documents.length === 0 ? (
                <p className="text-sm text-[#6b7280]">Продавец не приложил документы.</p>
              ) : (
                <ul className="space-y-2">
                  {business.documents.map((doc) => (
                    <li key={doc.name}>
                      <button
                        type="button"
                        onClick={() => setDocOpen(doc.name)}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-[#e7e7e3] px-4 py-3 text-left transition-colors hover:border-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
                      >
                        <FileText size={18} className="shrink-0 text-[#17705a]" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-[#1a1d1f]">{doc.name}</span>
                          <span className="text-xs text-[#9ca3af]">{doc.meta}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Obligations */}
            <section className="mt-4 rounded-2xl border border-[#e7e7e3] bg-white p-5" aria-label="Активы и обязательства">
              <h2 className="mb-3 text-lg font-bold text-[#1a1d1f]">Активы и обязательства</h2>
              <ul className="space-y-2">
                {obligations.map((o) => (
                  <li
                    key={o.label}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                      o.ok ? 'border-[#d9e8e0] bg-[#f4faf7]' : 'border-[#f0dfc0] bg-[#fdf8ec]'
                    }`}
                  >
                    {o.ok ? (
                      <Check size={16} className="shrink-0 text-[#17705a]" />
                    ) : (
                      <TriangleAlert size={16} className="shrink-0 text-[#b45309]" />
                    )}
                    <span className="text-sm font-semibold text-[#1a1d1f]">{o.label}</span>
                    <span className={`ml-auto text-right text-sm ${o.ok ? 'text-[#3f4548]' : 'font-semibold text-[#b45309]'}`}>
                      {o.value}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-[#9ca3af]">
                По данным демонстрационной проверки на {checkedAt(business)}. Полный перечень — в цифровом паспорте
                бизнеса после подтверждения продавца.
              </p>
            </section>

            {/* Verification report — всегда виден покупателю */}
            <section className="mt-4 rounded-2xl border border-[#e7e7e3] bg-white p-5" aria-label="Отчёт о проверке">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-[#1a1d1f]">Отчёт о проверке</h2>
                <Badge label={badge.label} tone={badge.tone} />
              </div>

              <p className="mb-4 text-sm leading-relaxed text-[#6b7280]">
                Проверка проведена банком при размещении объявления: документы, финансы, юридическая чистота и
                задолженности. Общая дата проверки: <span className="font-semibold text-[#3f4548]">{checkedAt(business)}</span>.
              </p>

              <ul className="space-y-2.5">
                {blocks.map(([key, block]) => {
                  const Icon = BLOCK_ICONS[key];
                  const isOk = block.status === 'ok';
                  return (
                    <li
                      key={key}
                      className={`flex items-start gap-3 rounded-xl border p-4 ${
                        isOk ? 'border-[#d9e8e0] bg-[#f4faf7]' : 'border-[#f0dfc0] bg-[#fdf8ec]'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          isOk ? 'bg-[#e8f0ec] text-[#17705a]' : 'bg-[#fdf3e3] text-[#b45309]'
                        }`}
                      >
                        {isOk ? <Check size={17} /> : <TriangleAlert size={17} />}
                      </span>
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 text-sm font-bold text-[#1a1d1f]">
                          <Icon size={14} className="text-[#9ca3af]" />
                          {BLOCK_LABELS[key]}
                        </p>
                        <p className={`mt-0.5 text-sm font-semibold ${isOk ? 'text-[#17705a]' : 'text-[#b45309]'}`}>
                          {block.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#9ca3af]">
                          Проверено {dates[key]} · {isOk ? 'замечаний не выявлено' : 'есть замечания'}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#3f4548]">{block.note}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {!passed && warnings.length > 0 && (
                <div className="mt-4 rounded-xl border border-[#f0dfc0] bg-[#fdf8ec] p-4">
                  <p className="text-sm font-bold text-[#8a6414]">Рекомендации по допроверке</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#3f4548]">
                    {warnings.map(([, w]) => (
                      <li key={w.title}>{w.note}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-4 rounded-lg bg-[#f6f6f4] p-3 text-xs text-[#6b7280]">
                Демонстрационная проверка: отчёт сформирован на основе демо-данных и не является заключением банка.
              </p>
            </section>

            {/* Deal protection */}
            <section className="mt-4 rounded-2xl border border-[#e7e7e3] bg-white p-5" aria-label="Как защищена сделка">
              <h2 className="mb-3 text-lg font-bold text-[#1a1d1f]">Как защищена сделка</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f0ec] text-[#17705a]">
                    <Landmark size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#1a1d1f]">Безопасный расчёт</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#3f4548]">
                      Средства блокируются на счёте в банке (эскроу) и переводятся продавцу только после перехода
                      прав на бизнес.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f0ec] text-[#17705a]">
                    <Scale size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#1a1d1f]">Юридическое сопровождение</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#3f4548]">
                      Договор и переход прав проверяют юристы банка: скрытые долги, залоги и обременения
                      фиксируются до сделки, а не после.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f0ec] text-[#17705a]">
                    <ShieldCheck size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#1a1d1f]">Проверка до публикации</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#3f4548]">
                      Банк проверил документы, обороты и юридическую чистоту при размещении объявления — отчёт выше
                      на этой странице.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
          </div>

          {/* Right column — sticky price card */}
          <aside className="w-full shrink-0 lg:w-80">
            <div className="sticky top-20 rounded-2xl border border-[#e7e7e3] bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9ca3af]">Цена продавца</p>
              <p className="mt-1 text-2xl font-extrabold text-[#1a1d1f]">{formatRub(business.price)}</p>

              <div className="mt-4 rounded-xl bg-[#e8f0ec] p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#17705a]">Оценка БизнесМаркет</p>
                <p className="mt-1 text-sm font-bold text-[#16493c]">
                  {formatRub(business.priceRange[0])} — {formatRub(business.priceRange[1])}
                </p>
                <p className="mt-1 text-xs text-[#6b7280]">Подтверждённый ценовой диапазон по демо-данным</p>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#e7e7e3] px-3.5 py-3">
                {passed ? (
                  <ShieldCheck size={18} className="shrink-0 text-[#17705a]" />
                ) : (
                  <TriangleAlert size={18} className="shrink-0 text-[#b45309]" />
                )}
                <p className="text-xs leading-snug text-[#3f4548]">
                  {passed
                    ? 'Проверка банком пройдена при размещении объявления'
                    : 'Есть замечания по проверке — см. отчёт ниже'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                className="mt-4 h-11 w-full cursor-pointer rounded-xl bg-[#16493c] text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
              >
                Начать сделку
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite(business.id)}
                aria-pressed={isFav}
                className="mt-2.5 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e3] text-sm font-semibold text-[#3f4548] transition-colors hover:border-[#16493c] hover:text-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
              >
                <Heart size={16} className={isFav ? 'fill-[#16493c] text-[#16493c]' : ''} />
                {isFav ? 'В избранном' : 'В избранное'}
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-[#9ca3af]">
                Сделку сопровождает банк: расчёт через блокировку средств до перехода прав на бизнес.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <MobileTabbar />

      <ApplyModal business={business} open={applyOpen} onClose={() => setApplyOpen(false)} />

      <InfoModal open={docOpen !== null} onClose={() => setDocOpen(null)} title={docOpen ?? ''}>
        <p className="text-sm text-[#3f4548]">
          В учебной версии документы представлены заглушками. В полной версии здесь будет защищённый просмотр
          документа с отметкой банка о проверке.
        </p>
        <p className="mt-3 rounded-lg bg-[#f6f6f4] p-3 text-xs text-[#6b7280]">PDF · демо</p>
      </InfoModal>
    </div>
  );
}
