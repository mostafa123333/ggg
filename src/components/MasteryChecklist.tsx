import React, { useState } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  Circle,
  ExternalLink,
  Lightbulb,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { CHECKLIST_ITEMS } from '../data/checklist';
import { ABBREVIATIONS } from '../data/abbreviations';
import { ESSAY_QUESTIONS } from '../data/essays';
import {
  ChecklistTarget,
  MasteryState,
  StudyProgress,
} from '../types';
import { EnBlock, EnInline } from './BidiText';
import { ConfirmModal } from './ConfirmModal';

interface MasteryChecklistProps {
  progress: StudyProgress;
  onSetChecklistMastery: (itemId: number, state: MasteryState) => void;
  onJumpToTarget: (target: ChecklistTarget) => void;
  onResetProgress: () => void;
}

function computeAutoStatusHint(
  target: ChecklistTarget,
  progress: StudyProgress
): { label: string; tone: 'done' | 'partial' | 'todo' } {
  if (target.type === 'section' || target.type === 'comparison') {
    const ids = target.sectionIds;
    const doneCount = ids.filter((id) => progress.sectionStatus[id] === 'done').length;
    const reviewCount = ids.filter((id) => progress.sectionStatus[id] === 'review').length;
    if (doneCount === ids.length) {
      return { label: `مكتمل تلقائيًا (${doneCount}/${ids.length} سيكشن)`, tone: 'done' };
    }
    if (doneCount > 0 || reviewCount > 0) {
      return { label: `قيد التقدم (${doneCount}/${ids.length} سيكشن)`, tone: 'partial' };
    }
    return { label: 'لم يُعلّم بعد في السيكشنات', tone: 'todo' };
  }

  if (target.type === 'diagram') {
    const diagBest = progress.diagramQuizBest[target.diagramId];
    const diagPerfect = diagBest && diagBest.total > 0 && diagBest.score === diagBest.total;
    const secIds = target.sectionIds || [];
    const secsDone = secIds.every((id) => progress.sectionStatus[id] === 'done');

    if (diagPerfect && (secIds.length === 0 || secsDone)) {
      return {
        label: `الرسمة متقفلة (${diagBest.score}/${diagBest.total})`,
        tone: 'done',
      };
    }
    if (diagBest || secIds.some((id) => progress.sectionStatus[id])) {
      return {
        label: diagBest
          ? `اختبار الرسمة (${diagBest.score}/${diagBest.total})`
          : 'تمت مراجعة جزء من السيكشن',
        tone: 'partial',
      };
    }
    return { label: 'لم يُختبر في مختبر الرسمات بعد', tone: 'todo' };
  }

  if (target.type === 'drill') {
    if (target.subTab === 'abbreviations') {
      const known = ABBREVIATIONS.filter(
        (a) => progress.abbrMastery[a.abbr] === 'known'
      ).length;
      if (known === ABBREVIATIONS.length) {
        return { label: `حفظت 25/25 اختصار`, tone: 'done' };
      }
      if (known > 0) {
        return { label: `حفظت ${known}/25 اختصار`, tone: 'partial' };
      }
      return { label: '0/25 في سباق الاختصارات', tone: 'todo' };
    }

    if (target.subTab === 'essays') {
      const done = ESSAY_QUESTIONS.filter(
        (e) => progress.essayStatus[e.id] === 'done'
      ).length;
      if (done === ESSAY_QUESTIONS.length) {
        return { label: `أتقنت 27/27 مقالي`, tone: 'done' };
      }
      if (done > 0) {
        return { label: `أتقنت ${done}/27 مقالي`, tone: 'partial' };
      }
      return { label: '0/27 في مدرب المقالي', tone: 'todo' };
    }
  }

  return { label: 'غير مبدوء', tone: 'todo' };
}

export const MasteryChecklist: React.FC<MasteryChecklistProps> = ({
  progress,
  onSetChecklistMastery,
  onJumpToTarget,
  onResetProgress,
}) => {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const doneCount = CHECKLIST_ITEMS.filter((item) => {
    const manual = progress.checklistStatus[item.id];
    if (manual === 'done') return true;
    if (!manual) {
      return computeAutoStatusHint(item.target, progress).tone === 'done';
    }
    return false;
  }).length;

  const percent = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);

  return (
    <div dir="rtl" className="max-w-5xl mx-auto px-3 sm:px-6 py-6 pb-24 md:pb-12 space-y-6">
      {/* Header & Overall Progress Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              رادار المراجعة النهائية — <EnInline mono>Final Revision Checklist (14)</EnInline>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-[#94A3B8] mt-0.5">
              تأكد من إغلاق النقاط الـ 14 بالكامل قبل دخول لجنة الامتحان. كل نقطة مربوطة بمؤشر تلقائي وانتقال مباشر.
            </p>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-center">
            <EnInline
              mono
              className="text-xl font-extrabold text-[#0284C7] dark:text-[#38BDF8]"
            >
              {doneCount} / {CHECKLIST_ITEMS.length}
            </EnInline>
            <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-bold">
              نقاط متقفلة ({percent}%)
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3.5 rounded-full bg-slate-200 dark:bg-[#0F172A] overflow-hidden border border-slate-300/50 dark:border-slate-700">
          <div
            className="h-full bg-gradient-to-l from-[#38BDF8] to-[#10B981] transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* 14 Checklist Items */}
      <div className="space-y-3">
        {CHECKLIST_ITEMS.map((item) => {
          const manualState: MasteryState = progress.checklistStatus[item.id] || 'todo';
          const autoHint = computeAutoStatusHint(item.target, progress);

          return (
            <div
              key={item.id}
              className={`rounded-2xl bg-white dark:bg-[#1E293B] border p-4 sm:p-5 transition-all shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                manualState === 'done'
                  ? 'border-emerald-500/45'
                  : manualState === 'review'
                  ? 'border-amber-500/55'
                  : 'border-slate-200 dark:border-[#334155]'
              }`}
            >
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-extrabold flex items-center justify-center ${
                      item.chapter === 2
                        ? 'bg-[#38BDF8]/15 text-[#0284C7] dark:text-[#38BDF8]'
                        : item.chapter === 3
                        ? 'bg-[#10B981]/15 text-emerald-700 dark:text-[#10B981]'
                        : 'bg-amber-500/15 text-amber-700 dark:text-[#F59E0B]'
                    }`}
                  >
                    {item.id}
                  </span>

                  {/* Auto Status Hint Badge */}
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                      autoHint.tone === 'done'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-[#10B981] border-emerald-500/30'
                        : autoHint.tone === 'partial'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-[#F59E0B] border-amber-500/30'
                        : 'bg-slate-100 dark:bg-[#0F172A] text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>تلقائي: {autoHint.label}</span>
                  </span>
                </div>

                <EnBlock className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {item.textEn}
                </EnBlock>

                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                  {item.hintAr}
                </p>
              </div>

              {/* Controls: 3 Manual States + Direct Jump Button */}
              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 shrink-0">
                <div className="flex items-center rounded-xl bg-slate-100 dark:bg-[#0F172A] p-1 border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => onSetChecklistMastery(item.id, 'todo')}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      manualState === 'todo'
                        ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <Circle className="w-3 h-3" />
                    <span>لسه</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetChecklistMastery(item.id, 'review')}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      manualState === 'review'
                        ? 'bg-[#F59E0B] text-slate-950 shadow-sm'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>محتاج مراجعة</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetChecklistMastery(item.id, 'done')}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      manualState === 'done'
                        ? 'bg-[#10B981] text-slate-950 shadow-sm'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>متقفل</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToTarget(item.target)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-sky-500/15 text-[#0284C7] dark:text-[#38BDF8] border border-[#38BDF8]/35 hover:bg-sky-500/25 transition-colors"
                >
                  <span>انتقل للتطبيق</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Box: Study Advice + Reset Progress Button */}
      <div className="rounded-2xl bg-amber-500/10 border border-[#F59E0B]/45 p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div className="space-y-2 flex-1">
            <h2 className="text-base font-extrabold text-amber-800 dark:text-[#F59E0B]">
              نصيحة الامتحان الذهبية (Study Advice)
            </h2>
            <EnBlock className="text-sm font-semibold text-slate-800 dark:text-amber-100 leading-relaxed">
              Understand the English definition first, then use the Arabic explanation to make sure you understand it. For essay questions, practice writing the answer in English using the key terms from the summary.
            </EnBlock>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              افهم التعريف الإنجليزي الأول واحفظ مصطلحاته كما هي، ثم تأكد من استيعابك بالشرح العربي. وفي الأسئلة المقالية تدرب على صياغة الإجابة بالإنجليزي باستخدام الكلمات المفتاحية (<EnInline mono>Key Terms</EnInline>) وبالعمق المناسب لكل نوع سؤال (<EnInline mono>Explain / Discuss / Show</EnInline>).
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-amber-500/25 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            يُحفظ تقدمك تلقائيًا على متصفحك تحت المفتاح <EnInline mono>it251_exam_prep_v1</EnInline>
          </span>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold bg-rose-500/15 text-[#F43F5E] border border-[#F43F5E]/40 hover:bg-[#F43F5E] hover:text-white transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>إعادة ضبط التقدم (Reset Progress)</span>
          </button>
        </div>
      </div>

      {/* In-App Confirmation Modal */}
      <ConfirmModal
        open={confirmResetOpen}
        title="إعادة ضبط كل التقدم الدراسي؟"
        description="سيتم مسح جميع إجابات صح وغلط، تقدم السيكشنات، درجات الرسمات، مسودات المقالي، وطابور الغلطات للبدء من جديد. لا يمكن التراجع عن هذه الخطوة."
        confirmLabel="نعم، امسح التقدم وابدأ من جديد"
        cancelLabel="تراجع"
        onConfirm={onResetProgress}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
