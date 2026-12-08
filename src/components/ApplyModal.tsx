import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { CheckCircle2 } from 'lucide-react';
import InfoModal from './InfoModal';
import { useAppState } from '../state';
import { type Business, formatRub } from '../data/businesses';

interface ApplyModalProps {
  business: Business;
  open: boolean;
  onClose: () => void;
}

export default function ApplyModal({ business, open, onClose }: ApplyModalProps) {
  const { addDeal } = useAppState();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [sent, setSent] = useState(false);

  const close = () => {
    setSent(false);
    setName('');
    setPhone('');
    setErrors({});
    onClose();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (name.trim().length < 2) errs.name = 'Укажите имя (минимум 2 символа)';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 11) errs.phone = 'Укажите телефон, например +7 900 123-45-67';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    addDeal({
      id: `deal-${Date.now()}`,
      businessId: business.id,
      businessTitle: business.title,
      businessPhoto: business.photo,
      price: business.price,
      buyerName: name.trim(),
      phone: phone.trim(),
      createdAt: Date.now(),
      status: 'new',
    });
    setSent(true);
  };

  return (
    <InfoModal open={open} onClose={close} title={sent ? 'Заявка отправлена' : 'Начать сделку'}>
      {sent ? (
        <div className="text-center">
          <CheckCircle2 size={44} className="mx-auto text-[#17705a]" />
          <p className="mt-3 text-sm leading-relaxed text-[#3f4548]">
            Заявка по бизнесу «{business.title}» принята. Сделка появилась в разделе «Сделки» — там виден текущий этап.
            Расчёт пройдёт через безопасную сделку банка: средства блокируются до перехода прав на бизнес.
          </p>
          <p className="mt-3 rounded-lg bg-[#f6f6f4] p-3 text-xs text-[#6b7280]">
            Демо-режим: заявка никуда не отправляется.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                close();
                navigate('/deals');
              }}
              className="inline-flex h-11 items-center rounded-full bg-[#16493c] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
            >
              Перейти в «Сделки»
            </button>
            <Link
              to="/"
              onClick={close}
              className="inline-flex h-11 items-center rounded-full border border-[#e7e7e3] px-6 text-sm font-semibold text-[#3f4548] transition-colors hover:border-[#16493c] hover:text-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
            >
              Вернуться в каталог
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <p className="mb-4 text-sm text-[#6b7280]">
            «{business.title}» · {formatRub(business.price)}
          </p>

          <label className="mb-1 block text-sm font-semibold text-[#1a1d1f]" htmlFor="apply-name">
            Имя
          </label>
          <input
            id="apply-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Как к вам обращаться"
            aria-invalid={!!errors.name}
            className="mb-1 h-11 w-full rounded-xl border border-[#e7e7e3] bg-[#f6f6f4] px-3.5 text-sm text-[#1a1d1f] focus:border-[#16493c] focus:bg-white focus:outline-none"
          />
          {errors.name && <p className="mb-2 text-xs font-medium text-[#b45309]">{errors.name}</p>}

          <label className="mb-1 mt-3 block text-sm font-semibold text-[#1a1d1f]" htmlFor="apply-phone">
            Телефон
          </label>
          <input
            id="apply-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+7 900 123-45-67"
            aria-invalid={!!errors.phone}
            className="mb-1 h-11 w-full rounded-xl border border-[#e7e7e3] bg-[#f6f6f4] px-3.5 text-sm text-[#1a1d1f] focus:border-[#16493c] focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mb-2 text-xs font-medium text-[#b45309]">{errors.phone}</p>}

          <button
            type="submit"
            className="mt-4 h-11 w-full cursor-pointer rounded-xl bg-[#16493c] text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
          >
            Отправить заявку
          </button>
          <p className="mt-3 text-center text-xs text-[#9ca3af]">
            Сделку сопровождает банк: расчёт через блокировку средств до перехода прав на бизнес.
          </p>
        </form>
      )}
    </InfoModal>
  );
}
