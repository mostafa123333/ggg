import React, { useMemo } from 'react';
import { Search, X, BookOpen, Hash, CheckCircle2, FileText } from 'lucide-react';
import { SECTIONS } from '../data/sections';
import { ABBREVIATIONS } from '../data/abbreviations';
import { TRUE_FALSE_QUESTIONS } from '../data/trueFalse';
import { ESSAY_QUESTIONS } from '../data/essays';
import { EnBlock, EnInline } from './BidiText';

interface SearchResultsDropdownProps {
  query: string;
  onClear: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateAbbr: (abbr: string) => void;
  onNavigateTf: (questionId: number) => void;
  onNavigateEssay: (essayId: string) => void;
}

export const SearchResultsDropdown: React.FC<SearchResultsDropdownProps> = ({
  query,
  onClear,
  onNavigateSection,
  onNavigateAbbr,
  onNavigateTf,
  onNavigateEssay,
}) => {
  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return null;

    const matchedSections = SECTIONS.filter(
      (s) =>
        s.number.toLowerCase().includes(q) ||
        s.titleEn.toLowerCase().includes(q) ||
        s.titleAr.toLowerCase().includes(q) ||
        s.definitionEn.toLowerCase().includes(q) ||
        s.arabicExplanation.toLowerCase().includes(q) ||
        s.examFocusEn.toLowerCase().includes(q)
    ).slice(0, 5);

    const matchedAbbrs = ABBREVIATIONS.filter(
      (a) =>
        a.abbr.toLowerCase().includes(q) ||
        a.fullForm.toLowerCase().includes(q) ||
        a.arabic.toLowerCase().includes(q)
    ).slice(0, 5);

    const matchedTf = TRUE_FALSE_QUESTIONS.filter(
      (t) =>
        t.statement.toLowerCase().includes(q) ||
        (t.correction && t.correction.toLowerCase().includes(q))
    ).slice(0, 4);

    const matchedEssays = ESSAY_QUESTIONS.filter(
      (e) =>
        e.questionEn.toLowerCase().includes(q) ||
        e.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 4);

    const total =
      matchedSections.length +
      matchedAbbrs.length +
      matchedTf.length +
      matchedEssays.length;

    return { matchedSections, matchedAbbrs, matchedTf, matchedEssays, total };
  }, [q]);

  if (!q || !results) return null;

  return (
    <div
      dir="rtl"
      className="absolute top-full mt-2 left-0 right-0 z-50 max-h-[72vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] shadow-2xl p-3 space-y-3"
    >
      <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-200 dark:border-slate-700">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5" />
          نتائج البحث ({results.total})
        </span>
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-slate-400 hover:text-rose-500 flex items-center gap-1"
        >
          <span>إغلاق</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {results.total === 0 && (
        <div className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
          لا توجد نتائج مطابقة لـ "{query}" في منهج Chapter 2 & Chapter 3.
        </div>
      )}

      {results.matchedSections.length > 0 && (
        <div>
          <div className="px-2 mb-1.5 text-[11px] font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>السيكشنات الدراسية</span>
          </div>
          <div className="space-y-1">
            {results.matchedSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  onNavigateSection(sec.id);
                  onClear();
                }}
                className="w-full text-right p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {sec.titleAr}
                  </span>
                  <EnInline
                    mono
                    className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                      sec.chapter === 2
                        ? 'bg-sky-500/15 text-sky-500'
                        : 'bg-emerald-500/15 text-emerald-500'
                    }`}
                  >
                    {sec.number} {sec.titleEn}
                  </EnInline>
                </div>
                <EnBlock className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                  {sec.definitionEn}
                </EnBlock>
              </button>
            ))}
          </div>
        </div>
      )}

      {results.matchedAbbrs.length > 0 && (
        <div>
          <div className="px-2 mb-1.5 text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
            <Hash className="w-3.5 h-3.5" />
            <span>الاختصارات</span>
          </div>
          <div className="space-y-1">
            {results.matchedAbbrs.map((item) => (
              <button
                key={item.abbr}
                type="button"
                onClick={() => {
                  onNavigateAbbr(item.abbr);
                  onClear();
                }}
                className="w-full text-right p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-xs text-slate-600 dark:text-slate-300">
                  {item.arabic}
                </span>
                <EnInline className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  <span className="font-mono font-bold text-amber-500">{item.abbr}</span>
                  {' — '}
                  {item.fullForm}
                </EnInline>
              </button>
            ))}
          </div>
        </div>
      )}

      {results.matchedEssays.length > 0 && (
        <div>
          <div className="px-2 mb-1.5 text-[11px] font-bold text-blue-500 flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" />
            <span>أسئلة المقالي</span>
          </div>
          <div className="space-y-1">
            {results.matchedEssays.map((essay) => (
              <button
                key={essay.id}
                type="button"
                onClick={() => {
                  onNavigateEssay(essay.id);
                  onClear();
                }}
                className="w-full p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
              >
                <EnBlock className="text-xs text-slate-700 dark:text-slate-200">
                  <span className="font-mono font-bold text-sky-500 mr-1.5">
                    [{essay.category}]
                  </span>
                  {essay.questionEn}
                </EnBlock>
              </button>
            ))}
          </div>
        </div>
      )}

      {results.matchedTf.length > 0 && (
        <div>
          <div className="px-2 mb-1.5 text-[11px] font-bold text-emerald-500 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>صح وغلط</span>
          </div>
          <div className="space-y-1">
            {results.matchedTf.map((tf) => (
              <button
                key={tf.id}
                type="button"
                onClick={() => {
                  onNavigateTf(tf.id);
                  onClear();
                }}
                className="w-full p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
              >
                <EnBlock className="text-xs text-slate-700 dark:text-slate-200">
                  <span className="font-mono font-bold text-emerald-500 mr-1.5">
                    #{tf.id}
                  </span>
                  {tf.statement}
                </EnBlock>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
