import { useEffect, useRef, useState } from 'react';
import { Check, Loader2, TriangleAlert, FileSearch, Landmark, Scale, Wallet } from 'lucide-react';
import { type BusinessCheck } from '../data/businesses';

interface CheckModalProps {
  title: string;
  check: BusinessCheck;
  onDone: (result: 'full' | 'partial') => void;
}

const STAGE_MS = 1900;

export default function CheckModal({ title, check, onDone }: CheckModalProps) {
  const blocks = [
    { key: 'documents' as const, label: 'Проверка документов', icon: FileSearch, data: check.documents },
    { key: 'finance' as const, label: 'Анализ финансов и оборотов', icon: Landmark, data: check.finance },
    { key: 'legal' as const, label: 'Юридическая чистота', icon: Scale, data: check.legal },
    { key: 'debts' as const, label: 'Задолженности и обязательства', icon: Wallet, data: check.debts },
  ];

  const [stage, setStage] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    blocks.forEach((_, i) => {
      timers.current.push(
        setTimeout(() => {
          if (i < blocks.length - 1) {
            setStage(i + 1);
          } else {
            onDone(
              Object.values(check).every((c) => c.status === 'ok') ? 'full' : 'partial',
            );
          }
        }, STAGE_MS * (i + 1)),
      );
    });
    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progress = Math.min(100, Math.round(((stage + 0.5) / blocks.length) * 100));

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-label="Проверка бизнеса">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-xl font-bold text-[#1a1d1f]">Проверка бизнеса</h2>
        <p className="mt-1 text-sm text-[#6b7280]">{title}</p>

        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#f0f0ed]" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="h-full rounded-full bg-[#16493c] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <ul className="mt-5 space-y-3">
          {blocks.map((b, i) => {
            const done = i < stage;
            const active = i === stage;
            return (
              <li key={b.key} className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    done
                      ? b.data.status === 'ok'
                        ? 'bg-[#e8f0ec] text-[#17705a]'
                        : 'bg-[#fdf3e3] text-[#b45309]'
                      : active
                        ? 'bg-[#16493c] text-white'
                        : 'bg-[#f2f2ef] text-[#9ca3af]'
                  }`}
                >
                  {active ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : done ? (
                    b.data.status === 'ok' ? (
                      <Check size={17} />
                    ) : (
                      <TriangleAlert size={17} />
                    )
                  ) : (
                    <b.icon size={17} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className={`text-sm font-semibold ${active || done ? 'text-[#1a1d1f]' : 'text-[#9ca3af]'}`}>
                    {b.label}
                  </p>
                  {active && <p className="text-xs text-[#6b7280]">Идёт проверка…</p>}
                  {done && (
                    <p className={`text-xs ${b.data.status === 'ok' ? 'text-[#17705a]' : 'text-[#b45309]'}`}>
                      {b.data.title}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-5 rounded-lg bg-[#f6f6f4] p-3 text-xs text-[#6b7280]">
          Демонстрационная проверка: результат сформирован заранее на основе демо-данных.
        </p>
      </div>
    </div>
  );
}
