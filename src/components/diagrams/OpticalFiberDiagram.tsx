import React from 'react';
import { SingleDiagramSvgProps, useDiagramPartHelpers } from './diagramHelpers';

export const OpticalFiberDiagram: React.FC<SingleDiagramSvgProps> = (props) => {
  const { mode, revealedHiddenIds = {} } = props;
  const { isSelected, handleActivate, getDragHandlers, renderCalloutBox } =
    useDiagramPartHelpers(props);

  const hideFormula = mode === 'hide-labels' && !revealedHiddenIds['tir'];

  return (
    <div
      dir="ltr"
      style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
      className="bidi-ltr w-full"
    >
      <svg
        viewBox="0 0 920 440"
        style={{ direction: 'ltr' }}
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Optical Fiber Cable Structure and Total Internal Reflection Diagram"
      >
        <defs>
          <linearGradient id="opt-jacket" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="55%" stopColor="#0369A1" />
            <stop offset="100%" stopColor="#0C4A6E" />
          </linearGradient>
          <linearGradient id="opt-cladding" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="55%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#7DD3FC" />
          </linearGradient>
          <linearGradient id="opt-core" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <marker
            id="opt-arrow-ray"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#DC2626" />
          </marker>
        </defs>

        <text
          x="460"
          y="25"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          className="fill-slate-800 dark:fill-slate-100"
        >
          OPTICAL FIBER CABLE — STRUCTURE & TOTAL INTERNAL REFLECTION
        </text>

        {/* 1. Protective Coating */}
        <g
          onClick={(e) => handleActivate('protective-coating', e)}
          {...getDragHandlers('protective-coating')}
          className="cursor-pointer"
        >
          <rect
            x="48"
            y="145"
            width="215"
            height="146"
            rx="14"
            fill="url(#opt-jacket)"
            stroke={isSelected('protective-coating') ? '#F59E0B' : '#0284C7'}
            strokeWidth={isSelected('protective-coating') ? 3.5 : 2}
          />
          <line x1="155" y1="291" x2="150" y2="348" stroke="#0284C7" strokeWidth="2" />
        </g>
        {renderCalloutBox({
          partId: 'protective-coating',
          slotNumber: 1,
          title: 'Protective Coating',
          subtitle: 'Protects glass from moisture and damage',
          x: 24,
          y: 350,
          w: 255,
          h: 54,
        })}

        {/* 2. Cladding (n2) */}
        <g
          onClick={(e) => handleActivate('cladding', e)}
          {...getDragHandlers('cladding')}
          className="cursor-pointer"
        >
          <rect
            x="258"
            y="165"
            width="205"
            height="106"
            rx="10"
            fill="url(#opt-cladding)"
            stroke={isSelected('cladding') ? '#F59E0B' : '#38BDF8'}
            strokeWidth={isSelected('cladding') ? 3.5 : 2}
          />
          {!(mode === 'hide-labels' && !revealedHiddenIds['cladding']) && (
            <text
              x="430"
              y="260"
              fontSize="13"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
              fill="#0369A1"
            >
              n2
            </text>
          )}
          <line x1="362" y1="271" x2="435" y2="348" stroke="#0284C7" strokeWidth="2" />
        </g>
        {renderCalloutBox({
          partId: 'cladding',
          slotNumber: 2,
          title: 'Cladding (n2)',
          subtitle: 'Reflects light back into core, lower refractive index',
          x: 295,
          y: 350,
          w: 295,
          h: 54,
        })}

        {/* 3. Core (n1) */}
        <g
          onClick={(e) => handleActivate('core', e)}
          {...getDragHandlers('core')}
          className="cursor-pointer"
        >
          <rect
            x="458"
            y="185"
            width="345"
            height="66"
            rx="8"
            fill="url(#opt-core)"
            fillOpacity="0.9"
            stroke={isSelected('core') ? '#F59E0B' : '#D97706'}
            strokeWidth={isSelected('core') ? 3.5 : 2}
          />
          {!(mode === 'hide-labels' && !revealedHiddenIds['core']) && (
            <text
              x="768"
              y="241"
              fontSize="13"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
              fill="#7C2D12"
            >
              n1
            </text>
          )}
          <line x1="680" y1="251" x2="748" y2="348" stroke="#D97706" strokeWidth="2" />
        </g>
        {renderCalloutBox({
          partId: 'core',
          slotNumber: 3,
          title: 'Core (n1)',
          subtitle: 'Carries light signals, higher refractive index glass',
          x: 606,
          y: 350,
          w: 290,
          h: 54,
        })}

        {/* Refractive Index Condition Badge (n1 > n2) */}
        <g
          onClick={(e) => handleActivate('tir', e)}
          className="cursor-pointer"
        >
          <rect
            x="468"
            y="272"
            width="126"
            height="30"
            rx="8"
            className="fill-amber-500/15"
            stroke="#F59E0B"
            strokeWidth="1.6"
            strokeDasharray={hideFormula ? '4 3' : undefined}
          />
          <text
            x="531"
            y="292"
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
            className="fill-amber-800 dark:fill-amber-300"
          >
            {hideFormula ? 'n1 ? n2' : 'n1 > n2'}
          </text>
        </g>

        {/* 4. Zig-Zag Light Ray inside Core (Total Internal Reflection) */}
        <g
          onClick={(e) => handleActivate('tir', e)}
          {...getDragHandlers('tir')}
          className="cursor-pointer"
        >
          <polyline
            points="442,230 518,189 605,247 692,189 785,228 848,212"
            fill="none"
            stroke="#FEF08A"
            strokeWidth="6"
            strokeOpacity="0.65"
          />
          <polyline
            points="442,230 518,189 605,247 692,189 785,228 848,212"
            fill="none"
            stroke={isSelected('tir') ? '#EF4444' : '#DC2626'}
            strokeWidth="3.2"
            className="animate-ray-flow"
            markerEnd="url(#opt-arrow-ray)"
          />
          <circle cx="518" cy="189" r="4" fill="#DC2626" />
          <circle cx="605" cy="247" r="4" fill="#DC2626" />
          <circle cx="692" cy="189" r="4" fill="#DC2626" />
          <line x1="605" y1="189" x2="635" y2="110" stroke="#DC2626" strokeWidth="2" />
        </g>
        {renderCalloutBox({
          partId: 'tir',
          slotNumber: 4,
          title: 'Total Internal Reflection',
          subtitle: 'Light bounces inside core (Condition: n1 > n2)',
          x: 495,
          y: 54,
          w: 295,
          h: 54,
        })}
      </svg>
    </div>
  );
};
