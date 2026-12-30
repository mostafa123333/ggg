export type MasteryState = 'todo' | 'review' | 'done';

export interface StudyProgress {
  version: 1;
  theme: 'dark' | 'light';
  showAllArabic: boolean;
  cramMode: boolean;
  sectionStatus: Record<string, MasteryState>;
  tfAnswers: Record<number, { chosen: boolean; isCorrect: boolean; fixSolved?: boolean }>;
  abbrMastery: Record<string, 'known' | 'missed'>;
  diagramQuizBest: Record<string, { score: number; total: number }>;
  essayDrafts: Record<string, string>;
  essayCheckedKeywords: Record<string, string[]>;
  essayStatus: Record<string, MasteryState>;
  checklistStatus: Record<number, MasteryState>;
  mistakesQueue: {
    tf: number[];
    abbr: string[];
    essays: string[];
  };
}

export type ChapterNum = 2 | 3;

export interface BulletPoint {
  termEn: string;
  descEn?: string;
  descAr?: string;
  formulaEn?: string;
}

export interface SectionBlock {
  headingEn: string;
  headingAr?: string;
  bullets: BulletPoint[];
}

export interface StudySection {
  id: string; // e.g., '2.1'
  chapter: ChapterNum;
  number: string;
  titleEn: string;
  titleAr: string;
  definitionEn: string;
  arabicExplanation: string;
  cramSummaryAr: string;
  keyRuleEn?: string;
  keyRuleAr?: string;
  blocks: SectionBlock[];
  exampleEn?: string;
  exampleAr?: string;
  keyNoteEn?: string;
  keyNoteAr?: string;
  examFocusEn: string;
  comparisonIds: string[];
  diagramId?: DiagramId;
}

export interface ComparisonCell {
  text: string;
  lang: 'en' | 'ar';
  mono?: boolean;
}

export interface InteractiveComparison {
  id: string;
  chapter: ChapterNum;
  sectionRefs: string[];
  titleEn: string;
  titleAr: string;
  headers: { label: string; lang: 'en' | 'ar' }[];
  rows: ComparisonCell[][];
}

export type DiagramId = 'tcpip' | 'coaxial' | 'fiber' | 'satellite';

export interface DiagramPart {
  id: string;
  labelEn: string;
  quizChipLabel: string;
  roleEn: string;
  roleAr: string;
  detailsEn?: string;
  inQuiz: boolean;
}

export interface DiagramSpec {
  id: DiagramId;
  chapter: ChapterNum;
  sectionRef: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  examOneLinerEn: string;
  examOneLinerAr: string;
  parts: DiagramPart[];
}

export interface AbbreviationItem {
  id: number;
  abbr: string;
  fullForm: string;
  arabic: string;
  inPart2Practice: boolean;
  trapNote?: string;
}

export interface TrueFalseQuestion {
  id: number;
  statement: string;
  answer: boolean;
  wrongPhrase: string | null;
  distractorPhrases?: string[];
  correction: string | null;
  sectionRef: string;
}

export type EssayCategory = 'Explain' | 'Discuss' | 'Show';

export interface EssayQuestion {
  id: string; // e.g., 'explain-1', 'discuss-1', 'show-1'
  number: number;
  category: EssayCategory;
  questionEn: string;
  sectionRef: string;
  diagramId?: DiagramId;
  keywords: string[];
  modelAnswerEn: string;
  modelAnswerAr?: string;
  studyNoteAr?: string;
}

export type ChecklistTarget =
  | { type: 'section'; sectionIds: string[] }
  | { type: 'diagram'; diagramId: DiagramId; sectionIds?: string[] }
  | { type: 'comparison'; comparisonId: string; sectionIds: string[] }
  | { type: 'drill'; subTab: 'abbreviations' | 'essays' | 'tf' };

export interface ChecklistItem {
  id: number;
  textEn: string;
  hintAr: string;
  chapter?: ChapterNum | 'both';
  target: ChecklistTarget;
}

export type MainTab = 'deck' | 'diagrams' | 'drills' | 'checklist';
export type DrillSubTab = 'tf' | 'abbreviations' | 'essays' | 'mistakes';
