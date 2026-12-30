import React, { useState, useEffect, useMemo } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  Keyboard as KeyboardIcon,
  Layers,
  Table2,
} from 'lucide-react';
import { ABBREVIATIONS } from '../data/abbreviations';
import { AbbreviationItem } from '../types';
import { ArabicDisclosure, EnBlock, EnInline } from './BidiText';

interface AbbreviationsDrillProps {
  abbrMastery: Record<string, 'known' | 'missed'>;
  onRecordAbbrAttempt: (abbr: string, isCorrect: boolean) => void;
  globalShowArabic: boolean;
  focusedAbbr?: string | null;
  onClearFocusedAbbr?: () => void;
  mistakesOnlyList?: string[];
}

type AbbrPlayMode = 'flashcards' | 'mcq' | 'typing' | 'table';
type AbbrScope = 'all' | 'part2';

function normalizeAbbrAnswer(input: string): string {
  return input
    .toLowerCase()
    .replace(/\s*\/\s*/g, '/')
    .replace(/\s*-\s*/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkTypingMatch(item: AbbreviationItem, userInput: string): boolean {
  const normUser = normalizeAbbrAnswer(userInput);
  if (!normUser) return false;
  const normOfficial = normalizeAbbrAnswer(item.fullForm);
  if (normUser === normOfficial) return true;

  // Allow without parenthetical note on Wi-Fi: "Wireless Fidelity"
  const strippedParens = normalizeAbbrAnswer(
    item.fullForm.replace(/\([^)]*\)/g, '')
  );
  if (strippedParens && normUser === strippedParens) return true;

  return false;
}

function isEditableFocused(): boolean {
  const el = document.activeElement;
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  return (
    tag === 'input' ||
    tag === 'textarea' ||
    tag === 'select' ||
    (el as HTMLElement).isContentEditable
  );
}

export const AbbreviationsDrill: React.FC<AbbreviationsDrillProps> = ({
  abbrMastery,
  onRecordAbbrAttempt,
  globalShowArabic,
  focusedAbbr,
  onClearFocusedAbbr,
  mistakesOnlyList,
}) => {
  const [scope, setScope] = useState<AbbrScope>('all');
  const [mode, setMode] = useState<AbbrPlayMode>('flashcards');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mcqChoice, setMcqChoice] = useState<string | null>(null);
  const [typedText, setTypedText] = useState('');
  const [typingSubmitted, setTypingSubmitted] = useState<null | boolean>(null);

  const items = useMemo(() => {
    if (mistakesOnlyList) {
      return ABBREVIATIONS.filter((a) => mistakesOnlyList.includes(a.abbr));
    }
    if (scope === 'part2') {
      return ABBREVIATIONS.filter((a) => a.inPart2Practice);
    }
    return ABBREVIATIONS;
  }, [scope, mistakesOnlyList]);

  useEffect(() => {
    if (currentIndex >= items.length && items.length > 0) {
      setCurrentIndex(0);
    }
  }, [items.length, currentIndex]);

  useEffect(() => {
    if (focusedAbbr) {
      setScope('all');
      const idx = ABBREVIATIONS.findIndex((a) => a.abbr === focusedAbbr);
      if (idx !== -1) {
        setCurrentIndex(idx);
        setFlipped(true);
      }
      if (onClearFocusedAbbr) {
        onClearFocusedAbbr();
      }
    }
  }, [focusedAbbr, onClearFocusedAbbr]);

  useEffect(() => {
    setFlipped(false);
    setMcqChoice(null);
    setTypedText('');
    setTypingSubmitted(null);
  }, [currentIndex, mode, scope]);

  const currentItem = items[currentIndex];

  // Build deterministic/shuffled 4 MCQ options for current item
  const mcqOptions = useMemo(() => {
    if (!currentItem) return [];
    const others = ABBREVIATIONS.filter((a) => a.abbr !== currentItem.abbr);
    // Pick 3 distractors spread around the list
    const seed = currentItem.id * 7;
    const picked: string[] = [];
    let offset = 0;
    while (picked.length < 3 && offset < others.length) {
      const candidate = others[(seed + offset * 5) % others.length].fullForm;
      if (!picked.includes(candidate)) {
        picked.push(candidate);
      }
      offset++;
    }
    const all4 = [...picked, currentItem.fullForm];
    // Deterministic order based on item id
    return all4.sort((a, b) => {
      const ha = (a.charCodeAt(0) * 17 + currentItem.id * 13) % 97;
      const hb = (b.charCodeAt(0) * 17 + currentItem.id * 13) % 97;
      return ha - hb;
    });
  }, [currentItem]);

  // Keyboard shortcuts for Flashcards mode (disabled when input/textarea focused)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isEditableFocused()) return;
      if (mode !== 'flashcards' || !currentItem) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((i) => Math.min(items.length - 1, i + 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, currentItem, items.length]);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#10B981] mx-auto mb-2" />
        <p className="text-base font-extrabold text-slate-900 dark:text-white">
          لا توجد اختصارات متبقية في طابور الغلطات!
        </p>
      </div>
    );
  }

  const knownCount = items.filter((a) => abbrMastery[a.abbr] === 'known').length;

  return (
    <div dir="rtl" className="space-y-5">
      {/* Scope Filter + Part 2 Note + Play Mode Switcher */}
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Scope filter (hidden in mistakesOnly mode) */}
          {!mistakesOnlyList ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setScope('all');
                  setCurrentIndex(0);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                  scope === 'all'
                    ? 'bg-[#38BDF8] text-slate-950 border-sky-400'
                    : 'bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                الكل (25)
              </button>
              <button
                type="button"
                onClick={() => {
                  setScope('part2');
                  setCurrentIndex(0);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                  scope === 'part2'
                    ? 'bg-[#10B981] text-slate-950 border-emerald-400'
                    : 'bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                نموذج الامتحان <EnInline mono>Part 2 (22)</EnInline>
              </button>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-[#10B981]">
                <EnInline mono>
                  Mastered: {knownCount}/{items.length}
                </EnInline>
              </span>
            </div>
          ) : (
            <div className="text-sm font-extrabold text-rose-500">
              مراجعة اختصارات طابور الغلطات ({items.length})
            </div>
          )}

          {/* Mode Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-[#0F172A] p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setMode('flashcards')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'flashcards'
                  ? 'bg-white dark:bg-[#1E293B] text-[#0284C7] dark:text-[#38BDF8] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <EnInline>Flashcards</EnInline>
            </button>
            <button
              type="button"
              onClick={() => setMode('mcq')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'mcq'
                  ? 'bg-white dark:bg-[#1E293B] text-[#0284C7] dark:text-[#38BDF8] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <ListChecks className="w-3.5 h-3.5" />
              <span>اختيار (MCQ)</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('typing')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'typing'
                  ? 'bg-white dark:bg-[#1E293B] text-[#0284C7] dark:text-[#38BDF8] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <KeyboardIcon className="w-3.5 h-3.5" />
              <span>كتابة (Typing)</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('table')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'table'
                  ? 'bg-white dark:bg-[#1E293B] text-[#0284C7] dark:text-[#38BDF8] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>الجدول الكامل</span>
            </button>
          </div>
        </div>

        {/* Important Syllabus Note about 25 vs 22 */}
        <div className="px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-slate-700 dark:text-amber-200 flex flex-wrap items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <span>ملاحظة هامة: الاختصارات الثلاثة</span>
          <EnInline mono className="px-1.5 py-0.5 rounded bg-amber-500/20 font-bold">
            LIS
          </EnInline>
          <span>و</span>
          <EnInline mono className="px-1.5 py-0.5 rounded bg-amber-500/20 font-bold">
            TCP/IP
          </EnInline>
          <span>و</span>
          <EnInline mono className="px-1.5 py-0.5 rounded bg-amber-500/20 font-bold">
            Wi-Fi
          </EnInline>
          <span>موجودة في الجدول الرئيسي المجمّع (25) وغير مكررة في تدريب نموذج الامتحان Part 2 (22).</span>
        </div>
      </div>

      {/* Mode 4: Full Reference Table */}
      {mode === 'table' ? (
        <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200">
                  <th className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 text-right">
                    #
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                    <EnBlock className="font-bold">Abbreviation</EnBlock>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                    <EnBlock className="font-bold">Full form</EnBlock>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 text-right">
                    المعنى بالعربي
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 text-center">
                    الحالة
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700/70">
                {items.map((item, idx) => {
                  const st = abbrMastery[item.abbr];
                  return (
                    <tr
                      key={item.abbr}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-4 py-2.5 font-mono text-xs text-slate-400">
                        {idx + 1}
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2" dir="ltr">
                          <EnInline
                            mono
                            className="font-extrabold text-[#0284C7] dark:text-[#38BDF8]"
                          >
                            {item.abbr}
                          </EnInline>
                          {!item.inPart2Practice && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                              Main Table
                            </span>
                          )}
                          {item.trapNote && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-[#F59E0B] border border-amber-500/40">
                              TRAP ALERT
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <EnBlock className="font-medium text-slate-800 dark:text-slate-100">
                          {item.fullForm}
                        </EnBlock>
                        {item.trapNote && (
                          <EnBlock className="mt-1.5 p-2 rounded-lg bg-amber-500/10 border border-[#F59E0B]/40 text-xs text-amber-800 dark:text-amber-200 font-medium">
                            {item.trapNote}
                          </EnBlock>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        <ArabicDisclosure
                          text={item.arabic}
                          globalShow={globalShowArabic}
                          label="المعنى"
                          compact
                        />
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        {st === 'known' ? (
                          <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-[#10B981]">
                            محفوظ ✓
                          </span>
                        ) : st === 'missed' ? (
                          <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-bold bg-rose-500/15 text-[#F43F5E]">
                            مراجعة
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Interactive Drill Card (Flashcards / MCQ / Typing) */
        <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-5 sm:p-6 shadow-sm space-y-5">
          {/* Quick Selector Strip */}
          <div className="flex flex-wrap gap-1.5">
            {items.map((item, idx) => {
              const st = abbrMastery[item.abbr];
              const isCur = idx === currentIndex;
              return (
                <button
                  key={item.abbr}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all ${
                    st === 'known'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-[#10B981] border-emerald-500/35'
                      : st === 'missed'
                      ? 'bg-rose-500/15 text-rose-700 dark:text-[#F43F5E] border-rose-500/35'
                      : 'bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  } ${isCur ? 'ring-2 ring-[#38BDF8] scale-105' : ''}`}
                >
                  <EnInline mono>{item.abbr}</EnInline>
                </button>
              );
            })}
          </div>

          {/* Trap Alert Banner for Wi-Fi */}
          {currentItem.trapNote && (
            <div className="rounded-xl bg-amber-500/15 border border-[#F59E0B]/50 p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-amber-800 dark:text-[#F59E0B] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>تنبيه سؤال مخادع (Trap Alert)</span>
                </span>
                <EnInline
                  mono
                  className="px-2 py-0.5 rounded bg-[#F59E0B] text-slate-950 text-[11px] font-extrabold"
                >
                  Wi-Fi Trap
                </EnInline>
              </div>
              <EnBlock className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-amber-100">
                {currentItem.trapNote}
              </EnBlock>
            </div>
          )}

          {/* MODE 1: FLASHCARDS */}
          {mode === 'flashcards' && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="w-full min-h-[210px] rounded-2xl bg-slate-50 dark:bg-[#0F172A] border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-[#38BDF8] p-6 flex flex-col items-center justify-center gap-3 transition-all"
              >
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>اضغط أو اضغط Space لقلب البطاقة</span>
                </span>
                <EnBlock
                  mono
                  className="text-3xl sm:text-4xl font-extrabold text-[#0284C7] dark:text-[#38BDF8]"
                >
                  {currentItem.abbr}
                </EnBlock>

                {flipped && (
                  <div className="mt-2 pt-3 border-t border-slate-200 dark:border-slate-800 w-full max-w-lg text-center space-y-2">
                    <EnBlock className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white text-center">
                      {currentItem.fullForm}
                    </EnBlock>
                  </div>
                )}
              </button>

              {flipped && (
                <ArabicDisclosure
                  text={currentItem.arabic}
                  globalShow={globalShowArabic}
                  label="المعنى بالعربي"
                  compact
                />
              )}

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onRecordAbbrAttempt(currentItem.abbr, true);
                    if (currentIndex < items.length - 1) {
                      setCurrentIndex((i) => i + 1);
                    }
                  }}
                  className="py-3 px-4 rounded-xl text-sm font-extrabold bg-[#10B981] text-slate-950 hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>حفظته تمام ✓</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRecordAbbrAttempt(currentItem.abbr, false);
                    setFlipped(true);
                  }}
                  className="py-3 px-4 rounded-xl text-sm font-extrabold bg-rose-500/15 text-[#F43F5E] border border-rose-500/35 hover:bg-rose-500/25 transition-colors flex items-center justify-center gap-2"
                >
                  <XCircle className="w-4 h-4" />
                  <span>نسيته (ضِفه لطابور الغلطات)</span>
                </button>
              </div>
            </div>
          )}

          {/* MODE 2: MCQ */}
          {mode === 'mcq' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-center space-y-1">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  اختر المصطلح الكامل الصحيح للاختصار:
                </span>
                <EnBlock
                  mono
                  className="text-3xl font-extrabold text-[#0284C7] dark:text-[#38BDF8] text-center"
                >
                  {currentItem.abbr}
                </EnBlock>
              </div>

              <div className="grid grid-cols-1 gap-2.5" dir="ltr">
                {mcqOptions.map((option) => {
                  const isChosen = mcqChoice === option;
                  const isAnswer = option === currentItem.fullForm;
                  let btnCls =
                    'bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-[#38BDF8]';

                  if (mcqChoice !== null) {
                    if (isAnswer) {
                      btnCls =
                        'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border-[#10B981]';
                    } else if (isChosen && !isAnswer) {
                      btnCls =
                        'bg-rose-500/20 text-rose-800 dark:text-rose-200 border-[#F43F5E]';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={mcqChoice !== null}
                      onClick={() => {
                        setMcqChoice(option);
                        onRecordAbbrAttempt(
                          currentItem.abbr,
                          option === currentItem.fullForm
                        );
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl font-english font-semibold text-sm sm:text-base border-2 transition-all flex items-center justify-between gap-2 ${btnCls}`}
                    >
                      <span>{option}</span>
                      {mcqChoice !== null && isAnswer && (
                        <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                      )}
                      {mcqChoice !== null && isChosen && !isAnswer && (
                        <XCircle className="w-5 h-5 text-[#F43F5E] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {mcqChoice !== null && (
                <ArabicDisclosure
                  text={currentItem.arabic}
                  globalShow={globalShowArabic}
                  label="المعنى بالعربي"
                  compact
                />
              )}
            </div>
          )}

          {/* MODE 3: TYPING */}
          {mode === 'typing' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!typedText.trim()) return;
                const ok = checkTypingMatch(currentItem, typedText);
                setTypingSubmitted(ok);
                onRecordAbbrAttempt(currentItem.abbr, ok);
              }}
              className="space-y-4"
            >
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-center space-y-1">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  اكتب الـ Full Form بالإنجليزي (لا يهم حالة الأحرف أو المسافات الزائدة):
                </span>
                <EnBlock
                  mono
                  className="text-3xl font-extrabold text-[#0284C7] dark:text-[#38BDF8] text-center"
                >
                  {currentItem.abbr}
                </EnBlock>
              </div>

              <div dir="ltr" className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  dir="ltr"
                  value={typedText}
                  onChange={(e) => {
                    setTypedText(e.target.value);
                    if (typingSubmitted !== null) setTypingSubmitted(null);
                  }}
                  placeholder="Write the full form in English..."
                  className="flex-1 px-4 py-3 rounded-xl font-english text-sm sm:text-base bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl font-bold text-sm bg-[#38BDF8] text-slate-950 hover:bg-sky-400 transition-colors"
                >
                  تحقق من الإجابة
                </button>
              </div>

              {typingSubmitted !== null && (
                <div
                  className={`p-4 rounded-xl border space-y-2 ${
                    typingSubmitted
                      ? 'bg-emerald-500/10 border-[#10B981]/45'
                      : 'bg-rose-500/10 border-[#F43F5E]/45'
                  }`}
                >
                  <div className="flex items-center gap-2 font-extrabold text-sm">
                    {typingSubmitted ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                        <span className="text-emerald-700 dark:text-[#10B981]">
                          إجابة صحيحة ومطابقة!
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-[#F43F5E]" />
                        <span className="text-rose-700 dark:text-[#F43F5E]">
                          تحتاج مراجعة — تم إضافتها لطابور الغلطات. الإجابة الرسمية:
                        </span>
                      </>
                    )}
                  </div>
                  <EnBlock className="text-base font-bold text-slate-900 dark:text-white">
                    {currentItem.fullForm}
                  </EnBlock>
                  <ArabicDisclosure
                    text={currentItem.arabic}
                    globalShow={globalShowArabic}
                    label="المعنى بالعربي"
                    compact
                  />
                </div>
              )}
            </form>
          )}

          {/* Footer Navigation */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-700/70 flex items-center justify-between">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-200 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
              <span>السابق</span>
            </button>

            <span className="text-xs font-mono text-slate-400">
              <EnInline mono>
                {currentIndex + 1} / {items.length}
              </EnInline>
            </span>

            <button
              type="button"
              disabled={currentIndex >= items.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(items.length - 1, i + 1))}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#38BDF8] text-slate-950 disabled:opacity-40"
            >
              <span>التالي</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
