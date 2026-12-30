import React, { useState, useEffect } from 'react';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  RotateCcw,
  AlertCircle,
  Layers,
  Table2,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { SECTIONS } from '../data/sections';
import { COMPARISONS } from '../data/comparisons';
import { DiagramId, MasteryState, StudySection } from '../types';
import { ArabicDisclosure, EnBlock, EnInline } from './BidiText';
import { ComparisonTableCard } from './ComparisonTableCard';

interface SmartDeckProps {
  showAllArabic: boolean;
  onToggleShowAllArabic: () => void;
  sectionStatus: Record<string, MasteryState>;
  onSetSectionMastery: (sectionId: string, state: MasteryState) => void;
  focusedSectionId: string | null;
  focusedComparisonId: string | null;
  onClearFocus: () => void;
  onOpenDiagram: (diagramId: DiagramId) => void;
}

type DeckFilter = 'all' | 'ch2' | 'ch3' | 'comparisons' | 'review';

const InlineArabicNote: React.FC<{ text: string; globalShow: boolean; prefix?: string }> = ({
  text,
  globalShow,
  prefix,
}) => {
  const [open, setOpen] = useState(false);
  const visible = globalShow || open;

  return (
    <button
      type="button"
      onClick={() => setOpen((p) => !p)}
      dir="rtl"
      className="mt-1.5 w-full text-right flex items-start justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-100/70 dark:bg-slate-800/50 hover:bg-slate-200/60 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-700/60 transition-colors"
      title={visible ? 'اضغط لإخفاء الشرح العربي' : 'اضغط لكشف الشرح العربي'}
    >
      <span
        className={`text-xs leading-relaxed text-slate-700 dark:text-slate-300 transition-all ${
          visible ? 'blur-0 opacity-100' : 'blur-[4px] opacity-50 select-none'
        }`}
      >
        {prefix ? <strong className="text-sky-600 dark:text-sky-400 ml-1">{prefix}</strong> : null}
        {text}
      </span>
      <span className="text-[10px] font-bold text-sky-600 dark:text-sky-400 shrink-0 mt-0.5">
        {visible ? 'إخفاء' : 'عربي'}
      </span>
    </button>
  );
};

export const SmartDeck: React.FC<SmartDeckProps> = ({
  showAllArabic,
  onToggleShowAllArabic,
  sectionStatus,
  onSetSectionMastery,
  focusedSectionId,
  focusedComparisonId,
  onClearFocus,
  onOpenDiagram,
}) => {
  const [filter, setFilter] = useState<DeckFilter>('all');
  const [activeAnchor, setActiveAnchor] = useState<string>('2.1');

  useEffect(() => {
    if (focusedComparisonId) {
      setFilter('all');
      setTimeout(() => {
        const el = document.getElementById(`comparison-${focusedComparisonId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        onClearFocus();
      }, 120);
      return;
    }

    if (focusedSectionId) {
      setFilter('all');
      setActiveAnchor(focusedSectionId);
      setTimeout(() => {
        const el = document.getElementById(`section-${focusedSectionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        onClearFocus();
      }, 100);
    }
  }, [focusedSectionId, focusedComparisonId, onClearFocus]);

  const ch2Sections = SECTIONS.filter((s) => s.chapter === 2);
  const ch3Sections = SECTIONS.filter((s) => s.chapter === 3);

  const visibleSections = SECTIONS.filter((s) => {
    if (filter === 'ch2') return s.chapter === 2;
    if (filter === 'ch3') return s.chapter === 3;
    if (filter === 'review') return sectionStatus[s.id] === 'review';
    return true;
  });

  const jumpToSection = (sectionId: string) => {
    if (filter === 'comparisons') {
      setFilter('all');
    } else if (
      (filter === 'ch2' && sectionId.startsWith('3.')) ||
      (filter === 'ch3' && sectionId.startsWith('2.'))
    ) {
      setFilter('all');
    }
    setActiveAnchor(sectionId);
    setTimeout(() => {
      const el = document.getElementById(`section-${sectionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const renderSectionCard = (section: StudySection) => {
    const status = sectionStatus[section.id] || 'todo';
    const isCh2 = section.chapter === 2;
    const sectionComparisons = COMPARISONS.filter((c) =>
      section.comparisonIds.includes(c.id) &&
      // Show multi-section cable table once at 3.5 in section flow so it doesn't duplicate 3 times
      (c.id !== 'comp-cables-all' || section.id === '3.5') &&
      (c.id !== 'comp-guided-vs-unguided' || section.id === '3.1')
    );

    return (
      <article
        key={section.id}
        id={`section-${section.id}`}
        dir="rtl"
        className={`scroll-mt-28 rounded-2xl bg-white dark:bg-[#1E293B] border transition-all shadow-sm ${
          status === 'done'
            ? 'border-emerald-500/45 dark:border-emerald-500/40'
            : status === 'review'
            ? 'border-amber-500/55 dark:border-amber-500/50'
            : 'border-slate-200 dark:border-[#334155]'
        }`}
      >
        {/* Card Header */}
        <div
          className={`px-5 py-4 border-b border-slate-200 dark:border-[#334155] flex flex-wrap items-center justify-between gap-3 rounded-t-2xl ${
            isCh2
              ? 'bg-gradient-to-l from-sky-500/10 via-transparent to-transparent'
              : 'bg-gradient-to-l from-emerald-500/10 via-transparent to-transparent'
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-1.5 rounded-xl font-mono text-sm font-extrabold border ${
                isCh2
                  ? 'bg-[#38BDF8]/15 text-[#0284C7] dark:text-[#38BDF8] border-[#38BDF8]/35'
                  : 'bg-[#10B981]/15 text-emerald-700 dark:text-[#10B981] border-[#10B981]/35'
              }`}
            >
              <EnInline mono>Sec {section.number}</EnInline>
            </span>
            <div>
              <EnBlock className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {section.titleEn}
              </EnBlock>
              <span className="text-xs text-slate-500 dark:text-[#94A3B8]">
                {section.titleAr}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {section.diagramId && (
              <button
                type="button"
                onClick={() => onOpenDiagram(section.diagramId!)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#34D399]/15 text-emerald-700 dark:text-[#34D399] border border-[#34D399]/35 hover:bg-[#34D399]/25 transition-colors"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>افتح الرسمة التفاعلية</span>
                <EnInline mono className="text-[11px]">Show</EnInline>
              </button>
            )}

            {/* Status Toggle Buttons */}
            <div className="flex items-center rounded-xl bg-slate-100 dark:bg-[#0F172A] p-1 border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() =>
                  onSetSectionMastery(section.id, status === 'done' ? 'todo' : 'done')
                }
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  status === 'done'
                    ? 'bg-[#10B981] text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-500'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>فهمته ✓</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onSetSectionMastery(section.id, status === 'review' ? 'todo' : 'review')
                }
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  status === 'review'
                    ? 'bg-[#F59E0B] text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-amber-500'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>محتاج مراجعة</span>
              </button>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 space-y-5">
          {/* Core English Definition */}
          <div
            className={`p-4 rounded-xl border-l-4 ${
              isCh2
                ? 'border-l-[#38BDF8] bg-sky-500/5 dark:bg-sky-500/10'
                : 'border-l-[#10B981] bg-emerald-500/5 dark:bg-emerald-500/10'
            }`}
          >
            <EnBlock className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mb-1">
              Core Definition
            </EnBlock>
            <EnBlock className="text-sm sm:text-base font-semibold leading-relaxed text-slate-900 dark:text-[#F8FAFC]">
              {section.definitionEn}
            </EnBlock>
            {section.keyRuleEn && (
              <EnBlock
                mono
                className="mt-2.5 inline-block px-3 py-1 rounded-lg bg-slate-900/90 dark:bg-[#0F172A] text-[#38BDF8] text-xs sm:text-sm font-bold border border-sky-500/30"
              >
                {section.keyRuleEn}
              </EnBlock>
            )}
          </div>

          {/* Progressive Disclosure Arabic Explanation */}
          <ArabicDisclosure
            text={
              section.keyRuleAr
                ? `${section.arabicExplanation} (${section.keyRuleAr})`
                : section.arabicExplanation
            }
            globalShow={showAllArabic}
            label="الشرح العربي للتعريف (Progressive Disclosure)"
          />

          {/* Structured Blocks & Bullets */}
          <div className="grid grid-cols-1 gap-4">
            {section.blocks.map((block, bIdx) => (
              <div
                key={bIdx}
                className="rounded-xl bg-slate-50/70 dark:bg-[#0F172A]/50 border border-slate-200/80 dark:border-slate-700/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-200/70 dark:border-slate-700/60">
                  {block.headingAr && (
                    <span className="text-xs font-bold text-slate-500 dark:text-[#94A3B8]">
                      {block.headingAr}
                    </span>
                  )}
                  <EnBlock className="text-sm font-bold text-slate-900 dark:text-white">
                    {block.headingEn}
                  </EnBlock>
                </div>

                <ul className="space-y-2.5">
                  {block.bullets.map((b, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl bg-white dark:bg-[#1E293B]/80 border border-slate-200/70 dark:border-slate-700/60 p-3"
                    >
                      <EnBlock className="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                        <span
                          className={`font-bold ${
                            isCh2
                              ? 'text-sky-700 dark:text-[#38BDF8]'
                              : 'text-emerald-700 dark:text-[#10B981]'
                          }`}
                        >
                          {b.termEn}
                        </span>
                        {b.descEn ? (
                          <span className="text-slate-700 dark:text-slate-200">
                            {': '}
                            {b.descEn}
                          </span>
                        ) : null}
                        {b.formulaEn ? (
                          <span className="ml-2 px-2 py-0.5 rounded-md font-mono text-xs font-bold bg-amber-500/15 text-amber-600 dark:text-[#F59E0B] border border-amber-500/30">
                            {b.formulaEn}
                          </span>
                        ) : null}
                      </EnBlock>

                      {b.descAr && (
                        <InlineArabicNote text={b.descAr} globalShow={showAllArabic} />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Example Box */}
          {section.exampleEn && (
            <div className="rounded-xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/25 p-4 space-y-2">
              <EnBlock className="text-xs font-mono uppercase font-bold text-indigo-600 dark:text-indigo-400">
                Practical Example
              </EnBlock>
              <EnBlock className="text-sm text-slate-800 dark:text-slate-100 font-medium">
                {section.exampleEn}
              </EnBlock>
              {section.exampleAr && (
                <InlineArabicNote
                  text={section.exampleAr}
                  globalShow={showAllArabic}
                  prefix="مثال:"
                />
              )}
            </div>
          )}

          {/* Key Note Box */}
          {section.keyNoteEn && (
            <div className="rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-600 p-3.5 space-y-2">
              <EnBlock className="text-xs font-mono uppercase font-bold text-slate-500 dark:text-slate-400">
                Important Note
              </EnBlock>
              <EnBlock className="text-sm text-slate-800 dark:text-slate-100 font-medium">
                {section.keyNoteEn}
              </EnBlock>
              {section.keyNoteAr && (
                <InlineArabicNote text={section.keyNoteAr} globalShow={showAllArabic} />
              )}
            </div>
          )}

          {/* Embedded Interactive Comparison Tables */}
          {sectionComparisons.length > 0 && (
            <div className="space-y-4">
              {sectionComparisons.map((comp) => (
                <ComparisonTableCard
                  key={comp.id}
                  comparison={comp}
                  globalShowArabic={showAllArabic}
                  highlighted={focusedComparisonId === comp.id}
                />
              ))}
            </div>
          )}

          {/* Exam Focus Box (Amber #F59E0B) */}
          <div className="rounded-xl bg-amber-500/10 border border-[#F59E0B]/40 p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-amber-700 dark:text-[#F59E0B] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>التركيز في الامتحان</span>
              </span>
              <EnInline
                mono
                className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-[#F59E0B]"
              >
                Exam Focus
              </EnInline>
            </div>
            <EnBlock className="text-sm font-semibold text-slate-900 dark:text-amber-100">
              {section.examFocusEn}
            </EnBlock>
          </div>
        </div>
      </article>
    );
  };

  const reviewCount = SECTIONS.filter((s) => sectionStatus[s.id] === 'review').length;

  return (
    <div dir="rtl" className="max-w-7xl mx-auto px-3 sm:px-6 py-6 pb-24 md:pb-12">
      {/* Top Toolbar */}
      <div className="mb-6 rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        {/* Quick Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              filter === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                : 'bg-slate-100 dark:bg-[#0F172A] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            كل السيكشنات (15)
          </button>
          <button
            type="button"
            onClick={() => setFilter('ch2')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'ch2'
                ? 'bg-[#38BDF8] text-slate-950 border-sky-400'
                : 'bg-sky-500/10 text-[#0284C7] dark:text-[#38BDF8] border-sky-500/25 hover:bg-sky-500/20'
            }`}
          >
            <EnInline mono>Chapter 2 (8)</EnInline>
          </button>
          <button
            type="button"
            onClick={() => setFilter('ch3')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'ch3'
                ? 'bg-[#10B981] text-slate-950 border-emerald-400'
                : 'bg-emerald-500/10 text-emerald-700 dark:text-[#10B981] border-emerald-500/25 hover:bg-emerald-500/20'
            }`}
          >
            <EnInline mono>Chapter 3 (7)</EnInline>
          </button>
          <button
            type="button"
            onClick={() => setFilter('comparisons')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'comparisons'
                ? 'bg-[#F59E0B] text-slate-950 border-amber-400'
                : 'bg-amber-500/10 text-amber-700 dark:text-[#F59E0B] border-amber-500/30 hover:bg-amber-500/20'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" />
            <span>كل المقارنات التفاعلية ({COMPARISONS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('review')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'review'
                ? 'bg-rose-500 text-white border-rose-400'
                : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25 hover:bg-rose-500/20'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>محتاج مراجعة ({reviewCount})</span>
          </button>
        </div>

        {/* Global Show/Hide Arabic Toggle */}
        <button
          type="button"
          onClick={onToggleShowAllArabic}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
            showAllArabic
              ? 'bg-sky-500/15 text-[#0284C7] dark:text-[#38BDF8] border-[#38BDF8]/40'
              : 'bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-[#38BDF8]'
          }`}
        >
          {showAllArabic ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showAllArabic ? 'إخفاء كل الشرح العربي' : 'إظهار كل الشرح العربي'}</span>
        </button>
      </div>

      {/* Mobile Dropdown Index */}
      {filter !== 'comparisons' && (
        <div className="lg:hidden mb-4">
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
            انتقال سريع للسيكشن:
          </label>
          <select
            value={activeAnchor}
            onChange={(e) => jumpToSection(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-[#334155] text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
          >
            <optgroup label="Chapter 2 — Networks & Protocol Architectures">
              {ch2Sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.number} — {s.titleEn} ({s.titleAr})
                </option>
              ))}
            </optgroup>
            <optgroup label="Chapter 3 — Transmission Media & Impairments">
              {ch3Sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.number} — {s.titleEn} ({s.titleAr})
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      )}

      {/* Main Content Layout */}
      {filter === 'comparisons' ? (
        <div className="space-y-6">
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                بنك المقارنات التفاعلية المجمّع (Interactive Diff Cards)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                فعّل زر "اختبر نفسك (إخفاء الأعمدة)" في أي جدول لمراجعة الفروق الجوهرية بسرعة قبل الامتحان.
              </p>
            </div>
          </div>
          {COMPARISONS.map((comp) => (
            <ComparisonTableCard
              key={comp.id}
              comparison={comp}
              globalShowArabic={showAllArabic}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sticky Sidebar TOC on Desktop */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28 rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-3.5 max-h-[calc(100vh-8.5rem)] overflow-y-auto space-y-4">
            {/* Chapter 2 TOC */}
            <div>
              <div className="flex items-center justify-between px-2 mb-2">
                <span className="text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <EnInline mono>Chapter 2</EnInline>
                </span>
                <span className="text-[11px] font-mono text-slate-400">8 Secs</span>
              </div>
              <div className="space-y-1">
                {ch2Sections.map((s) => {
                  const st = sectionStatus[s.id];
                  const isCurrent = activeAnchor === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => jumpToSection(s.id)}
                      className={`w-full text-right px-2.5 py-2 rounded-xl text-xs transition-all flex items-center justify-between gap-2 ${
                        isCurrent
                          ? 'bg-[#38BDF8]/15 text-[#0284C7] dark:text-[#38BDF8] font-bold border border-[#38BDF8]/30'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <EnInline className="truncate font-medium">
                        <span className="font-mono font-bold mr-1">{s.number}</span>
                        {s.titleEn}
                      </EnInline>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          st === 'done'
                            ? 'bg-[#10B981]'
                            : st === 'review'
                            ? 'bg-[#F59E0B]'
                            : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chapter 3 TOC */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between px-2 mb-2">
                <span className="text-xs font-extrabold text-emerald-700 dark:text-[#10B981] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <EnInline mono>Chapter 3</EnInline>
                </span>
                <span className="text-[11px] font-mono text-slate-400">7 Secs</span>
              </div>
              <div className="space-y-1">
                {ch3Sections.map((s) => {
                  const st = sectionStatus[s.id];
                  const isCurrent = activeAnchor === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => jumpToSection(s.id)}
                      className={`w-full text-right px-2.5 py-2 rounded-xl text-xs transition-all flex items-center justify-between gap-2 ${
                        isCurrent
                          ? 'bg-[#10B981]/15 text-emerald-700 dark:text-[#10B981] font-bold border border-[#10B981]/30'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <EnInline className="truncate font-medium">
                        <span className="font-mono font-bold mr-1">{s.number}</span>
                        {s.titleEn}
                      </EnInline>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          st === 'done'
                            ? 'bg-[#10B981]'
                            : st === 'review'
                            ? 'bg-[#F59E0B]'
                            : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Sections Stream */}
          <div className="lg:col-span-9 space-y-6">
            {visibleSections.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-10 text-center space-y-3">
                <p className="text-base font-bold text-slate-700 dark:text-slate-200">
                  لا توجد سيكشنات معلّمة بـ "محتاج مراجعة" حاليًا.
                </p>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#38BDF8] text-slate-950"
                >
                  عرض كل السيكشنات (15)
                </button>
              </div>
            ) : (
              visibleSections.map(renderSectionCard)
            )}
          </div>
        </div>
      )}
    </div>
  );
};
