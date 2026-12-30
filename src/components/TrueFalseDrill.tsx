import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  Target,
  Eye,
  BookOpen,
  Keyboard,
} from 'lucide-react';
import { TRUE_FALSE_QUESTIONS } from '../data/trueFalse';
import { TrueFalseQuestion } from '../types';
import { EnBlock, EnInline } from './BidiText';

interface TrueFalseDrillProps {
  tfAnswers: Record<number, { chosen: boolean; isCorrect: boolean; fixSolved?: boolean }>;
  onRecordTfAnswer: (
    questionId: number,
    chosen: boolean,
    isCorrect: boolean,
    needsFixChallenge: boolean
  ) => void;
  onMarkTfFixSolved: (questionId: number, removeFromMistakes: boolean) => void;
  onNavigateSection: (sectionId: string) => void;
  focusedQuestionId?: number | null;
  onClearFocusedQuestion?: () => void;
  mistakesOnlyIds?: number[];
}

interface SentenceSegment {
  text: string;
  isCandidate: boolean;
  isWrongTarget: boolean;
}

/**
 * Splits a statement deterministically using exact literal substrings (wrongPhrase + distractorPhrases),
 * never using random regex.
 */
function buildHuntSegments(question: TrueFalseQuestion): SentenceSegment[] {
  const statement = question.statement;
  if (!question.wrongPhrase) {
    return [{ text: statement, isCandidate: false, isWrongTarget: false }];
  }

  const phrases: { phrase: string; isWrong: boolean }[] = [
    { phrase: question.wrongPhrase, isWrong: true },
    ...(question.distractorPhrases || []).map((p) => ({ phrase: p, isWrong: false })),
  ];

  // Locate non-overlapping literal matches
  const matches: { start: number; end: number; text: string; isWrong: boolean }[] = [];

  for (const item of phrases) {
    const idx = statement.indexOf(item.phrase);
    if (idx !== -1) {
      const end = idx + item.phrase.length;
      const overlaps = matches.some((m) => idx < m.end && end > m.start);
      if (!overlaps) {
        matches.push({ start: idx, end, text: item.phrase, isWrong: item.isWrong });
      }
    }
  }

  matches.sort((a, b) => a.start - b.start);

  const segments: SentenceSegment[] = [];
  let cursor = 0;

  for (const m of matches) {
    if (m.start > cursor) {
      segments.push({
        text: statement.slice(cursor, m.start),
        isCandidate: false,
        isWrongTarget: false,
      });
    }
    segments.push({
      text: m.text,
      isCandidate: true,
      isWrongTarget: m.isWrong,
    });
    cursor = m.end;
  }

  if (cursor < statement.length) {
    segments.push({
      text: statement.slice(cursor),
      isCandidate: false,
      isWrongTarget: false,
    });
  }

  return segments;
}

function isEditableElementFocused(): boolean {
  const el = document.activeElement;
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  if ((el as HTMLElement).isContentEditable) return true;
  return false;
}

export const TrueFalseDrill: React.FC<TrueFalseDrillProps> = ({
  tfAnswers,
  onRecordTfAnswer,
  onMarkTfFixSolved,
  onNavigateSection,
  focusedQuestionId,
  onClearFocusedQuestion,
  mistakesOnlyIds,
}) => {
  const questions = useMemo(() => {
    if (mistakesOnlyIds) {
      return TRUE_FALSE_QUESTIONS.filter((q) => mistakesOnlyIds.includes(q.id));
    }
    return TRUE_FALSE_QUESTIONS;
  }, [mistakesOnlyIds]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [wrongHuntTry, setWrongHuntTry] = useState<string | null>(null);

  useEffect(() => {
    if (currentIndex >= questions.length && questions.length > 0) {
      setCurrentIndex(questions.length - 1);
    }
  }, [questions.length, currentIndex]);

  useEffect(() => {
    if (focusedQuestionId) {
      const idx = questions.findIndex((q) => q.id === focusedQuestionId);
      if (idx !== -1) {
        setCurrentIndex(idx);
      }
      if (onClearFocusedQuestion) {
        onClearFocusedQuestion();
      }
    }
  }, [focusedQuestionId, questions, onClearFocusedQuestion]);

  useEffect(() => {
    setWrongHuntTry(null);
  }, [currentIndex]);

  const currentQ = questions[currentIndex];
  const savedAnswer = currentQ ? tfAnswers[currentQ.id] : undefined;

  const needsHuntChallenge = Boolean(
    currentQ &&
      savedAnswer &&
      savedAnswer.isCorrect &&
      currentQ.answer === false &&
      !savedAnswer.fixSolved
  );

  const handleChoose = (choice: boolean) => {
    if (!currentQ) return;
    setWrongHuntTry(null);
    const isCorrect = choice === currentQ.answer;
    const needsFix = isCorrect && currentQ.answer === false;
    onRecordTfAnswer(currentQ.id, choice, isCorrect, needsFix);
  };

  const handleRevealFix = (removeFromMistakes: boolean) => {
    if (!currentQ) return;
    onMarkTfFixSolved(currentQ.id, removeFromMistakes);
  };

  // Keyboard shortcuts: T, F, Space, ArrowRight, ArrowLeft (disabled inside inputs/textareas)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditableElementFocused()) return;
      if (!currentQ) return;

      const key = e.key.toLowerCase();
      if (key === 't') {
        e.preventDefault();
        handleChoose(true);
      } else if (key === 'f') {
        e.preventDefault();
        handleChoose(false);
      } else if (e.code === 'Space') {
        e.preventDefault();
        if (needsHuntChallenge) {
          handleRevealFix(true);
        } else if (savedAnswer && currentIndex < questions.length - 1) {
          setCurrentIndex((i) => i + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        // In RTL UI, Left arrow moves forward (next)
        e.preventDefault();
        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === 'ArrowRight') {
        // In RTL UI, Right arrow moves back (previous)
        e.preventDefault();
        setCurrentIndex((i) => Math.max(0, i - 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#10B981] mx-auto mb-2" />
        <p className="text-base font-extrabold text-slate-900 dark:text-white">
          لا توجد أسئلة صح وغلط متبقية في طابور الغلطات!
        </p>
      </div>
    );
  }

  const segments = buildHuntSegments(currentQ);
  const solvedCorrectCount = questions.filter((q) => tfAnswers[q.id]?.isCorrect).length;

  return (
    <div dir="rtl" className="space-y-5">
      {/* Top Progress & Question Pills */}
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
              بنك صح وغلط + تصحيح الغلط
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-[#10B981]">
              <EnInline mono>
                {solvedCorrectCount} / {questions.length} Correct
              </EnInline>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <Keyboard className="w-3.5 h-3.5" />
            <span>اختصارات:</span>
            <EnInline mono className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
              T
            </EnInline>
            <EnInline mono className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
              F
            </EnInline>
            <EnInline mono className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
              Space
            </EnInline>
            <EnInline mono className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
              ← / →
            </EnInline>
          </div>
        </div>

        {/* Question Number Grid */}
        <div className="flex flex-wrap gap-1.5">
          {questions.map((q, idx) => {
            const ans = tfAnswers[q.id];
            const isActive = idx === currentIndex;
            let colorCls =
              'bg-slate-100 dark:bg-[#0F172A] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700';
            if (ans) {
              colorCls = ans.isCorrect
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-[#10B981] border-emerald-500/40'
                : 'bg-rose-500/20 text-rose-700 dark:text-[#F43F5E] border-rose-500/40';
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-mono font-bold border transition-all ${colorCls} ${
                  isActive ? 'ring-2 ring-[#38BDF8] scale-105' : ''
                }`}
              >
                {q.id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Question Card */}
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-xl text-xs font-mono font-extrabold bg-sky-500/15 text-[#0284C7] dark:text-[#38BDF8]">
            <EnInline mono>
              Question #{currentQ.id} of {TRUE_FALSE_QUESTIONS.length}
            </EnInline>
          </span>
          <button
            type="button"
            onClick={() => onNavigateSection(currentQ.sectionRef)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 dark:bg-[#0F172A] text-slate-600 dark:text-slate-300 hover:text-[#38BDF8] border border-slate-200 dark:border-slate-700"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <EnInline mono>Sec {currentQ.sectionRef}</EnInline>
          </button>
        </div>

        {/* Statement */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700">
          <EnBlock className="text-base sm:text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">
            {currentQ.statement}
          </EnBlock>
        </div>

        {/* True / False Action Buttons */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4" dir="ltr">
          <button
            type="button"
            onClick={() => handleChoose(true)}
            className={`py-3.5 px-4 rounded-2xl font-english font-extrabold text-sm sm:text-base border-2 transition-all flex items-center justify-center gap-2 ${
              savedAnswer?.chosen === true
                ? savedAnswer.isCorrect
                  ? 'bg-[#10B981] text-slate-950 border-[#10B981] shadow-lg shadow-emerald-500/20'
                  : 'bg-[#F43F5E] text-white border-[#F43F5E] shadow-lg shadow-rose-500/20'
                : 'bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-[#10B981]'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>True (T)</span>
          </button>

          <button
            type="button"
            onClick={() => handleChoose(false)}
            className={`py-3.5 px-4 rounded-2xl font-english font-extrabold text-sm sm:text-base border-2 transition-all flex items-center justify-center gap-2 ${
              savedAnswer?.chosen === false
                ? savedAnswer.isCorrect
                  ? 'bg-[#10B981] text-slate-950 border-[#10B981] shadow-lg shadow-emerald-500/20'
                  : 'bg-[#F43F5E] text-white border-[#F43F5E] shadow-lg shadow-rose-500/20'
                : 'bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-[#F43F5E]'
            }`}
          >
            <XCircle className="w-5 h-5" />
            <span>False (F)</span>
          </button>
        </div>

        {/* Hunt the Wrong Phrase Challenge (when statement is False and user chose False) */}
        {needsHuntChallenge && currentQ.wrongPhrase && (
          <div className="rounded-2xl bg-amber-500/10 border border-[#F59E0B]/45 p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-amber-700 dark:text-[#F59E0B]">
                <Target className="w-4 h-4" />
                <span>تحدّي الدرجة الكاملة: اصطاد الكلمة أو العبارة الغلط في الجملة!</span>
              </div>
              <button
                type="button"
                onClick={() => handleRevealFix(true)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-[#0F172A] text-amber-700 dark:text-[#F59E0B] border border-amber-500/40 hover:bg-amber-500/20"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>اكشف التصحيح</span>
              </button>
            </div>

            <EnBlock className="p-3.5 rounded-xl bg-white dark:bg-[#0F172A] border border-amber-500/30 text-sm sm:text-base leading-loose text-slate-800 dark:text-slate-100">
              {segments.map((seg, idx) => {
                if (!seg.isCandidate) {
                  return <span key={idx}>{seg.text}</span>;
                }
                const triedWrong = wrongHuntTry === seg.text;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (seg.isWrongTarget) {
                        setWrongHuntTry(null);
                        handleRevealFix(true);
                      } else {
                        setWrongHuntTry(seg.text);
                      }
                    }}
                    className={`mx-0.5 px-2.5 py-0.5 rounded-lg font-semibold border transition-all ${
                      triedWrong
                        ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/40'
                        : 'bg-amber-500/15 hover:bg-amber-500/30 text-slate-900 dark:text-amber-100 border-amber-500/45'
                    }`}
                  >
                    {seg.text}
                  </button>
                );
              })}
            </EnBlock>

            {wrongHuntTry && (
              <p className="text-xs font-bold text-rose-600 dark:text-[#F43F5E]">
                ليست هذه العبارة الخاطئة ("<EnInline>{wrongHuntTry}</EnInline>") — جرّب عبارة أخرى في الجملة أو اضغط "اكشف التصحيح".
              </p>
            )}
          </div>
        )}

        {/* Final Answer & Correction Box */}
        {savedAnswer && !needsHuntChallenge && (
          <div
            className={`rounded-2xl p-4 sm:p-5 border space-y-2.5 ${
              savedAnswer.isCorrect
                ? 'bg-emerald-500/10 border-[#10B981]/45'
                : 'bg-rose-500/10 border-[#F43F5E]/45'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {savedAnswer.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#F43F5E]" />
                )}
                <span
                  className={`text-sm font-extrabold ${
                    savedAnswer.isCorrect
                      ? 'text-emerald-800 dark:text-[#10B981]'
                      : 'text-rose-700 dark:text-[#F43F5E]'
                  }`}
                >
                  {savedAnswer.isCorrect
                    ? 'إجابة صحيحة!'
                    : 'إجابة خاطئة — تم إضافتها تلقائيًا إلى طابور الغلطات'}
                </span>
              </div>

              <EnInline
                mono
                className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold ${
                  currentQ.answer
                    ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                    : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                }`}
              >
                Official Answer: {currentQ.answer ? 'TRUE' : 'FALSE'}
              </EnInline>
            </div>

            {currentQ.wrongPhrase && (
              <EnBlock className="text-xs sm:text-sm text-rose-700 dark:text-rose-300">
                <span className="font-bold">Wrong phrase: </span>
                <span className="line-through font-mono px-1.5 py-0.5 rounded bg-rose-500/15">
                  {currentQ.wrongPhrase}
                </span>
              </EnBlock>
            )}

            {currentQ.correction && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35">
                <EnBlock className="text-xs font-mono uppercase font-bold text-emerald-700 dark:text-[#10B981] mb-1">
                  Exam Correction
                </EnBlock>
                <EnBlock className="text-sm font-semibold text-slate-900 dark:text-emerald-100">
                  {currentQ.correction}
                </EnBlock>
              </div>
            )}

            <div className="pt-1 flex items-center justify-end">
              <button
                type="button"
                onClick={() => onNavigateSection(currentQ.sectionRef)}
                className="flex items-center gap-1.5 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8] hover:underline"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>راجع الشرح في سيكشن</span>
                <EnInline mono>{currentQ.sectionRef}</EnInline>
              </button>
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-700/70 flex items-center justify-between">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-200 disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
            <span>السؤال السابق</span>
          </button>

          <button
            type="button"
            disabled={currentIndex >= questions.length - 1}
            onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#38BDF8] text-slate-950 disabled:opacity-40"
          >
            <span>السؤال التالي</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
