import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Upload, CheckCircle2, ShieldCheck, TriangleAlert } from 'lucide-react';
import InfoModal from './InfoModal';
import CheckModal from './CheckModal';
import { useAppState } from '../state';
import {
  INDUSTRIES,
  type Business,
  type BusinessCheck,
} from '../data/businesses';

interface SellModalProps {
  open: boolean;
  onClose: () => void;
}

const REQUIRED_DOCS = [
  { key: 'egrul', label: 'Выписка из ЕГРЮЛ' },
  { key: 'finance', label: 'Финансовая отчётность за 12 мес.' },
  { key: 'tax', label: 'Справка об отсутствии налоговой задолженности' },
];

const inputCls =
  'h-11 w-full rounded-xl border border-[#e7e7e3] bg-[#f6f6f4] px-3.5 text-sm text-[#1a1d1f] focus:border-[#16493c] focus:bg-white focus:outline-none';
const labelCls = 'mb-1 block text-sm font-semibold text-[#1a1d1f]';

const FALLBACK_PHOTO: Record<string, string> = {
  'Общепит': 'photos/cafe.jpg',
  'Розница': 'photos/retail.jpg',
  'Услуги': 'photos/barber.jpg',
  'Производство': 'photos/warehouse.jpg',
  'IT и онлайн': 'photos/saas.jpg',
  'Красота и здоровье': 'photos/salon.jpg',
  'Спорт': 'photos/gym.jpg',
};

export default function SellModal({ open, onClose }: SellModalProps) {
  const { addMyBusiness, setSection } = useAppState();
  const navigate = useNavigate();
  const photoRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: '',
    industry: INDUSTRIES[0],
    city: '',
    price: '',
    revenue: '',
    profit: '',
    age: '',
    description: '',
  });
  const [docs, setDocs] = useState<Record<string, string>>({});
  const [photo, setPhoto] = useState<{ url: string; name: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checking, setChecking] = useState(false);
  const [published, setPublished] = useState<{ id: string; result: 'full' | 'partial' } | null>(null);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const reset = () => {
    setForm({ title: '', industry: INDUSTRIES[0], city: '', price: '', revenue: '', profit: '', age: '', description: '' });
    setDocs({});
    setPhoto(null);
    setErrors({});
    setChecking(false);
    setPublished(null);
  };

  const close = () => {
    reset();
    onClose();
  };

  const docsCount = Object.keys(docs).length;
  const allDocs = docsCount === REQUIRED_DOCS.length;

  const buildCheck = (): BusinessCheck => ({
    documents: allDocs
      ? { status: 'ok', title: 'Документы в порядке', note: 'Все обязательные документы приложены и прошли формальную проверку.' }
      : { status: 'warning', title: 'Не хватает документов', note: `Приложено ${docsCount} из ${REQUIRED_DOCS.length} обязательных документов. Дозагрузите недостающие, чтобы получить значок «Проверено полностью».` },
    finance: { status: 'ok', title: 'Финансы подтверждены', note: 'Обороты по расчётному счёту соответствуют заявленной выручке (отклонение < 5%).' },
    legal: { status: 'ok', title: 'Юридическая чистота', note: 'Судебных споров, исполнительных производств и залогов не выявлено.' },
    debts: { status: 'ok', title: 'Задолженностей нет', note: 'Налоговая задолженность и долги перед контрагентами не выявлены.' },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.title.trim().length < 3) errs.title = 'Укажите название';
    if (form.city.trim().length < 2) errs.city = 'Укажите город';
    if (!(Number(form.price) > 0)) errs.price = 'Укажите цену';
    if (!(Number(form.profit) > 0)) errs.profit = 'Укажите прибыль';
    if (form.description.trim().length < 10) errs.description = 'Опишите бизнес (от 10 символов)';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setChecking(true);
  };

  const publish = (result: 'full' | 'partial') => {
    const price = Number(form.price);
    const profit = Number(form.profit);
    const id = `my-${Date.now()}`;
    const b: Business = {
      id,
      title: form.title.trim(),
      industry: form.industry,
      city: form.city.trim(),
      price,
      priceRange: [Math.round(price * 0.92), Math.round(price * 1.08)],
      monthlyRevenue: Number(form.revenue) || 0,
      monthlyProfit: profit,
      paybackMonths: Math.max(1, Math.round(price / profit)),
      ageLabel: form.age.trim() || '—',
      employees: 0,
      format: '—',
      description: form.description.trim(),
      fullDescription: [form.description.trim()],
      photo: photo?.url ?? FALLBACK_PHOTO[form.industry] ?? 'photos/retail.jpg',
      photosCount: 1,
      premium: false,
      preVerified: result === 'full',
      documents: REQUIRED_DOCS.filter((d) => docs[d.key]).map((d) => ({ name: d.label, meta: 'PDF · демо' })),
      check: buildCheck(),
    };
    addMyBusiness(b);
    setChecking(false);
    setPublished({ id, result });
  };

  const pickPhoto = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto({ url: String(reader.result), name: file.name });
    reader.readAsDataURL(file);
  };

  return (
    <>
      <InfoModal open={open && !checking} onClose={close} title={published ? 'Объявление опубликовано' : 'Разместить бизнес'} wide>
        {published ? (
          <div className="text-center">
            <CheckCircle2 size={44} className="mx-auto text-[#17705a]" />
            <p className="mt-3 text-sm leading-relaxed text-[#3f4548]">
              Проверка завершена, объявление опубликовано в каталоге.
            </p>
            <p className="mt-3 flex items-center justify-center gap-2">
              {published.result === 'full' ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f0ec] px-3 py-1.5 text-sm font-bold text-[#17705a]">
                  <ShieldCheck size={15} />
                  Проверено полностью
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf3e3] px-3 py-1.5 text-sm font-bold text-[#b45309]">
                  <TriangleAlert size={15} />
                  Требуется допроверка
                </span>
              )}
            </p>
            {published.result === 'partial' && (
              <p className="mt-3 rounded-lg bg-[#fdf8ec] p-3 text-xs text-[#8a6414]">
                Не все документы приложены — покупатели увидят, что бизнес требует допроверки.
              </p>
            )}
            <div className="mt-5 flex justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const id = published.id;
                  close();
                  navigate(`/business/${id}`);
                }}
                className="h-11 cursor-pointer rounded-xl bg-[#16493c] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
              >
                Открыть объявление
              </button>
              <button
                type="button"
                onClick={() => {
                  close();
                  setSection('mine');
                }}
                className="h-11 cursor-pointer rounded-xl border border-[#e7e7e3] px-6 text-sm font-semibold text-[#3f4548] transition-colors hover:border-[#16493c] hover:text-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
              >
                Мои объявления
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="max-h-[70vh] overflow-y-auto pr-1">
            <p className="mb-4 rounded-lg bg-[#f6f6f4] p-3 text-xs text-[#6b7280]">
              При публикации банк проверит документы и доступные данные бизнеса. По итогам объявление получит значок
              «Проверено полностью» или «Требуется допроверка».
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="sell-title">Название бизнеса</label>
                <input id="sell-title" type="text" value={form.title} onChange={set('title')} placeholder="Например: Сеть кофеен в центре" aria-invalid={!!errors.title} className={inputCls} />
                {errors.title && <p className="mt-1 text-xs font-medium text-[#b45309]">{errors.title}</p>}
              </div>

              <div>
                <label className={labelCls} htmlFor="sell-industry">Отрасль</label>
                <select id="sell-industry" value={form.industry} onChange={set('industry')} className={`${inputCls} cursor-pointer`}>
                  {INDUSTRIES.map((i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelCls} htmlFor="sell-city">Город</label>
                <input id="sell-city" type="text" value={form.city} onChange={set('city')} placeholder="Москва" aria-invalid={!!errors.city} className={inputCls} />
                {errors.city && <p className="mt-1 text-xs font-medium text-[#b45309]">{errors.city}</p>}
              </div>

              <div>
                <label className={labelCls} htmlFor="sell-price">Цена, ₽</label>
                <input id="sell-price" type="number" min={0} value={form.price} onChange={set('price')} placeholder="5 000 000" aria-invalid={!!errors.price} className={inputCls} />
                {errors.price && <p className="mt-1 text-xs font-medium text-[#b45309]">{errors.price}</p>}
              </div>

              <div>
                <label className={labelCls} htmlFor="sell-profit">Прибыль/мес., ₽</label>
                <input id="sell-profit" type="number" min={0} value={form.profit} onChange={set('profit')} placeholder="400 000" aria-invalid={!!errors.profit} className={inputCls} />
                {errors.profit && <p className="mt-1 text-xs font-medium text-[#b45309]">{errors.profit}</p>}
              </div>

              <div>
                <label className={labelCls} htmlFor="sell-revenue">Выручка/мес., ₽ <span className="font-normal text-[#9ca3af]">(необязательно)</span></label>
                <input id="sell-revenue" type="number" min={0} value={form.revenue} onChange={set('revenue')} placeholder="1 500 000" className={inputCls} />
              </div>

              <div>
                <label className={labelCls} htmlFor="sell-age">Возраст бизнеса <span className="font-normal text-[#9ca3af]">(необязательно)</span></label>
                <input id="sell-age" type="text" value={form.age} onChange={set('age')} placeholder="3 года" className={inputCls} />
              </div>

              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="sell-desc">Описание</label>
                <textarea
                  id="sell-desc"
                  value={form.description}
                  onChange={set('description')}
                  rows={3}
                  placeholder="Что продаётся, ключевые показатели, что входит в стоимость"
                  aria-invalid={!!errors.description}
                  className="w-full rounded-xl border border-[#e7e7e3] bg-[#f6f6f4] px-3.5 py-2.5 text-sm text-[#1a1d1f] focus:border-[#16493c] focus:bg-white focus:outline-none"
                />
                {errors.description && <p className="mt-1 text-xs font-medium text-[#b45309]">{errors.description}</p>}
              </div>

              <div className="sm:col-span-2">
                <span className={labelCls}>Фото <span className="font-normal text-[#9ca3af]">(необязательно)</span></span>
                <button
                  type="button"
                  onClick={() => photoRef.current?.click()}
                  className="flex h-20 w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-[#c4c9c6] text-sm text-[#6b7280] transition-colors hover:border-[#16493c] hover:text-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
                >
                  <Upload size={18} />
                  {photo ? photo.name : 'Загрузить фото'}
                </button>
                <input ref={photoRef} type="file" accept="image/*" className="hidden" onChange={(e) => pickPhoto(e.target.files?.[0])} aria-label="Загрузить фото" />
              </div>

              <fieldset className="sm:col-span-2">
                <legend className={labelCls}>
                  Документы для проверки{' '}
                  <span className={`font-normal ${allDocs ? 'text-[#17705a]' : 'text-[#9ca3af]'}`}>
                    · приложено {docsCount} из {REQUIRED_DOCS.length}
                  </span>
                </legend>
                <div className="space-y-2">
                  {REQUIRED_DOCS.map((d) => (
                    <DocUpload
                      key={d.key}
                      label={d.label}
                      fileName={docs[d.key]}
                      onPick={(name) => setDocs((prev) => ({ ...prev, [d.key]: name }))}
                    />
                  ))}
                </div>
                {!allDocs && (
                  <p className="mt-2 text-xs text-[#8a6414]">
                    Без полного комплекта документов объявление получит статус «Требуется допроверка».
                  </p>
                )}
              </fieldset>
            </div>

            <button
              type="submit"
              className="mt-5 h-11 w-full cursor-pointer rounded-xl bg-[#16493c] text-sm font-semibold text-white transition-colors hover:bg-[#0f3a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
            >
              Отправить на проверку и опубликовать
            </button>
            <p className="mt-3 text-center text-xs text-[#9ca3af]">Демо-режим: объявление сохраняется только в этом браузере.</p>
          </form>
        )}
      </InfoModal>

      {checking && (
        <CheckModal
          title={form.title.trim() || 'Новый бизнес'}
          check={buildCheck()}
          onDone={publish}
        />
      )}
    </>
  );
}

function DocUpload({ label, fileName, onPick }: { label: string; fileName?: string; onPick: (name: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#e7e7e3] px-3.5 py-2.5">
      <Upload size={15} className={fileName ? 'text-[#17705a]' : 'text-[#9ca3af]'} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-[#1a1d1f]">{label}</span>
        <span className={`text-xs ${fileName ? 'text-[#17705a]' : 'text-[#9ca3af]'}`}>{fileName ?? 'не приложен'}</span>
      </span>
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className="h-8 shrink-0 cursor-pointer rounded-lg border border-[#e7e7e3] px-3 text-xs font-semibold text-[#3f4548] transition-colors hover:border-[#16493c] hover:text-[#16493c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16493c]"
      >
        {fileName ? 'Заменить' : 'Приложить'}
      </button>
      <input ref={ref} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={(e) => e.target.files?.[0] && onPick(e.target.files[0].name)} aria-label={`Приложить: ${label}`} />
    </div>
  );
}
