import React from 'react';
import {
  Zap,
  X,
  AlertTriangle,
  AlertOctagon,
  Eye,
  EyeOff,
  Play,
} from 'lucide-react';
import { SECTIONS } from '../data/sections';
import { DIAGRAMS } from '../data/diagrams';
import { ABBREVIATIONS } from '../data/abbreviations';
import { TRUE_FALSE_QUESTIONS } from '../data/trueFalse';
import { ESSAY_QUESTIONS } from '../data/essays';
import { StudyProgress } from '../types';
import { ArabicDisclosure, EnBlock, EnInline } from './BidiText';
import { SingleDiagramWorkbench } from './ShowLab';

interface CramModeViewProps {
  progress: StudyProgress;
  onExitCramMode: () => void;
  onToggleShowAllArabic: () => void;
  onRecordDiagramScore: (diagramId: string, score: number, total: number) => void;
  onNavigateSectionFull: (sectionId: string) => void;
  onOpenMistakesDrill: () => void;
}

export const CramModeView: React.FC<CramModeViewProps> = ({
  progress,
  onExitCramMode,
  onToggleShowAllArabic,
  onRecordDiagramScore,
  onNavigateSectionFull,
  onOpenMistakesDrill,
}) => {
  const totalMistakes =
    progress.mistakesQueue.tf.length +
    progress.mistakesQueue.abbr.length +
    progress.mistakesQueue.essays.length;

  return (
    <div dir="rtl" className="max-w-7xl mx-auto px-3 sm:px-6 py-6 pb-16 space-y-8">
      {/* Cram Mode Banner */}
      <div className="rounded-2xl bg-gradient-to-l from-amber-500/20 via-amber-500/10 to-transparent border border-[#F59E0B]/50 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F59E0B] text-slate-950 flex items-center justify-center shrink-0 shadow-md">
            <Zap className="w-5 h-5 fill-slate-950" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              مود زنقة الساعتين (<EnInline mono>Cram Mode</EnInline>) — مراجعة فائقة التركيز
            </h1>
            <p className="text-xs text-slate-600 dark:text-amber-200/80">
              تم إخفاء الشرح الطويل والأمثلة: أمامك فقط (1) التعريفات الـ 15، (2) الـ 4 رسمات التفاعلية، (3) الـ 25 اختصار، و(4) طابور غلطاتك النشط.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleShowAllArabic}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#1E293B] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700"
          >
            {progress.showAllArabic ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{progress.showAllArabic ? 'إخفاء العربي' : 'كشف كل العربي'}</span>
          </button>

          <button
            type="button"
            onClick={onExitCramMode}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-slate-900 text-white dark:bg-white dark:text-slate-950"
          >
            <X className="w-4 h-4" />
            <span>إنهاء مود الزنقة</span>
          </button>
        </div>
      </div>

      {/* SECTION 4 (Top Alert if active): Active Mistakes Queue */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-[#F43F5E]" />
            <span>طابور الغلطات النشط ({totalMistakes})</span>
          </h2>
          {totalMistakes > 0 && (
            <button
              type="button"
              onClick={onOpenMistakesDrill}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold bg-[#F43F5E] text-white shadow-md"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>أعد اختبار غلطاتي الآن</span>
            </button>
          )}
        </div>

        {totalMistakes === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-emerald-500/35 p-4 text-xs sm:text-sm font-bold text-emerald-700 dark:text-[#10B981]">
            لا توجد غلطات مسجّلة في طابورك حاليًا — استمر!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {progress.mistakesQueue.tf.map((id) => {
              const q = TRUE_FALSE_QUESTIONS.find((x) => x.id === id);
              if (!q) return null;
              return (
                <div
                  key={`tf-${id}`}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#1E293B] border border-rose-500/35 space-y-1"
                >
                  <EnBlock className="text-xs font-bold text-rose-500 font-mono">
                    T/F #{q.id} — Answer: {q.answer ? 'TRUE' : 'FALSE'}
                  </EnBlock>
                  <EnBlock className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                    {q.statement}
                  </EnBlock>
                  {q.correction && (
                    <EnBlock className="text-xs text-emerald-600 dark:text-[#10B981]">
                      Fix: {q.correction}
                    </EnBlock>
                  )}
                </div>
              );
            })}

            {progress.mistakesQueue.abbr.map((code) => {
              const a = ABBREVIATIONS.find((x) => x.abbr === code);
              if (!a) return null;
              return (
                <div
                  key={`abbr-${code}`}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#1E293B] border border-rose-500/35 flex items-center justify-between gap-2"
                >
                  <EnBlock className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    <span className="font-mono text-[#38BDF8] mr-2">{a.abbr}</span>
                    {a.fullForm}
                  </EnBlock>
                </div>
              );
            })}

            {progress.mistakesQueue.essays.map((eId) => {
              const e = ESSAY_QUESTIONS.find((x) => x.id === eId);
              if (!e) return null;
              return (
                <div
                  key={`essay-${eId}`}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#1E293B] border border-amber-500/40 space-y-1"
                >
                  <EnBlock className="text-xs font-mono font-bold text-[#F59E0B]">
                    Essay [{e.category} #{e.number}] — Sec {e.sectionRef}
                  </EnBlock>
                  <EnBlock className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                    {e.questionEn}
                  </EnBlock>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* SECTION 1: 15 Compressed Definitions (1 Line EN + 1 Line AR) */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
          1. كبسولة التعريفات الأساسية — الـ 15 سيكشن كاملة
        </h2>
        <div className="grid grid-cols-1 gap-2.5">
          {SECTIONS.map((sec) => {
            const isCh2 = sec.chapter === 2;
            return (
              <div
                key={sec.id}
                className="rounded-xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-3.5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigateSectionFull(sec.id)}
                    className="text-xs font-bold text-slate-500 hover:text-[#38BDF8]"
                  >
                    {sec.titleAr} ↗
                  </button>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-xs font-mono font-extrabold ${
                      isCh2
                        ? 'bg-[#38BDF8]/15 text-[#0284C7] dark:text-[#38BDF8]'
                        : 'bg-[#10B981]/15 text-emerald-700 dark:text-[#10B981]'
                    }`}
                  >
                    <EnInline mono>
                      {sec.number} {sec.titleEn}
                    </EnInline>
                  </span>
                </div>

                {/* 1-Line English Definition */}
                <EnBlock className="text-sm font-semibold text-slate-900 dark:text-white">
                  {sec.definitionEn}{' '}
                  {sec.keyRuleEn ? (
                    <span className="font-mono text-xs text-[#38BDF8] font-bold">
                      ({sec.keyRuleEn})
                    </span>
                  ) : null}
                </EnBlock>

                {/* 1-Line Arabic Summary inside Progressive Disclosure */}
                <ArabicDisclosure
                  text={sec.cramSummaryAr}
                  globalShow={progress.showAllArabic}
                  label="الخلاصة في سطر"
                  compact
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: The 4 Interactive Diagrams */}
      <section className="space-y-4">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
          2. الـ 4 رسمات التفاعلية الكاملة (<EnInline mono>Show Questions</EnInline>)
        </h2>
        <div className="space-y-5">
          {DIAGRAMS.map((diag) => (
            <SingleDiagramWorkbench
              key={diag.id}
              diagram={diag}
              bestScore={progress.diagramQuizBest[diag.id]}
              onRecordScore={onRecordDiagramScore}
              onNavigateSection={onNavigateSectionFull}
              globalShowArabic={progress.showAllArabic}
              compact
            />
          ))}
        </div>
      </section>

      {/* SECTION 3: All 25 Abbreviations Compact Grid */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
          3. الاختصارات الـ 25 كاملة (شاملة تنبيه <EnInline mono>Wi-Fi</EnInline>)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {ABBREVIATIONS.map((item) => (
            <div
              key={item.abbr}
              className={`rounded-xl bg-white dark:bg-[#1E293B] border p-3 space-y-1.5 ${
                item.trapNote
                  ? 'border-[#F59E0B] sm:col-span-2 lg:col-span-3 bg-amber-500/5'
                  : 'border-slate-200 dark:border-[#334155]'
              }`}
            >
              <div className="flex items-center justify-between gap-2" dir="ltr">
                <EnInline
                  mono
                  className="text-sm font-extrabold text-[#0284C7] dark:text-[#38BDF8]"
                >
                  {item.abbr}
                </EnInline>
                {!item.inPart2Practice && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    Main List Only
                  </span>
                )}
              </div>
              <EnBlock className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">
                {item.fullForm}
              </EnBlock>
              {item.trapNote && (
                <div className="flex items-start gap-2 pt-1">
                  <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <EnBlock className="text-xs font-semibold text-amber-800 dark:text-amber-200">
                    {item.trapNote}
                  </EnBlock>
                </div>
              )}
              <ArabicDisclosure
                text={item.arabic}
                globalShow={progress.showAllArabic}
                label="المعنى"
                compact
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
