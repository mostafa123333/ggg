import React, { useState, useCallback } from 'react';
import {
  ChecklistTarget,
  DiagramId,
  DrillSubTab,
  MainTab,
} from './types';
import { useStudyProgress } from './hooks/useStudyProgress';
import { Header } from './components/Header';
import { SmartDeck } from './components/SmartDeck';
import { ShowLab } from './components/ShowLab';
import { DrillArena } from './components/DrillArena';
import { MasteryChecklist } from './components/MasteryChecklist';
import { CramModeView } from './components/CramModeView';

export const App: React.FC = () => {
  const {
    progress,
    toggleTheme,
    toggleShowAllArabic,
    toggleCramMode,
    setSectionMastery,
    recordTfAnswer,
    markTfFixSolved,
    recordAbbrAttempt,
    recordDiagramScore,
    updateEssayDraft,
    toggleEssayKeyword,
    setEssayMastery,
    setChecklistMastery,
    removeMistakeItem,
    resetProgress,
    totalMistakesCount,
    overallStats,
  } = useStudyProgress();

  const [activeTab, setActiveTab] = useState<MainTab>('deck');
  const [drillSubTab, setDrillSubTab] = useState<DrillSubTab>('tf');

  // Deep-link focus states across tabs
  const [focusedSectionId, setFocusedSectionId] = useState<string | null>(null);
  const [focusedComparisonId, setFocusedComparisonId] = useState<string | null>(null);
  const [focusedDiagramId, setFocusedDiagramId] = useState<DiagramId | null>(null);
  const [focusedTfId, setFocusedTfId] = useState<number | null>(null);
  const [focusedAbbr, setFocusedAbbr] = useState<string | null>(null);
  const [focusedEssayId, setFocusedEssayId] = useState<string | null>(null);

  const exitCramIfActive = useCallback(() => {
    if (progress.cramMode) {
      toggleCramMode();
    }
  }, [progress.cramMode, toggleCramMode]);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      exitCramIfActive();
      setActiveTab('deck');
      setFocusedSectionId(sectionId);
    },
    [exitCramIfActive]
  );

  const navigateToDiagram = useCallback(
    (diagramId: DiagramId) => {
      exitCramIfActive();
      setActiveTab('diagrams');
      setFocusedDiagramId(diagramId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [exitCramIfActive]
  );

  const navigateToAbbr = useCallback(
    (abbr: string) => {
      exitCramIfActive();
      setActiveTab('drills');
      setDrillSubTab('abbreviations');
      setFocusedAbbr(abbr);
    },
    [exitCramIfActive]
  );

  const navigateToTf = useCallback(
    (questionId: number) => {
      exitCramIfActive();
      setActiveTab('drills');
      setDrillSubTab('tf');
      setFocusedTfId(questionId);
    },
    [exitCramIfActive]
  );

  const navigateToEssay = useCallback(
    (essayId: string) => {
      exitCramIfActive();
      setActiveTab('drills');
      setDrillSubTab('essays');
      setFocusedEssayId(essayId);
    },
    [exitCramIfActive]
  );

  const handleChecklistJump = useCallback(
    (target: ChecklistTarget) => {
      exitCramIfActive();
      if (target.type === 'section') {
        setActiveTab('deck');
        setFocusedSectionId(target.sectionIds[0]);
      } else if (target.type === 'comparison') {
        setActiveTab('deck');
        setFocusedComparisonId(target.comparisonId);
      } else if (target.type === 'diagram') {
        setActiveTab('diagrams');
        setFocusedDiagramId(target.diagramId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (target.type === 'drill') {
        setActiveTab('drills');
        setDrillSubTab(target.subTab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [exitCramIfActive]
  );

  const clearDeckFocus = useCallback(() => {
    setFocusedSectionId(null);
    setFocusedComparisonId(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0F172A] text-slate-900 dark:text-[#F8FAFC]">
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cramMode={progress.cramMode}
        onToggleCramMode={toggleCramMode}
        theme={progress.theme}
        onToggleTheme={toggleTheme}
        overallPercent={overallStats.percent}
        mistakesCount={totalMistakesCount}
        onNavigateSection={navigateToSection}
        onNavigateAbbr={navigateToAbbr}
        onNavigateTf={navigateToTf}
        onNavigateEssay={navigateToEssay}
      />

      <main className="flex-1">
        {progress.cramMode ? (
          <CramModeView
            progress={progress}
            onExitCramMode={toggleCramMode}
            onToggleShowAllArabic={toggleShowAllArabic}
            onRecordDiagramScore={recordDiagramScore}
            onNavigateSectionFull={navigateToSection}
            onOpenMistakesDrill={() => {
              toggleCramMode();
              setActiveTab('drills');
              setDrillSubTab('mistakes');
            }}
          />
        ) : (
          <>
            {activeTab === 'deck' && (
              <SmartDeck
                showAllArabic={progress.showAllArabic}
                onToggleShowAllArabic={toggleShowAllArabic}
                sectionStatus={progress.sectionStatus}
                onSetSectionMastery={setSectionMastery}
                focusedSectionId={focusedSectionId}
                focusedComparisonId={focusedComparisonId}
                onClearFocus={clearDeckFocus}
                onOpenDiagram={navigateToDiagram}
              />
            )}

            {activeTab === 'diagrams' && (
              <ShowLab
                initialDiagramId={focusedDiagramId}
                onClearInitialDiagram={() => setFocusedDiagramId(null)}
                diagramQuizBest={progress.diagramQuizBest}
                onRecordDiagramScore={recordDiagramScore}
                onNavigateSection={navigateToSection}
                globalShowArabic={progress.showAllArabic}
              />
            )}

            {activeTab === 'drills' && (
              <DrillArena
                activeSubTab={drillSubTab}
                onSelectSubTab={setDrillSubTab}
                progress={progress}
                onRecordTfAnswer={recordTfAnswer}
                onMarkTfFixSolved={markTfFixSolved}
                onRecordAbbrAttempt={recordAbbrAttempt}
                onUpdateEssayDraft={updateEssayDraft}
                onToggleEssayKeyword={toggleEssayKeyword}
                onSetEssayMastery={setEssayMastery}
                onRemoveMistakeItem={removeMistakeItem}
                onNavigateSection={navigateToSection}
                onOpenDiagram={navigateToDiagram}
                focusedTfId={focusedTfId}
                onClearFocusedTf={() => setFocusedTfId(null)}
                focusedAbbr={focusedAbbr}
                onClearFocusedAbbr={() => setFocusedAbbr(null)}
                focusedEssayId={focusedEssayId}
                onClearFocusedEssay={() => setFocusedEssayId(null)}
              />
            )}

            {activeTab === 'checklist' && (
              <MasteryChecklist
                progress={progress}
                onSetChecklistMastery={setChecklistMastery}
                onJumpToTarget={handleChecklistJump}
                onResetProgress={resetProgress}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;
