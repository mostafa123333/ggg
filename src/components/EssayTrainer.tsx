import React, { useState, useEffect, useMemo } from 'react';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  RotateCcw,
  Layers,
  BookOpen,
  CheckSquare,
  Square,
  Sparkles,
  Maximize2,
  X,
} from 'lucide-react';
import { ESSAY_QUESTIONS } from '../data/essays';
import { DIAGRAMS } from '../data/diagrams';
import { DiagramId, EssayCategory, EssayQuestion, MasteryState } from '../types';
import { ArabicDisclosure, EnBlock, EnInline } from './BidiText';
import { DiagramCanvas } from './DiagramCanvas';

interface EssayTrainerProps {
  essayDrafts: Record<string, string>;
  essayCheckedKeywords: Record<string, string[]>;
  essayStatus: Record<string, MasteryState>;
  onUpdateDraft: (essayId: string, text: string) => void;
  onToggleKeyword: (essayId: string, keyword: string) => void;
  onSetEssayMastery: (essayId: string, state: MasteryState) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenDiagram: (diagramId: DiagramId) => void;
  globalShowArabic: boolean;
  focusedEssayId?: string | null;
  onClearFocusedEssay?: () => void;
  mistakesOnlyIds?: string[];
}

type CategoryFilter = 'all' | EssayCategory;

const DEPTH_INFO: Record<
  EssayCategory,
  { badgeClass: string; depthRuleAr: string; depthRuleEn: string }
> = {
  Explain: {
    badgeClass: 'bg-[#60A5FA]/15 text-blue-700 dark:text-[#60A5FA] border-[#60A5FA]/40',
    depthRuleAr: 'مطلوب شرح مفصل + مثال توضيحي',
    depthRuleEn: 'Detailed explanation + example',
  },
  Discuss: {
    badgeClass: 'bg-[#F59E0B]/15 text-amber-700 dark:text-[#F59E0B] border-[#F59E0B]/40',
    depthRuleAr: 'مطلوب نقط مختصرة ومباشرة',
    depthRuleEn: 'Brief, direct bullet points',
  },
  Show: {
    badgeClass: 'bg-[#34D399]/15 text-emerald-700 dark:text-[#34D399] border-[#34D399]/45',
    depthRuleAr: 'مطلوب رسمة بالبيانات + سطرين شرح مختصر',
    depthRuleEn: 'Diagram + very short explanation',
  },
};

const EssayCard: React.FC<{
  essay: EssayQuestion;
  draft: string;
  checkedKeywords: string[];
  status: MasteryState;
  onUpdateDraft: (text: string) => void;
  onToggleKeyword: (kw: string) => void;
  onSetMastery: (state: MasteryState) => void;
  onNavigateSection: (secId: string) => void;
  onOpenDiagram: (diagId: DiagramId) => void;
  globalShowArabic: boolean;
}> = ({
  essay,
  draft,
  checkedKeywords,
  status,
  onUpdateDraft,
  onToggleKeyword,
  onSetMastery,
  onNavigateSection,
  onOpenDiagram,
  globalShowArabic,
}) => {
  const [showModel, setShowModel] = useState(false);
  const [showPracticeBox, setShowPracticeBox] = useState(Boolean(draft));

  // Inline diagram controls for Show questions
  const [inlineLabelMode, setInlineLabelMode] = useState<'explore' | 'hide-labels'>('explore');
  const [revealedHiddenIds, setRevealedHiddenIds] = useState<Record<string, boolean>>({});
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const depth = DEPTH_INFO[essay.category];
  const isShowQuestion = essay.category === 'Show' && Boolean(essay.diagramId);

  const linkedDiagram = useMemo(
    () => (essay.diagramId ? DIAGRAMS.find((d) => d.id === essay.diagramId) || null : null),
    [essay.diagramId]
  );

  const checkedCount = checkedKeywords.length;
  const totalKw = essay.keywords.length;

  const autoScanDraftKeywords = () => {
    const lowerDraft = draft.toLowerCase();
    essay.keywords.forEach((kw) => {
      const tokens = kw
        .toLowerCase()
        .replace(/[()]/g, '')
        .split('/')
        .map((t) => t.trim())
        .filter(Boolean);
      const found = tokens.some((tok) => lowerDraft.includes(tok));
      if (found && !checkedKeywords.includes(kw)) {
        onToggleKeyword(kw);
      }
    });
    setShowModel(true);
  };

  const handleToggleHiddenLabel = (partId: string) => {
    setRevealedHiddenIds((prev) => ({
      ...prev,
      [partId]: !prev[partId],
    }));
  };

  const handleSwitchInlineMode = (nextMode: 'explore' | 'hide-labels') => {
    setInlineLabelMode(nextMode);
    setRevealedHiddenIds({});
  };

  return (
    <article
      id={`essay-${essay.id}`}
      dir="rtl"
      className={`scroll-mt-28 rounded-2xl bg-white dark:bg-[#1E293B] border transition-all p-5 space-y-4 shadow-sm ${
        status === 'done'
          ? 'border-emerald-500/45'
          : status === 'review'
          ? 'border-amber-500/55'
          : 'border-slate-200 dark:border-[#334155]'
      }`}
    >
      {/* 1. Top Meta Row: Green Show Badge / Depth Badge + Section Link */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${depth.badgeClass}`}>
            <EnInline mono>
              {essay.category} #{essay.number}
            </EnInline>
          </span>
          {isShowQuestion && (
            <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-bold bg-[#34D399]/10 text-emerald-700 dark:text-[#34D399] border border-[#34D399]/30">
              <EnInline mono>{depth.depthRuleEn}</EnInline>
            </span>
          )}
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
            {depth.depthRuleAr}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateSection(essay.sectionRef)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0F172A] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#38BDF8]"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <EnInline mono>Sec {essay.sectionRef}</EnInline>
          </button>
        </div>
      </div>

      {/* Question Prompt (dir="ltr") */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700">
        <EnBlock className="text-base font-bold text-slate-900 dark:text-white leading-relaxed">
          {essay.questionEn}
        </EnBlock>
      </div>

      {/* Optional Practice Textarea */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <button
            type="button"
            onClick={() => setShowPracticeBox((p) => !p)}
            className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8] hover:underline"
          >
            {showPracticeBox
              ? 'إخفاء مساحة التدريب الكتابي'
              : isShowQuestion
              ? '+ تدرب على كتابة التسميات والسطر المختصر بالإنجليزي (اختياري)'
              : '+ تدرب على كتابة إجابتك بالإنجليزي (اختياري)'}
          </button>
          {showPracticeBox && draft.trim().length > 0 && (
            <button
              type="button"
              onClick={autoScanDraftKeywords}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-sky-500/15 text-[#0284C7] dark:text-[#38BDF8] hover:bg-sky-500/25"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>علّم الكلمات المفتاحية الموجودة في مسودتي</span>
            </button>
          )}
        </div>

        {showPracticeBox && (
          <textarea
            dir="ltr"
            rows={isShowQuestion ? 3 : 4}
            value={draft}
            onChange={(e) => onUpdateDraft(e.target.value)}
            placeholder={
              isShowQuestion
                ? 'List the diagram labels from memory and write the 1-2 line English explanation...'
                : 'Write your English answer here using the syllabus key terms...'
            }
            className="w-full p-3.5 rounded-xl font-english text-sm bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
          />
        )}
      </div>

      {/* 2. Action Row: Reveal Model Answer (+ Inline Diagram for Show) & Mastery Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => {
            const nextOpen = !showModel;
            setShowModel(nextOpen);
            if (nextOpen && isShowQuestion) {
              setInlineLabelMode('explore');
              setRevealedHiddenIds({});
            }
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
            showModel
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 border-transparent'
              : isShowQuestion
              ? 'bg-[#34D399]/15 text-emerald-800 dark:text-[#34D399] border-[#34D399]/45 hover:bg-[#34D399]/25'
              : 'bg-sky-500/15 text-[#0284C7] dark:text-[#38BDF8] border-[#38BDF8]/40 hover:bg-sky-500/25'
          }`}
        >
          {showModel ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>
            {showModel
              ? isShowQuestion
                ? 'إخفاء الإجابة النموذجية والرسمة'
                : 'إخفاء الإجابة النموذجية'
              : isShowQuestion
              ? 'عرض الإجابة النموذجية والرسمة'
              : 'عرض الإجابة النموذجية والكلمات المفتاحية'}
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSetMastery(status === 'done' ? 'todo' : 'done')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
              status === 'done'
                ? 'bg-[#10B981] text-slate-950 border-emerald-400'
                : 'bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#10B981]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>اتقنته ✓</span>
          </button>

          <button
            type="button"
            onClick={() => onSetMastery(status === 'review' ? 'todo' : 'review')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
              status === 'review'
                ? 'bg-[#F59E0B] text-slate-950 border-amber-400'
                : 'bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#F59E0B]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>ضِفه لطابور المراجعة</span>
          </button>
        </div>
      </div>

      {/* 3. Model Answer Section */}
      {showModel && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700/80 space-y-4">
          {/* (A) Inline SVG Diagram for Show Questions */}
          {isShowQuestion && linkedDiagram && (
            <div className="rounded-2xl bg-slate-50/90 dark:bg-[#0F172A]/75 border border-[#34D399]/40 p-3.5 sm:p-4 space-y-3">
              {/* Inline Diagram Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-emerald-700 dark:text-[#34D399]">
                    الرسمة المطلوبة في الامتحان:
                  </span>
                  <EnInline className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {linkedDiagram.titleEn}
                  </EnInline>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Label Visibility Toggle */}
                  <div className="flex items-center rounded-xl bg-white dark:bg-[#1E293B] p-1 border border-slate-200 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() => handleSwitchInlineMode('explore')}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                        inlineLabelMode === 'explore'
                          ? 'bg-[#34D399] text-slate-950 shadow-sm'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>عرض بالبيانات الكاملة</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSwitchInlineMode('hide-labels')}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                        inlineLabelMode === 'hide-labels'
                          ? 'bg-[#F59E0B] text-slate-950 shadow-sm'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>إخفاء التسميات للتدريب</span>
                    </button>
                  </div>

                  {/* Lightbox Zoom Button */}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-[#34D399]"
                    title="تكبير الرسمة لملء الشاشة"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">تكبير</span>
                  </button>
                </div>
              </div>

              {inlineLabelMode === 'hide-labels' && (
                <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-800 dark:text-amber-200 font-semibold">
                  <span>
                    وضع التدريب السريع: استرجع اسم كل جزء في ذهنك ثم اضغط على أي خانة `[ ? ]` على الرسمة للتحقق من إجابتك!
                  </span>
                  {Object.keys(revealedHiddenIds).length > 0 && (
                    <button
                      type="button"
                      onClick={() => setRevealedHiddenIds({})}
                      className="px-2 py-0.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 font-bold"
                    >
                      إخفاء الكل مجددًا
                    </button>
                  )}
                </div>
              )}

              {/* Comfortable Inline Preview Container (Isolated LTR) */}
              <div className="max-w-4xl mx-auto">
                <DiagramCanvas
                  diagram={linkedDiagram}
                  mode={inlineLabelMode}
                  selectedPartId={selectedPartId}
                  onSelectPart={setSelectedPartId}
                  revealedHiddenIds={revealedHiddenIds}
                  onToggleHiddenLabel={handleToggleHiddenLabel}
                  className="bg-white dark:bg-[#0F172A]"
                />
              </div>
            </div>
          )}

          {/* (B) Short English Model Answer (dir="ltr") + Toggleable Arabic Meaning (dir="rtl") */}
          <div className="p-4 rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/30 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-emerald-700 dark:text-[#34D399]">
                {isShowQuestion
                  ? 'الشرح المختصر الواجب كتابته تحت الرسمة في الامتحان:'
                  : 'الإجابة النموذجية الكاملة:'}
              </span>
              <EnInline
                mono
                className="text-[11px] uppercase font-bold text-emerald-700 dark:text-[#10B981]"
              >
                Model Answer ({depth.depthRuleEn})
              </EnInline>
            </div>

            <EnBlock className="text-sm sm:text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-100 whitespace-pre-line">
              {essay.modelAnswerEn}
            </EnBlock>

            {essay.modelAnswerAr && (
              <ArabicDisclosure
                text={essay.modelAnswerAr}
                globalShow={globalShowArabic}
                label="معنى الشرح المختصر بالعربي"
                compact
              />
            )}
          </div>

          {essay.studyNoteAr && (
            <ArabicDisclosure
              text={essay.studyNoteAr}
              globalShow={globalShowArabic}
              label="ملاحظة منهجية هامة"
              compact
            />
          )}

          {/* (C) Self-evaluation Keywords & Required Labels Checklist */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                {isShowQuestion
                  ? 'قائمة التسميات والكلمات المفتاحية الواجب رسمها وكتابتها:'
                  : 'قائمة الكلمات المفتاحية للدرجة الكاملة (علّم ما ذكرته في إجابتك):'}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-extrabold ${
                  checkedCount === totalKw
                    ? 'bg-emerald-500/20 text-[#10B981]'
                    : 'bg-amber-500/20 text-[#F59E0B]'
                }`}
              >
                <EnInline mono>
                  {checkedCount} / {totalKw} keywords
                </EnInline>
              </span>
            </div>

            <div className="flex flex-wrap gap-2" dir="ltr">
              {essay.keywords.map((kw) => {
                const isChecked = checkedKeywords.includes(kw);
                return (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => onToggleKeyword(kw)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border transition-all ${
                      isChecked
                        ? 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-[#10B981]'
                        : 'bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-[#38BDF8]'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-3.5 h-3.5 text-[#10B981]" />
                    ) : (
                      <Square className="w-3.5 h-3.5 text-slate-400" />
                    )}
                    <span>{kw}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* (D) Secondary Action Button: Open Full Interactive Lab in Show Lab */}
          {isShowQuestion && essay.diagramId && (
            <div className="flex items-center justify-end pt-1">
              <button
                type="button"
                onClick={() => onOpenDiagram(essay.diagramId!)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0F172A] text-emerald-700 dark:text-[#34D399] border border-[#34D399]/40 hover:bg-[#34D399]/15 transition-colors"
              >
                <Layers className="w-4 h-4" />
                <span>تدرّب على الرسمة كاملة في مختبر الرسمات (Label Quiz & Drag-Drop)</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Optional Lightbox Modal for Mobile / Zoom Inspection */}
      {lightboxOpen && isShowQuestion && linkedDiagram && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            dir="rtl"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-4 sm:p-6 space-y-4 shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-700">
              <div>
                <EnInline className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  {linkedDiagram.titleEn}
                </EnInline>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {linkedDiagram.titleAr}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSwitchInlineMode(
                      inlineLabelMode === 'explore' ? 'hide-labels' : 'explore'
                    )
                  }
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-[#F59E0B] border border-amber-500/40"
                >
                  {inlineLabelMode === 'explore'
                    ? 'إخفاء التسميات للتدريب'
                    : 'عرض بالبيانات الكاملة'}
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-200 hover:text-rose-500"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <DiagramCanvas
              diagram={linkedDiagram}
              mode={inlineLabelMode}
              selectedPartId={selectedPartId}
              onSelectPart={setSelectedPartId}
              revealedHiddenIds={revealedHiddenIds}
              onToggleHiddenLabel={handleToggleHiddenLabel}
            />

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <EnBlock className="text-sm font-semibold text-slate-900 dark:text-emerald-100">
                {essay.modelAnswerEn}
              </EnBlock>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};

export const EssayTrainer: React.FC<EssayTrainerProps> = ({
  essayDrafts,
  essayCheckedKeywords,
  essayStatus,
  onUpdateDraft,
  onToggleKeyword,
  onSetEssayMastery,
  onNavigateSection,
  onOpenDiagram,
  globalShowArabic,
  focusedEssayId,
  onClearFocusedEssay,
  mistakesOnlyIds,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  useEffect(() => {
    if (focusedEssayId) {
      setFilter('all');
      setTimeout(() => {
        const el = document.getElementById(`essay-${focusedEssayId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        if (onClearFocusedEssay) {
          onClearFocusedEssay();
        }
      }, 100);
    }
  }, [focusedEssayId, onClearFocusedEssay]);

  const baseList = useMemo(() => {
    if (mistakesOnlyIds) {
      return ESSAY_QUESTIONS.filter((e) => mistakesOnlyIds.includes(e.id));
    }
    return ESSAY_QUESTIONS;
  }, [mistakesOnlyIds]);

  const filteredEssays = useMemo(() => {
    if (filter === 'all') return baseList;
    return baseList.filter((e) => e.category === filter);
  }, [baseList, filter]);

  if (baseList.length === 0) {
    return (
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#10B981] mx-auto mb-2" />
        <p className="text-base font-extrabold text-slate-900 dark:text-white">
          لا توجد أسئلة مقالية في طابور المراجعة!
        </p>
      </div>
    );
  }

  const explainCount = baseList.filter((e) => e.category === 'Explain').length;
  const discussCount = baseList.filter((e) => e.category === 'Discuss').length;
  const showCount = baseList.filter((e) => e.category === 'Show').length;

  return (
    <div dir="rtl" className="space-y-5">
      {/* Category Filter Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              filter === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                : 'bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-300'
            }`}
          >
            الكل ({baseList.length})
          </button>

          <button
            type="button"
            onClick={() => setFilter('Explain')}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'Explain'
                ? 'bg-[#60A5FA] text-slate-950 border-blue-400'
                : 'bg-[#60A5FA]/10 text-blue-700 dark:text-[#60A5FA] border-[#60A5FA]/30'
            }`}
          >
            <EnInline mono>Explain ({explainCount})</EnInline>
          </button>

          <button
            type="button"
            onClick={() => setFilter('Discuss')}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'Discuss'
                ? 'bg-[#F59E0B] text-slate-950 border-amber-400'
                : 'bg-[#F59E0B]/10 text-amber-700 dark:text-[#F59E0B] border-[#F59E0B]/30'
            }`}
          >
            <EnInline mono>Discuss ({discussCount})</EnInline>
          </button>

          <button
            type="button"
            onClick={() => setFilter('Show')}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'Show'
                ? 'bg-[#34D399] text-slate-950 border-emerald-400'
                : 'bg-[#34D399]/10 text-emerald-700 dark:text-[#34D399] border-[#34D399]/30'
            }`}
          >
            <EnInline mono>Show ({showCount})</EnInline>
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400">
          انتبه لعمق الإجابة المطلوب حسب نوع السؤال (<EnInline mono>Explain / Discuss / Show</EnInline>)
        </div>
      </div>

      {/* Essay Cards List */}
      <div className="space-y-4">
        {filteredEssays.map((essay) => (
          <EssayCard
            key={essay.id}
            essay={essay}
            draft={essayDrafts[essay.id] || ''}
            checkedKeywords={essayCheckedKeywords[essay.id] || []}
            status={essayStatus[essay.id] || 'todo'}
            onUpdateDraft={(txt) => onUpdateDraft(essay.id, txt)}
            onToggleKeyword={(kw) => onToggleKeyword(essay.id, kw)}
            onSetMastery={(st) => onSetEssayMastery(essay.id, st)}
            onNavigateSection={onNavigateSection}
            onOpenDiagram={onOpenDiagram}
            globalShowArabic={globalShowArabic}
          />
        ))}
      </div>
    </div>
  );
};
