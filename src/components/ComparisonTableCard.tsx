import React, { useState } from 'react';
import { Eye, EyeOff, Sparkles, Table2 } from 'lucide-react';
import { InteractiveComparison } from '../types';
import { EnBlock, EnInline } from './BidiText';

interface ComparisonTableCardProps {
  comparison: InteractiveComparison;
  globalShowArabic: boolean;
  highlighted?: boolean;
}

export const ComparisonTableCard: React.FC<ComparisonTableCardProps> = ({
  comparison,
  globalShowArabic,
  highlighted = false,
}) => {
  const [testMode, setTestMode] = useState(false);
  const [revealedCells, setRevealedCells] = useState<Record<string, boolean>>({});
  const [revealedArabicCells, setRevealedArabicCells] = useState<Record<string, boolean>>({});

  const toggleTestMode = () => {
    if (testMode) {
      setTestMode(false);
      setRevealedCells({});
    } else {
      setTestMode(true);
      setRevealedCells({});
    }
  };

  const revealAllInTest = () => {
    const all: Record<string, boolean> = {};
    comparison.rows.forEach((row, rIdx) => {
      row.forEach((_, cIdx) => {
        if (cIdx > 0) {
          all[`${rIdx}-${cIdx}`] = true;
        }
      });
    });
    setRevealedCells(all);
  };

  const toggleCell = (rIdx: number, cIdx: number) => {
    const key = `${rIdx}-${cIdx}`;
    if (testMode && cIdx > 0) {
      setRevealedCells((prev) => ({ ...prev, [key]: !prev[key] }));
      return;
    }
    setRevealedArabicCells((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const accentBorder =
    comparison.chapter === 2
      ? 'border-sky-500/30 dark:border-sky-500/30'
      : 'border-emerald-500/30 dark:border-emerald-500/30';

  const accentBadge =
    comparison.chapter === 2
      ? 'bg-sky-500/15 text-[#38BDF8]'
      : 'bg-emerald-500/15 text-[#10B981]';

  return (
    <div
      id={`comparison-${comparison.id}`}
      dir="rtl"
      className={`rounded-2xl bg-slate-50/90 dark:bg-[#0F172A]/70 border ${accentBorder} ${
        highlighted ? 'ring-2 ring-[#F59E0B]' : ''
      } overflow-hidden transition-all`}
    >
      {/* Header */}
      <div className="px-4 py-3 bg-slate-100/80 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Table2
            className={`w-4 h-4 shrink-0 ${
              comparison.chapter === 2 ? 'text-[#38BDF8]' : 'text-[#10B981]'
            }`}
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <EnInline className="text-sm font-bold text-slate-900 dark:text-white">
                {comparison.titleEn}
              </EnInline>
              <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${accentBadge}`}>
                <EnInline mono>Sec {comparison.sectionRefs.join(', ')}</EnInline>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {comparison.titleAr}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {testMode && (
            <button
              type="button"
              onClick={revealAllInTest}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/15 text-[#10B981] hover:bg-emerald-500/25 border border-emerald-500/30 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>كشف الكل</span>
            </button>
          )}
          <button
            type="button"
            onClick={toggleTestMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              testMode
                ? 'bg-[#F59E0B] text-slate-950 border-amber-400 shadow-sm'
                : 'bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:border-[#F59E0B]'
            }`}
          >
            {testMode ? <EyeOff className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />}
            <span>{testMode ? 'إنهاء الاختبار' : 'اختبر نفسك (إخفاء الأعمدة)'}</span>
          </button>
        </div>
      </div>

      {testMode && (
        <div className="px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 font-semibold">
          وضع الاختبار الذاتي نشط: فكّر في القيمة المقابلة للعمود الأول ثم اضغط على أي خلية مخفية لكشف إجابتها فورًا.
        </div>
      )}

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-slate-200/60 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200">
              {comparison.headers.map((h, idx) => (
                <th
                  key={idx}
                  className="px-3.5 py-2.5 border-b border-slate-200 dark:border-slate-700 font-bold"
                >
                  {h.lang === 'en' ? (
                    <EnBlock className="text-xs sm:text-sm font-bold">{h.label}</EnBlock>
                  ) : (
                    <div dir="rtl" className="text-right text-xs sm:text-sm font-bold">
                      {h.label}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700/70">
            {comparison.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-slate-100/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                {row.map((cell, cIdx) => {
                  const key = `${rIdx}-${cIdx}`;
                  const hiddenByTest = testMode && cIdx > 0 && !revealedCells[key];
                  const isArabicCell = cell.lang === 'ar';
                  const arabicVisible =
                    !isArabicCell || globalShowArabic || revealedArabicCells[key] || (testMode && revealedCells[key]);

                  if (hiddenByTest) {
                    return (
                      <td key={cIdx} className="p-2 align-middle">
                        <button
                          type="button"
                          onClick={() => toggleCell(rIdx, cIdx)}
                          className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-dashed border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>اضغط لكشف الإجابة</span>
                        </button>
                      </td>
                    );
                  }

                  return (
                    <td
                      key={cIdx}
                      className={`px-3.5 py-2.5 align-top ${
                        cIdx === 0
                          ? 'bg-slate-100/60 dark:bg-slate-800/40 font-semibold'
                          : ''
                      }`}
                    >
                      {cell.lang === 'en' ? (
                        <EnBlock
                          mono={cell.mono}
                          className={`text-xs sm:text-sm leading-relaxed ${
                            cIdx === 0
                              ? 'font-bold text-slate-900 dark:text-white'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {cell.text}
                        </EnBlock>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleCell(rIdx, cIdx)}
                          dir="rtl"
                          className="w-full text-right group"
                          title={arabicVisible ? 'اضغط لإخفاء العربي' : 'اضغط لكشف العربي'}
                        >
                          <span
                            className={`block text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 transition-all ${
                              arabicVisible
                                ? 'blur-0 opacity-100'
                                : 'blur-[4px] opacity-55 select-none'
                            }`}
                          >
                            {cell.text}
                          </span>
                          {!arabicVisible && (
                            <span className="inline-block mt-0.5 text-[10px] font-bold text-sky-500">
                              اضغط لكشف الشرح العربي
                            </span>
                          )}
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
