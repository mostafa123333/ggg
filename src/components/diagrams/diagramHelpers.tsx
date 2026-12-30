import React from 'react';
import { DiagramPart } from '../../types';

export type DiagramDisplayMode = 'explore' | 'hide-labels' | 'quiz';

export interface QuizSlotState {
  placedPartId: string | null;
  status: 'empty' | 'correct' | 'wrong';
}

export interface SingleDiagramSvgProps {
  mode: DiagramDisplayMode;
  parts: DiagramPart[];
  selectedPartId?: string | null;
  onSelectPart?: (partId: string) => void;
  revealedHiddenIds?: Record<string, boolean>;
  onToggleHiddenLabel?: (partId: string) => void;
  quizSlots?: Record<string, QuizSlotState>;
  activeChipPartId?: string | null;
  onSlotClick?: (targetPartId: string) => void;
  onSlotDrop?: (targetPartId: string, droppedPartId: string) => void;
}

export interface CalloutBoxConfig {
  partId: string;
  slotNumber: number;
  title: string;
  subtitle?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  titleSize?: number;
  subtitleSize?: number;
}

export function useDiagramPartHelpers(props: SingleDiagramSvgProps) {
  const {
    mode,
    parts,
    selectedPartId,
    onSelectPart,
    revealedHiddenIds = {},
    onToggleHiddenLabel,
    quizSlots = {},
    activeChipPartId,
    onSlotClick,
    onSlotDrop,
  } = props;

  const partMap = Object.fromEntries(parts.map((p) => [p.id, p]));

  const isSelected = (partId: string) => mode === 'explore' && selectedPartId === partId;

  const handleActivate = (partId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (mode === 'explore') {
      onSelectPart?.(partId);
    } else if (mode === 'hide-labels') {
      onToggleHiddenLabel?.(partId);
    } else if (mode === 'quiz') {
      onSlotClick?.(partId);
    }
  };

  const getDragHandlers = (targetPartId: string) => ({
    onDragOver: (e: React.DragEvent) => {
      if (mode === 'quiz') {
        e.preventDefault();
      }
    },
    onDrop: (e: React.DragEvent) => {
      if (mode === 'quiz') {
        e.preventDefault();
        const droppedId = e.dataTransfer.getData('text/plain');
        if (droppedId) {
          onSlotDrop?.(targetPartId, droppedId);
        }
      }
    },
  });

  const renderCalloutBox = (cfg: CalloutBoxConfig) => {
    const {
      partId,
      slotNumber,
      title,
      subtitle,
      x,
      y,
      w,
      h,
      titleSize = 12.5,
      subtitleSize = 10,
    } = cfg;

    const selected = isSelected(partId);
    const slot = quizSlots[partId] || { placedPartId: null, status: 'empty' };
    const placedLabel = slot.placedPartId ? partMap[slot.placedPartId]?.quizChipLabel : null;
    const isHiddenUnrevealed = mode === 'hide-labels' && !revealedHiddenIds[partId];

    let fillClass = 'fill-slate-100 dark:fill-slate-800/95';
    let strokeColor = selected ? '#F59E0B' : '#475569';
    let titleClass = 'fill-slate-900 dark:fill-slate-100';
    let subClass = 'fill-slate-600 dark:fill-slate-300';
    let dashed = false;

    if (mode === 'hide-labels') {
      if (isHiddenUnrevealed) {
        fillClass = 'fill-amber-500/10 dark:fill-slate-800/90';
        strokeColor = '#F59E0B';
        titleClass = 'fill-amber-700 dark:fill-amber-300';
        dashed = true;
      } else {
        fillClass = 'fill-emerald-500/15 dark:fill-emerald-950/60';
        strokeColor = '#10B981';
        titleClass = 'fill-emerald-800 dark:fill-emerald-200';
        subClass = 'fill-emerald-700 dark:fill-emerald-300';
      }
    } else if (mode === 'quiz') {
      if (slot.status === 'correct') {
        fillClass = 'fill-emerald-500/20';
        strokeColor = '#10B981';
        titleClass = 'fill-emerald-800 dark:fill-emerald-200';
      } else if (slot.status === 'wrong') {
        fillClass = 'fill-rose-500/20';
        strokeColor = '#F43F5E';
        titleClass = 'fill-rose-800 dark:fill-rose-200';
      } else if (activeChipPartId) {
        fillClass = 'fill-amber-500/15';
        strokeColor = '#F59E0B';
        titleClass = 'fill-amber-700 dark:fill-amber-300';
        dashed = true;
      } else {
        fillClass = 'fill-slate-200/85 dark:fill-slate-800/90';
        strokeColor = '#64748B';
        titleClass = 'fill-slate-600 dark:fill-slate-300';
        dashed = true;
      }
    } else if (selected) {
      fillClass = 'fill-amber-500/20';
    }

    const showFullContent =
      mode === 'explore' || (mode === 'hide-labels' && !isHiddenUnrevealed);

    let singleLinePrompt = '';
    if (mode === 'hide-labels' && isHiddenUnrevealed) {
      singleLinePrompt = `[ ? #${slotNumber} ] Click to check`;
    } else if (mode === 'quiz') {
      if (placedLabel) {
        singleLinePrompt =
          slot.status === 'correct' ? `✓ ${placedLabel}` : `✗ ${placedLabel}`;
      } else {
        singleLinePrompt = `[ ? #${slotNumber} ] Click to place`;
      }
    }

    return (
      <g
        onClick={(e) => handleActivate(partId, e)}
        {...getDragHandlers(partId)}
        className="cursor-pointer transition-all"
      >
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={9}
          className={fillClass}
          stroke={strokeColor}
          strokeWidth={selected || (mode === 'quiz' && activeChipPartId) ? 2.4 : 1.6}
          strokeDasharray={dashed ? '5 3' : undefined}
        />
        {showFullContent ? (
          subtitle ? (
            <>
              <text
                x={x + w / 2}
                y={y + h / 2 - 4}
                textAnchor="middle"
                fontSize={titleSize}
                fontWeight="700"
                fontFamily="Inter, system-ui, sans-serif"
                className={`${titleClass} select-none`}
              >
                {title}
              </text>
              <text
                x={x + w / 2}
                y={y + h / 2 + 12}
                textAnchor="middle"
                fontSize={subtitleSize}
                fontWeight="500"
                fontFamily="Inter, system-ui, sans-serif"
                className={`${subClass} select-none`}
              >
                {subtitle}
              </text>
            </>
          ) : (
            <text
              x={x + w / 2}
              y={y + h / 2 + 4.5}
              textAnchor="middle"
              fontSize={titleSize}
              fontWeight="700"
              fontFamily="Inter, system-ui, sans-serif"
              className={`${titleClass} select-none`}
            >
              {title}
            </text>
          )
        ) : (
          <text
            x={x + w / 2}
            y={y + h / 2 + 4.5}
            textAnchor="middle"
            fontSize={12}
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
            className={`${titleClass} select-none`}
          >
            {singleLinePrompt}
          </text>
        )}
      </g>
    );
  };

  return {
    isSelected,
    handleActivate,
    getDragHandlers,
    renderCalloutBox,
  };
}
