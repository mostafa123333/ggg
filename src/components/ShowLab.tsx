import React, { useState, useEffect, useMemo } from 'react';
import {
  Compass,
  HelpCircle,
  RotateCcw,
  CheckCircle2,
  BookOpen,
  Sparkles,
  Award,
  MousePointerClick,
} from 'lucide-react';
import { DIAGRAMS } from '../data/diagrams';
import { DiagramId, DiagramSpec } from '../types';
import { DiagramCanvas, QuizSlotState } from './DiagramCanvas';
import { ArabicDisclosure, EnBlock, EnInline } from './BidiText';

interface ShowLabProps {
  initialDiagramId?: DiagramId | null;
  onClearInitialDiagram?: () => void;
  diagramQuizBest: Record<string, { score: number; total: number }>;
  onRecordDiagramScore: (diagramId: string, score: number, total: number) => void;
  onNavigateSection: (sectionId: string) => void;
  globalShowArabic: boolean;
  compactEmbed?: boolean;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const SingleDiagramWorkbench: React.FC<{
  diagram: DiagramSpec;
  bestScore?: { score: number; total: number };
  onRecordScore: (diagramId: string, score: number, total: number) => void;
  onNavigateSection: (sectionId: string) => void;
  globalShowArabic: boolean;
  compact?: boolean;
}> = ({
  diagram,
  bestScore,
  onRecordScore,
  onNavigateSection,
  globalShowArabic,
  compact = false,
}) => {
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore');
  const [selectedPartId, setSelectedPartId] = useState<string>(diagram.parts[0]?.id || '');
  const [quizSlots, setQuizSlots] = useState<Record<string, QuizSlotState>>({});
  const [activeChipPartId, setActiveChipPartId] = useState<string | null>(null);
  const [chipOrder, setChipOrder] = useState<string[]>(() =>
    diagram.parts.filter((p) => p.inQuiz).map((p) => p.id)
  );
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    setSelectedPartId(diagram.parts[0]?.id || '');
    setMode('explore');
    setQuizSlots({});
    setActiveChipPartId(null);
    setChipOrder(diagram.parts.filter((p) => p.inQuiz).map((p) => p.id));
    setAttempts(0);
  }, [diagram]);

  const startQuiz = () => {
    const quizPartIds = diagram.parts.filter((p) => p.inQuiz).map((p) => p.id);
    const shuffled = shuffleArray(quizPartIds);
    setChipOrder(shuffled);
    setQuizSlots({});
    setActiveChipPartId(shuffled[0] || null);
    setAttempts(0);
    setMode('quiz');
  };

  const quizParts = useMemo(
    () => diagram.parts.filter((p) => p.inQuiz),
    [diagram.parts]
  );

  const correctlyPlacedIds = useMemo(() => {
    const set = new Set<string>();
    Object.entries(quizSlots).forEach(([, state]) => {
      if (state.status === 'correct' && state.placedPartId) {
        set.add(state.placedPartId);
      }
    });
    return set;
  }, [quizSlots]);

  const placePartOnSlot = (targetSlotPartId: string, chosenPartId: string) => {
    if (quizSlots[targetSlotPartId]?.status === 'correct') return;

    const isCorrect = targetSlotPartId === chosenPartId;
    const nextSlots: Record<string, QuizSlotState> = {
      ...quizSlots,
      [targetSlotPartId]: {
        placedPartId: chosenPartId,
        status: isCorrect ? 'correct' : 'wrong',
      },
    };
    setQuizSlots(nextSlots);
    setAttempts((a) => a + 1);

    const nextCorrectCount = Object.values(nextSlots).filter(
      (s) => s.status === 'correct'
    ).length;

    if (isCorrect) {
      const remaining = chipOrder.filter(
        (id) =>
          id !== chosenPartId &&
          !Object.values(nextSlots).some(
            (s) => s.status === 'correct' && s.placedPartId === id
          )
      );
      setActiveChipPartId(remaining[0] || null);
    }

    onRecordScore(diagram.id, nextCorrectCount, quizParts.length);
  };

  const handleSlotClick = (targetSlotPartId: string) => {
    if (!activeChipPartId) return;
    placePartOnSlot(targetSlotPartId, activeChipPartId);
  };

  const selectedPart =
    diagram.parts.find((p) => p.id === selectedPartId) || diagram.parts[0];

  const correctCount = correctlyPlacedIds.size;
  const totalQuizCount = quizParts.length;
  const allSolved = mode === 'quiz' && correctCount === totalQuizCount;

  return (
    <div
      dir="rtl"
      className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] shadow-sm overflow-hidden"
    >
      {/* Diagram Header */}
      <div className="px-5 py-4 border-b border-slate-200 dark:border-[#334155] flex flex-wrap items-center justify-between gap-3 bg-slate-50/70 dark:bg-slate-800/40">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-lg text-xs font-mono font-extrabold ${
                diagram.chapter === 2
                  ? 'bg-[#38BDF8]/15 text-[#0284C7] dark:text-[#38BDF8]'
                  : 'bg-[#10B981]/15 text-emerald-700 dark:text-[#10B981]'
              }`}
            >
              <EnInline mono>Sec {diagram.sectionRef}</EnInline>
            </span>
            <EnInline className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {diagram.titleEn}
            </EnInline>
            {bestScore && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-[#10B981] border border-emerald-500/30">
                <EnInline mono>
                  Best: {bestScore.score}/{bestScore.total}
                </EnInline>
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-[#94A3B8] mt-0.5">
            {diagram.titleAr}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateSection(diagram.sectionRef)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#38BDF8]"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>السيكشن</span>
          </button>

          <div className="flex items-center rounded-xl bg-slate-200/80 dark:bg-[#0F172A] p-1 border border-slate-300 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setMode('explore')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'explore'
                  ? 'bg-[#38BDF8] text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>استكشاف (Explore)</span>
            </button>
            <button
              type="button"
              onClick={startQuiz}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'quiz'
                  ? 'bg-[#10B981] text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>اختبار التسميات (Label Quiz)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quiz Bank Bar (when in Label Quiz mode) */}
      {mode === 'quiz' && (
        <div className="px-5 py-3.5 bg-emerald-500/5 dark:bg-emerald-500/10 border-b border-emerald-500/25 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
              <MousePointerClick className="w-4 h-4 text-[#10B981]" />
              <span>
                اختر البطاقة من البنك بالأسفل ثم اضغط على الخانة المناسبة على الرسمة (أو اسحبها Drag & Drop):
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold text-[#10B981]">
                <EnInline mono>
                  Score: {correctCount} / {totalQuizCount}
                </EnInline>
              </span>
              {attempts > 0 && (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  المحاولات: {attempts}
                </span>
              )}
              <button
                type="button"
                onClick={startQuiz}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة المحاولة</span>
              </button>
            </div>
          </div>

          {allSolved ? (
            <div className="p-3 rounded-xl bg-emerald-500/20 border border-[#10B981] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                <Award className="w-5 h-5" />
                <span>ممتاز! قفّلت كل تسميات الرسمة بنجاح ({totalQuizCount}/{totalQuizCount}).</span>
              </div>
              <button
                type="button"
                onClick={startQuiz}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#10B981] text-slate-950"
              >
                اختبر مرة أخرى
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {chipOrder.map((partId) => {
                const part = diagram.parts.find((p) => p.id === partId);
                if (!part) return null;
                const isSolved = correctlyPlacedIds.has(partId);
                const isSelectedChip = activeChipPartId === partId;

                return (
                  <button
                    key={partId}
                    type="button"
                    disabled={isSolved}
                    draggable={!isSolved}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', partId);
                      setActiveChipPartId(partId);
                    }}
                    onClick={() => setActiveChipPartId(partId)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      isSolved
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 line-through opacity-60 cursor-not-allowed'
                        : isSelectedChip
                        ? 'bg-[#F59E0B] text-slate-950 border-amber-400 shadow-md scale-105'
                        : 'bg-white dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-600 hover:border-[#F59E0B]'
                    }`}
                  >
                    <EnInline>{part.quizChipLabel}</EnInline>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Main Content Grid: SVG Canvas + Side Details Panel */}
      <div
        className={`p-4 sm:p-5 grid grid-cols-1 ${
          compact ? 'xl:grid-cols-12' : 'lg:grid-cols-12'
        } gap-5 items-start`}
      >
        <div className={compact ? 'xl:col-span-8' : 'lg:col-span-8'}>
          <DiagramCanvas
            diagram={diagram}
            mode={mode}
            selectedPartId={selectedPartId}
            onSelectPart={setSelectedPartId}
            quizSlots={quizSlots}
            activeChipPartId={activeChipPartId}
            onSlotClick={handleSlotClick}
            onSlotDrop={placePartOnSlot}
          />
        </div>

        {/* Side Inspection & Exam One-Liner Panel */}
        <div className={`${compact ? 'xl:col-span-4' : 'lg:col-span-4'} space-y-4`}>
          {mode === 'explore' && selectedPart ? (
            <div className="rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-amber-600 dark:text-[#F59E0B]">
                  الجزء المحدد حاليًا
                </span>
                <span className="text-[11px] text-slate-400">اضغط أي جزء على الرسمة</span>
              </div>

              <EnBlock className="text-base font-extrabold text-slate-900 dark:text-white">
                {selectedPart.labelEn}
              </EnBlock>

              {selectedPart.detailsEn && (
                <EnBlock
                  mono
                  className="inline-block px-2.5 py-1 rounded-lg text-xs font-bold bg-sky-500/15 text-[#0284C7] dark:text-[#38BDF8] border border-sky-500/30"
                >
                  {selectedPart.detailsEn}
                </EnBlock>
              )}

              <EnBlock className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {selectedPart.roleEn}
              </EnBlock>

              <ArabicDisclosure
                text={selectedPart.roleAr}
                globalShow={globalShowArabic}
                label="الوظيفة بالعربي"
                compact
              />

              {/* Quick part selector pills */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                  كل أجزاء الرسمة ({diagram.parts.length}):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {diagram.parts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPartId(p.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors border ${
                        selectedPartId === p.id
                          ? 'bg-amber-500/20 text-amber-700 dark:text-[#F59E0B] border-amber-500/50'
                          : 'bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500/40'
                      }`}
                    >
                      <EnInline>{p.quizChipLabel}</EnInline>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#10B981]">
                <CheckCircle2 className="w-4 h-4" />
                <span>تعليمات سؤال الرسم (Show)</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                في الامتحان يُطلب منك رسم الشكل وكتابة التسميات الصحيحة بالإنجليزي ثم إضافة سطر شرح مختصر جدًا تحت الرسمة.
              </p>
            </div>
          )}

          {/* Exam Short Line Box */}
          <div className="rounded-2xl bg-emerald-500/10 border border-[#34D399]/40 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-emerald-700 dark:text-[#34D399] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>السطر المختصر للكتابة في الامتحان</span>
              </span>
              <EnInline
                mono
                className="text-[11px] font-bold text-emerald-700 dark:text-[#34D399]"
              >
                Show Caption
              </EnInline>
            </div>
            <EnBlock className="text-xs sm:text-sm font-semibold leading-relaxed text-slate-900 dark:text-emerald-100">
              {diagram.examOneLinerEn}
            </EnBlock>
            <ArabicDisclosure
              text={diagram.examOneLinerAr}
              globalShow={globalShowArabic}
              label="معنى السطر المختصر"
              compact
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const ShowLab: React.FC<ShowLabProps> = ({
  initialDiagramId,
  onClearInitialDiagram,
  diagramQuizBest,
  onRecordDiagramScore,
  onNavigateSection,
  globalShowArabic,
}) => {
  const [selectedId, setSelectedId] = useState<DiagramId | 'all'>(
    initialDiagramId || 'tcpip'
  );

  useEffect(() => {
    if (initialDiagramId) {
      setSelectedId(initialDiagramId);
      if (onClearInitialDiagram) {
        onClearInitialDiagram();
      }
    }
  }, [initialDiagramId, onClearInitialDiagram]);

  const displayedDiagrams =
    selectedId === 'all'
      ? DIAGRAMS
      : DIAGRAMS.filter((d) => d.id === selectedId);

  return (
    <div dir="rtl" className="max-w-7xl mx-auto px-3 sm:px-6 py-6 pb-24 md:pb-12 space-y-6">
      {/* Selector Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div>
          <h1 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            مختبر الرسمات التفاعلي — <EnInline mono>Show Lab (4 Diagrams)</EnInline>
          </h1>
          <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
            استكشف أجزاء كل رسمة ووظيفتها، ثم اختبر حفظك للتسميات الإنجليزية في وضع Label Quiz.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {DIAGRAMS.map((d) => {
            const active = selectedId === d.id;
            const best = diagramQuizBest[d.id];
            const mastered = best && best.score === best.total;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedId(d.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
                  active
                    ? 'bg-[#34D399]/20 text-emerald-800 dark:text-[#34D399] border-[#34D399] shadow-sm'
                    : 'bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#34D399]/50'
                }`}
              >
                <EnInline>{d.titleEn.split(' (')[0]}</EnInline>
                {mastered && <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
              selectedId === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 border-transparent'
                : 'bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            عرض الـ 4 رسمات معًا
          </button>
        </div>
      </div>

      {/* Active Diagram(s) */}
      <div className="space-y-6">
        {displayedDiagrams.map((diagram) => (
          <SingleDiagramWorkbench
            key={diagram.id}
            diagram={diagram}
            bestScore={diagramQuizBest[diagram.id]}
            onRecordScore={onRecordDiagramScore}
            onNavigateSection={onNavigateSection}
            globalShowArabic={globalShowArabic}
          />
        ))}
      </div>
    </div>
  );
};
