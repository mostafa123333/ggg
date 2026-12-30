import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Hash,
  FileText,
  AlertOctagon,
  Play,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import {
  DiagramId,
  DrillSubTab,
  MasteryState,
  StudyProgress,
} from '../types';
import { TRUE_FALSE_QUESTIONS } from '../data/trueFalse';
import { ABBREVIATIONS } from '../data/abbreviations';
import { ESSAY_QUESTIONS } from '../data/essays';
import { TrueFalseDrill } from './TrueFalseDrill';
import { AbbreviationsDrill } from './AbbreviationsDrill';
import { EssayTrainer } from './EssayTrainer';
import { EnBlock } from './BidiText';

interface DrillArenaProps {
  activeSubTab: DrillSubTab;
  onSelectSubTab: (sub: DrillSubTab) => void;
  progress: StudyProgress;
  onRecordTfAnswer: (
    questionId: number,
    chosen: boolean,
    isCorrect: boolean,
    needsFixChallenge: boolean
  ) => void;
  onMarkTfFixSolved: (questionId: number, removeFromMistakes: boolean) => void;
  onRecordAbbrAttempt: (abbr: string, isCorrect: boolean) => void;
  onUpdateEssayDraft: (essayId: string, text: string) => void;
  onToggleEssayKeyword: (essayId: string, keyword: string) => void;
  onSetEssayMastery: (essayId: string, state: MasteryState) => void;
  onRemoveMistakeItem: (category: 'tf' | 'abbr' | 'essays', id: number | string) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenDiagram: (diagramId: DiagramId) => void;
  focusedTfId: number | null;
  onClearFocusedTf: () => void;
  focusedAbbr: string | null;
  onClearFocusedAbbr: () => void;
  focusedEssayId: string | null;
  onClearFocusedEssay: () => void;
}

export const DrillArena: React.FC<DrillArenaProps> = ({
  activeSubTab,
  onSelectSubTab,
  progress,
  onRecordTfAnswer,
  onMarkTfFixSolved,
  onRecordAbbrAttempt,
  onUpdateEssayDraft,
  onToggleEssayKeyword,
  onSetEssayMastery,
  onRemoveMistakeItem,
  onNavigateSection,
  onOpenDiagram,
  focusedTfId,
  onClearFocusedTf,
  focusedAbbr,
  onClearFocusedAbbr,
  focusedEssayId,
  onClearFocusedEssay,
}) => {
  const [retestMode, setRetestMode] = useState<'none' | 'tf' | 'abbr' | 'essays'>('none');

  const tfMistakes = progress.mistakesQueue.tf;
  const abbrMistakes = progress.mistakesQueue.abbr;
  const essayMistakes = progress.mistakesQueue.essays;
  const totalMistakes = tfMistakes.length + abbrMistakes.length + essayMistakes.length;

  useEffect(() => {
    if (activeSubTab !== 'mistakes') {
      setRetestMode('none');
    }
  }, [activeSubTab]);

  // Auto-advance retest category if current one becomes empty
  useEffect(() => {
    if (retestMode === 'tf' && tfMistakes.length === 0) {
      if (abbrMistakes.length > 0) setRetestMode('abbr');
      else if (essayMistakes.length > 0) setRetestMode('essays');
      else setRetestMode('none');
    } else if (retestMode === 'abbr' && abbrMistakes.length === 0) {
      if (tfMistakes.length > 0) setRetestMode('tf');
      else if (essayMistakes.length > 0) setRetestMode('essays');
      else setRetestMode('none');
    } else if (retestMode === 'essays' && essayMistakes.length === 0) {
      if (tfMistakes.length > 0) setRetestMode('tf');
      else if (abbrMistakes.length > 0) setRetestMode('abbr');
      else setRetestMode('none');
    }
  }, [retestMode, tfMistakes.length, abbrMistakes.length, essayMistakes.length]);

  const startMistakesRetest = () => {
    if (tfMistakes.length > 0) setRetestMode('tf');
    else if (abbrMistakes.length > 0) setRetestMode('abbr');
    else if (essayMistakes.length > 0) setRetestMode('essays');
  };

  return (
    <div dir="rtl" className="max-w-7xl mx-auto px-3 sm:px-6 py-6 pb-24 md:pb-12 space-y-6">
      {/* Sub-tabs Navigation */}
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-2.5 flex flex-wrap items-center gap-2 shadow-sm">
        <button
          type="button"
          onClick={() => onSelectSubTab('tf')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeSubTab === 'tf'
              ? 'bg-[#38BDF8] text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#0F172A]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>صح وغلط + التصحيح (25)</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectSubTab('abbreviations')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeSubTab === 'abbreviations'
              ? 'bg-[#38BDF8] text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#0F172A]'
          }`}
        >
          <Hash className="w-4 h-4" />
          <span>سباق الاختصارات (25)</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectSubTab('essays')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeSubTab === 'essays'
              ? 'bg-[#38BDF8] text-slate-950 shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#0F172A]'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>مدرب المقالي (27)</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectSubTab('mistakes')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeSubTab === 'mistakes'
              ? 'bg-[#F43F5E] text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#0F172A]'
          }`}
        >
          <AlertOctagon className="w-4 h-4" />
          <span>طابور الغلطات</span>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-mono font-extrabold ${
              activeSubTab === 'mistakes'
                ? 'bg-white text-[#F43F5E]'
                : totalMistakes > 0
                ? 'bg-[#F43F5E] text-white'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {totalMistakes}
          </span>
        </button>
      </div>

      {/* Sub-tab 1: True / False */}
      {activeSubTab === 'tf' && (
        <TrueFalseDrill
          tfAnswers={progress.tfAnswers}
          onRecordTfAnswer={onRecordTfAnswer}
          onMarkTfFixSolved={onMarkTfFixSolved}
          onNavigateSection={onNavigateSection}
          focusedQuestionId={focusedTfId}
          onClearFocusedQuestion={onClearFocusedTf}
        />
      )}

      {/* Sub-tab 2: Abbreviations */}
      {activeSubTab === 'abbreviations' && (
        <AbbreviationsDrill
          abbrMastery={progress.abbrMastery}
          onRecordAbbrAttempt={onRecordAbbrAttempt}
          globalShowArabic={progress.showAllArabic}
          focusedAbbr={focusedAbbr}
          onClearFocusedAbbr={onClearFocusedAbbr}
        />
      )}

      {/* Sub-tab 3: Essay Trainer */}
      {activeSubTab === 'essays' && (
        <EssayTrainer
          essayDrafts={progress.essayDrafts}
          essayCheckedKeywords={progress.essayCheckedKeywords}
          essayStatus={progress.essayStatus}
          onUpdateDraft={onUpdateEssayDraft}
          onToggleKeyword={onToggleEssayKeyword}
          onSetEssayMastery={onSetEssayMastery}
          onNavigateSection={onNavigateSection}
          onOpenDiagram={onOpenDiagram}
          globalShowArabic={progress.showAllArabic}
          focusedEssayId={focusedEssayId}
          onClearFocusedEssay={onClearFocusedEssay}
        />
      )}

      {/* Sub-tab 4: Mistakes Queue */}
      {activeSubTab === 'mistakes' && (
        <div className="space-y-5">
          {totalMistakes === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#10B981] mx-auto" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                طابور الغلطات نظيف تمامًا!
              </h2>
              <p className="text-sm text-slate-500 dark:text-[#94A3B8] max-w-md mx-auto">
                أي سؤال تخطئ فيه في صح وغلط أو الاختصارات أو تعلّمه للمراجعة في المقالي يظهر هنا تلقائيًا لإعادة اختباره حتى تتقنه.
              </p>
            </div>
          ) : retestMode !== 'none' ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-rose-500/10 border border-[#F43F5E]/40 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setRetestMode('none')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>العودة لقائمة الغلطات</span>
                  </button>
                  <span className="text-sm font-extrabold text-rose-700 dark:text-rose-300">
                    وضع إعادة اختبار الغلطات النشط (الإجابة الصحيحة تزيل العنصر من الطابور فورًا)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {tfMistakes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setRetestMode('tf')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        retestMode === 'tf'
                          ? 'bg-[#F43F5E] text-white'
                          : 'bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      صح وغلط ({tfMistakes.length})
                    </button>
                  )}
                  {abbrMistakes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setRetestMode('abbr')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        retestMode === 'abbr'
                          ? 'bg-[#F43F5E] text-white'
                          : 'bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      الاختصارات ({abbrMistakes.length})
                    </button>
                  )}
                  {essayMistakes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setRetestMode('essays')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        retestMode === 'essays'
                          ? 'bg-[#F43F5E] text-white'
                          : 'bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      المقالي ({essayMistakes.length})
                    </button>
                  )}
                </div>
              </div>

              {retestMode === 'tf' && (
                <TrueFalseDrill
                  tfAnswers={progress.tfAnswers}
                  onRecordTfAnswer={onRecordTfAnswer}
                  onMarkTfFixSolved={onMarkTfFixSolved}
                  onNavigateSection={onNavigateSection}
                  mistakesOnlyIds={tfMistakes}
                />
              )}
              {retestMode === 'abbr' && (
                <AbbreviationsDrill
                  abbrMastery={progress.abbrMastery}
                  onRecordAbbrAttempt={onRecordAbbrAttempt}
                  globalShowArabic={progress.showAllArabic}
                  mistakesOnlyList={abbrMistakes}
                />
              )}
              {retestMode === 'essays' && (
                <EssayTrainer
                  essayDrafts={progress.essayDrafts}
                  essayCheckedKeywords={progress.essayCheckedKeywords}
                  essayStatus={progress.essayStatus}
                  onUpdateDraft={onUpdateEssayDraft}
                  onToggleKeyword={onToggleEssayKeyword}
                  onSetEssayMastery={onSetEssayMastery}
                  onNavigateSection={onNavigateSection}
                  onOpenDiagram={onOpenDiagram}
                  globalShowArabic={progress.showAllArabic}
                  mistakesOnlyIds={essayMistakes}
                />
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {/* Header Banner with Retest Button */}
              <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-rose-500/35 p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    طابور الغلطات والمراجعة المركزة ({totalMistakes} عنصر)
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-[#94A3B8] mt-0.5">
                    اضغط "أعد اختبار غلطاتي" للدخول في تدريب مقتصر فقط على الأسئلة التي أخطأت فيها؛ الإجابة الصحيحة تزيلها تلقائيًا.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={startMistakesRetest}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold bg-[#F43F5E] hover:bg-rose-600 text-white shadow-lg shadow-rose-500/25 transition-all"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>أعد اختبار غلطاتي ({totalMistakes})</span>
                </button>
              </div>

              {/* TF Mistakes List */}
              {tfMistakes.length > 0 && (
                <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      أسئلة صح وغلط ({tfMistakes.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => setRetestMode('tf')}
                      className="text-xs font-bold text-[#F43F5E] hover:underline"
                    >
                      اختبر هذه المجموعة فقط
                    </button>
                  </div>
                  <div className="space-y-2">
                    {tfMistakes.map((qId) => {
                      const q = TRUE_FALSE_QUESTIONS.find((x) => x.id === qId);
                      if (!q) return null;
                      return (
                        <div
                          key={q.id}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 flex items-start justify-between gap-3"
                        >
                          <div className="flex-1 space-y-1">
                            <EnBlock className="text-sm font-semibold text-slate-900 dark:text-white">
                              <span className="font-mono font-bold text-[#F43F5E] mr-2">
                                #{q.id}
                              </span>
                              {q.statement}
                            </EnBlock>
                            {q.correction && (
                              <EnBlock className="text-xs text-emerald-700 dark:text-[#10B981]">
                                Fix: {q.correction}
                              </EnBlock>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveMistakeItem('tf', q.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-[#10B981]"
                            title="إزالة من الطابور"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Abbreviations Mistakes List */}
              {abbrMistakes.length > 0 && (
                <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      الاختصارات ({abbrMistakes.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => setRetestMode('abbr')}
                      className="text-xs font-bold text-[#F43F5E] hover:underline"
                    >
                      اختبر هذه المجموعة فقط
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {abbrMistakes.map((abbrCode) => {
                      const item = ABBREVIATIONS.find((a) => a.abbr === abbrCode);
                      if (!item) return null;
                      return (
                        <div
                          key={item.abbr}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2"
                        >
                          <EnBlock className="text-xs sm:text-sm">
                            <span className="font-mono font-extrabold text-[#38BDF8] mr-2">
                              {item.abbr}
                            </span>
                            <span className="text-slate-700 dark:text-slate-200">
                              {item.fullForm}
                            </span>
                          </EnBlock>
                          <button
                            type="button"
                            onClick={() => onRemoveMistakeItem('abbr', item.abbr)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-[#10B981]"
                            title="إزالة من الطابور"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Essay Mistakes List */}
              {essayMistakes.length > 0 && (
                <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      أسئلة المقالي المحددة للمراجعة ({essayMistakes.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => setRetestMode('essays')}
                      className="text-xs font-bold text-[#F43F5E] hover:underline"
                    >
                      راجع هذه الأسئلة الآن
                    </button>
                  </div>
                  <div className="space-y-2">
                    {essayMistakes.map((eId) => {
                      const essay = ESSAY_QUESTIONS.find((e) => e.id === eId);
                      if (!essay) return null;
                      return (
                        <div
                          key={essay.id}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                        >
                          <EnBlock className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                            <span className="font-mono font-bold text-amber-500 mr-2">
                              [{essay.category} #{essay.number}]
                            </span>
                            {essay.questionEn}
                          </EnBlock>
                          <button
                            type="button"
                            onClick={() => onRemoveMistakeItem('essays', essay.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-[#10B981]"
                            title="إزالة من الطابور"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
