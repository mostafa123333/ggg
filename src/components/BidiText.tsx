import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface EnBlockProps {
  children: React.ReactNode;
  className?: string;
  mono?: boolean;
}

export const EnBlock: React.FC<EnBlockProps> = ({ children, className = '', mono = false }) => (
  <div
    dir="ltr"
    className={`bidi-ltr ${mono ? 'font-mono' : 'font-english'} ${className}`}
  >
    {children}
  </div>
);

export const EnInline: React.FC<EnBlockProps> = ({ children, className = '', mono = false }) => (
  <span
    dir="ltr"
    className={`${mono ? 'bidi-mono' : 'bidi-ltr-inline'} ${className}`}
  >
    {children}
  </span>
);

interface ArabicDisclosureProps {
  text: string;
  globalShow: boolean;
  label?: string;
  compact?: boolean;
}

export const ArabicDisclosure: React.FC<ArabicDisclosureProps> = ({
  text,
  globalShow,
  label = 'الشرح بالعربي',
  compact = false,
}) => {
  const [localOpen, setLocalOpen] = useState(false);
  const isRevealed = globalShow || localOpen;

  return (
    <button
      type="button"
      onClick={() => setLocalOpen((prev) => !prev)}
      dir="rtl"
      className={`w-full text-right rounded-xl border transition-all duration-200 group ${
        compact ? 'px-3 py-2' : 'px-4 py-3'
      } ${
        isRevealed
          ? 'bg-slate-100/80 border-slate-200 dark:bg-slate-800/70 dark:border-slate-700'
          : 'bg-slate-100/50 hover:bg-slate-100 border-dashed border-slate-300 dark:bg-slate-800/40 dark:hover:bg-slate-800/60 dark:border-slate-700'
      }`}
      title={isRevealed ? 'اضغط لإخفاء الشرح العربي' : 'اضغط لكشف الشرح العربي'}
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="text-xs font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
          {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{label}</span>
        </span>
        {!isRevealed && (
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            اضغط للكشف
          </span>
        )}
      </div>
      <p
        className={`text-sm leading-relaxed text-slate-700 dark:text-slate-200 transition-all duration-200 ${
          isRevealed ? 'blur-0 opacity-100' : 'blur-[5px] opacity-55 select-none'
        }`}
      >
        {text}
      </p>
    </button>
  );
};
