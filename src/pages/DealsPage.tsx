import { Link } from 'react-router';
import { ArrowRight, Check, Handshake, X } from 'lucide-react';
import Header from '../components/Header';
import MobileTabbar from '../components/MobileTabbar';
import { useAppState, DEAL_STEPS, type Deal, type DealStatus } from '../state';
import { formatRub } from '../data/businesses';

const STATUS_LABEL: Record<DealStatus, string> = {
  new: 'Заявка отправлена',
  meeting: 'Знакомство с продавцом',
  docs: 'Проверка документов',
  payment: 'Безопасный расчёт',
  done: 'Сделка завершена',
  cancelled: 'Отменена',
};

const NEXT_LABEL: Partial<Record<DealStatus, string>> = {
  new: 'Перейти к знакомству',
  meeting: 'Передать документы на проверку',
  docs: 'Перейти к расчёту',
  payment: 'Завершить сделку',
};

function DealCard({ deal }: { deal: Deal }) {
  const { advanceDeal, cancelDeal } = useAppState();
  const active = deal.status !== 'done' && deal.status !== 'cancelled';
  const currentIdx = DEAL_STEPS.findIndex((s) => s.key === deal.status);
  const created = new Date(deal.createdAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });

  return (
    <article className="rounded-2xl border border-[#e7e7e3] bg-white p-5">
      <div className="flex flex-wrap items-start gap-4">
        <Link to={`/business/${deal.businessId}`} className="shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]">
          <img src={deal.businessPhoto} alt="" className="h-20 w-28 rounded-xl object-cover" />
        </Link>
        <div className="min-w-0 flex-1">
          <Link
            to={`/business/${deal.businessId}`}
            className="rounded text-base font-bold text-[#1a1d1f] transition-colors hover:text-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            {deal.businessTitle}
          </Link>
          <p className="mt-0.5 text-sm text-[#6b7280]">
            {formatRub(deal.price)} · заявка от {created}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1.5 text-xs font-bold ${
            deal.status === 'done'
              ? 'bg-[#e8f0ec] text-[#17705a]'
              : deal.status === 'cancelled'
                ? 'bg-[#f2f2ef] text-[#6b7280]'
                : 'bg-[#fdf3e3] text-[#b45309]'
          }`}
        >
          {STATUS_LABEL[deal.status]}
        </span>
      </div>

      {/* Stepper */}
      <ol className="mt-5 flex items-center gap-1" aria-label="Этапы сделки">
        {DEAL_STEPS.map((step, i) => {
          const done = deal.status === 'done' || (deal.status !== 'cancelled' && i < currentIdx);
          const current = deal.status !== 'cancelled' && i === currentIdx;
          return (
            <li key={step.key} className="flex min-w-0 flex-1 items-center gap-1">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                  done
                    ? 'bg-[#16493c] text-white'
                    : current
                      ? 'border-2 border-[#16493c] bg-white text-[#16493c]'
                      : 'bg-[#f2f2ef] text-[#9ca3af]'
                }`}
                aria-current={current ? 'step' : undefined}
              >
                {done ? <Check size={12} /> : i + 1}
              </span>
              <span
                className={`hidden truncate text-xs font-medium sm:block ${
                  current ? 'text-[#16493c]' : done ? 'text-[#3f4548]' : 'text-[#9ca3af]'
                }`}
              >
                {step.label}
              </span>
              {i < DEAL_STEPS.length - 1 && <span className={`h-px min-w-2 flex-1 ${i < currentIdx || deal.status === 'done' ? 'bg-[#16493c]' : 'bg-[#e7e7e3]'}`} />}
            </li>
          );
        })}
      </ol>

      {deal.status === 'payment' && (
        <p className="mt-4 rounded-xl bg-[#e8f0ec] p-3.5 text-sm text-[#16493c]">
          Средства заблокированы на специальном счёте банка и будут переданы продавцу после перехода прав на бизнес.
        </p>
      )}

      {active && (
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => advanceDeal(deal.id)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#16493c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            {NEXT_LABEL[deal.status]}
            <ArrowRight size={14} />
          </button>
          <button
            type="button"
            onClick={() => cancelDeal(deal.id)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#e7e7e3] px-4 text-sm font-semibold text-[#6b7280] transition-colors hover:border-[#b45309] hover:text-[#b45309] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            <X size={14} />
            Отменить сделку
          </button>
        </div>
      )}
    </article>
  );
}

export default function DealsPage() {
  const { deals } = useAppState();

  return (
    <div className="min-h-dvh bg-[#f6f6f4]">
      <Header />
      <main className="mx-auto max-w-[900px] px-4 py-6 pb-24 md:px-6 lg:pb-6">
        <h1 className="mb-1 text-2xl font-extrabold tracking-tight text-[#1a1d1f]">Сделки</h1>
        <p className="mb-5 text-sm text-[#6b7280]">
          {deals.length === 0
            ? 'Здесь появятся ваши заявки на покупку бизнеса'
            : `${deals.length} ${deals.length === 1 ? 'сделка' : deals.length < 5 ? 'сделки' : 'сделок'} · демо-режим, этапы переключаются вручную`}
        </p>

        {deals.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-[#e7e7e3] bg-white px-6 py-16 text-center">
            <Handshake size={40} className="mb-3 text-[#c4c9c6]" />
            <p className="text-lg font-bold text-[#1a1d1f]">Пока нет сделок</p>
            <p className="mt-1 max-w-sm text-sm text-[#6b7280]">
              Откройте карточку бизнеса и нажмите «Начать сделку» — заявка появится здесь.
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex h-10 items-center rounded-full bg-[#16493c] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
            >
              Перейти к каталогу
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {deals.map((d) => (
              <DealCard key={d.id} deal={d} />
            ))}
          </div>
        )}
      </main>

      <MobileTabbar />
    </div>
  );
}
