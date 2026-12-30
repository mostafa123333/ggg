import React, { useState } from 'react';
import {
  Zap,
  Search,
  Sun,
  Moon,
  BookOpen,
  Layers,
  Swords,
  CheckSquare,
  X,
} from 'lucide-react';
import { MainTab } from '../types';
import { EnInline } from './BidiText';
import { SearchResultsDropdown } from './SearchModal';

interface HeaderProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  cramMode: boolean;
  onToggleCramMode: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  overallPercent: number;
  mistakesCount: number;
  onNavigateSection: (sectionId: string) => void;
  onNavigateAbbr: (abbr: string) => void;
  onNavigateTf: (questionId: number) => void;
  onNavigateEssay: (essayId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  cramMode,
  onToggleCramMode,
  theme,
  onToggleTheme,
  overallPercent,
  mistakesCount,
  onNavigateSection,
  onNavigateAbbr,
  onNavigateTf,
  onNavigateEssay,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const navItems: { id: MainTab; labelAr: string; subEn: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: 'deck',
      labelAr: 'الفهم السريع',
      subEn: 'Smart Deck',
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: 'diagrams',
      labelAr: 'مختبر الرسمات',
      subEn: 'Show Lab',
      icon: <Layers className="w-4 h-4" />,
    },
    {
      id: 'drills',
      labelAr: 'ساحة الامتحان',
      subEn: 'Drill Arena',
      icon: <Swords className="w-4 h-4" />,
      badge: mistakesCount > 0 ? mistakesCount : undefined,
    },
    {
      id: 'checklist',
      labelAr: 'رادار المراجعة',
      subEn: 'Checklist',
      icon: <CheckSquare className="w-4 h-4" />,
    },
  ];

  return (
    <>
      <header
        dir="rtl"
        className="sticky top-0 z-40 bg-white/90 dark:bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#334155]"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5">
          {/* Top row */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {/* Brand */}
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#10B981] flex items-center justify-center text-slate-950 font-extrabold shadow-md">
                <EnInline mono className="text-xs font-extrabold">
                  251
                </EnInline>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <EnInline mono className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                    IT251 Exam Lab
                  </EnInline>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-[#38BDF8] border border-sky-500/30">
                    <EnInline mono>Ch.2 & Ch.3</EnInline>
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-[#94A3B8] hidden sm:block">
                  المراجعة النهائية ليلة الامتحان — Data Communications
                </p>
              </div>
            </div>

            {/* Search bar */}
            <div className="relative flex-1 min-w-[200px] max-w-md order-3 lg:order-2 w-full lg:w-auto">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث في السيكشنات، الاختصارات، أو الأسئلة..."
                  className="w-full pr-9 pl-8 py-1.5 sm:py-2 text-xs sm:text-sm rounded-xl bg-slate-100 dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute left-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    aria-label="مسح البحث"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <SearchResultsDropdown
                query={searchQuery}
                onClear={() => setSearchQuery('')}
                onNavigateSection={onNavigateSection}
                onNavigateAbbr={onNavigateAbbr}
                onNavigateTf={onNavigateTf}
                onNavigateEssay={onNavigateEssay}
              />
            </div>

            {/* Actions: Cram Mode + Progress + Theme */}
            <div className="flex items-center gap-2 order-2 lg:order-3">
              {/* Cram Mode Toggle */}
              <button
                type="button"
                onClick={onToggleCramMode}
                className={`flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                  cramMode
                    ? 'bg-[#F59E0B] text-slate-950 border-amber-400 shadow-lg shadow-amber-500/25'
                    : 'bg-amber-500/10 text-[#F59E0B] border-amber-500/30 hover:bg-amber-500/20'
                }`}
              >
                <Zap className={`w-4 h-4 ${cramMode ? 'fill-slate-950' : ''}`} />
                <span>مود زنقة الساعتين</span>
                <EnInline mono className="hidden md:inline text-[11px] opacity-85">
                  Cram
                </EnInline>
              </button>

              {/* Overall Completion Counter */}
              <div
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155]"
                title="نسبة الإنجاز الإجمالية"
              >
                <div className="w-12 sm:w-16 h-2 rounded-full bg-slate-300 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-l from-[#38BDF8] to-[#10B981] transition-all duration-300"
                    style={{ width: `${overallPercent}%` }}
                  />
                </div>
                <EnInline mono className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  {overallPercent}%
                </EnInline>
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={onToggleTheme}
                className="p-2 rounded-xl bg-slate-100 dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155] text-slate-700 dark:text-slate-200 hover:border-[#38BDF8] transition-colors"
                aria-label="تبديل الثيم"
                title={theme === 'dark' ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-700" />
                )}
              </button>
            </div>
          </div>

          {/* Desktop Navigation Tabs (hidden when Cram Mode is active) */}
          {!cramMode && (
            <nav className="hidden md:flex items-center gap-2 mt-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
              {navItems.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-[#38BDF8]/15 text-[#0284C7] dark:text-[#38BDF8] border border-[#38BDF8]/40 shadow-sm'
                        : 'text-slate-600 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#1E293B] hover:text-slate-900 dark:hover:text-white border border-transparent'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.labelAr}</span>
                    <EnInline className="text-[11px] opacity-75 font-medium">
                      {tab.subEn}
                    </EnInline>
                    {tab.badge !== undefined && (
                      <span className="px-1.5 py-0.5 text-[11px] font-mono font-bold rounded-full bg-[#F43F5E] text-white">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (one-handed friendly) */}
      {!cramMode && (
        <nav
          dir="rtl"
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-t border-slate-200 dark:border-[#334155] px-2 py-1.5 flex items-center justify-around"
        >
          {navItems.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-[11px] font-bold transition-colors ${
                  isActive
                    ? 'text-[#0284C7] dark:text-[#38BDF8] bg-[#38BDF8]/10'
                    : 'text-slate-500 dark:text-[#94A3B8]'
                }`}
              >
                {tab.icon}
                <span className="mt-0.5">{tab.labelAr}</span>
                {tab.badge !== undefined && (
                  <span className="absolute -top-0.5 left-1 px-1.5 min-w-[18px] text-[10px] font-mono font-bold rounded-full bg-[#F43F5E] text-white text-center">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
};
