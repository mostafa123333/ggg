import React from 'react';
import { DiagramId, DiagramSpec } from '../types';
import {
  DiagramDisplayMode,
  QuizSlotState,
  SingleDiagramSvgProps,
} from './diagrams/diagramHelpers';
import { TcpIpDiagram } from './diagrams/TcpIpDiagram';
import { CoaxialDiagram } from './diagrams/CoaxialDiagram';
import { OpticalFiberDiagram } from './diagrams/OpticalFiberDiagram';
import { SatelliteDiagram } from './diagrams/SatelliteDiagram';

export type { QuizSlotState, DiagramDisplayMode };

interface DiagramCanvasProps {
  diagram: DiagramSpec;
  mode: DiagramDisplayMode;
  selectedPartId?: string | null;
  onSelectPart?: (partId: string) => void;
  revealedHiddenIds?: Record<string, boolean>;
  onToggleHiddenLabel?: (partId: string) => void;
  quizSlots?: Record<string, QuizSlotState>;
  activeChipPartId?: string | null;
  onSlotClick?: (targetPartId: string) => void;
  onSlotDrop?: (targetPartId: string, droppedPartId: string) => void;
  className?: string;
}

export const DiagramCanvas: React.FC<DiagramCanvasProps> = ({
  diagram,
  mode,
  selectedPartId = null,
  onSelectPart,
  revealedHiddenIds,
  onToggleHiddenLabel,
  quizSlots,
  activeChipPartId = null,
  onSlotClick,
  onSlotDrop,
  className = '',
}) => {
  const sharedProps: SingleDiagramSvgProps = {
    mode,
    parts: diagram.parts,
    selectedPartId,
    onSelectPart,
    revealedHiddenIds,
    onToggleHiddenLabel,
    quizSlots,
    activeChipPartId,
    onSlotClick,
    onSlotDrop,
  };

  const renderDiagramById = (id: DiagramId) => {
    switch (id) {
      case 'tcpip':
        return <TcpIpDiagram {...sharedProps} />;
      case 'coaxial':
        return <CoaxialDiagram {...sharedProps} />;
      case 'fiber':
        return <OpticalFiberDiagram {...sharedProps} />;
      case 'satellite':
        return <SatelliteDiagram {...sharedProps} />;
    }
  };

  return (
    <div
      dir="ltr"
      style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
      className={`bidi-ltr w-full rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700/80 p-2 sm:p-4 overflow-hidden ${className}`}
    >
      {renderDiagramById(diagram.id)}
    </div>
  );
};
