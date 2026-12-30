import React from 'react';
import { SingleDiagramSvgProps, useDiagramPartHelpers } from './diagramHelpers';

export const CoaxialDiagram: React.FC<SingleDiagramSvgProps> = (props) => {
  const { isSelected, handleActivate, getDragHandlers, renderCalloutBox } =
    useDiagramPartHelpers(props);

  return (
    <div
      dir="ltr"
      style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
      className="bidi-ltr w-full"
    >
      <svg
        viewBox="0 0 920 435"
        style={{ direction: 'ltr' }}
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Coaxial Cable Cutaway and Cross-Section Diagram"
      >
        <defs>
          <pattern id="coax-braid" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#94A3B8" />
            <path
              d="M0 0 L14 14 M14 0 L0 14"
              stroke="#475569"
              strokeWidth="2.2"
            />
          </pattern>
          <linearGradient id="coax-copper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="45%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#9A3412" />
          </linearGradient>
          <linearGradient id="coax-jacket" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="50%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="coax-dielectric" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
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
          COAXIAL CABLE STRUCTURE — CUTAWAY & CROSS-SECTION
        </text>

        {/* 1. Outer Jacket */}
        <g
          onClick={(e) => handleActivate('outer-jacket', e)}
          {...getDragHandlers('outer-jacket')}
          className="cursor-pointer"
        >
          <rect
            x="55"
            y="165"
            width="215"
            height="132"
            rx="14"
            fill="url(#coax-jacket)"
            stroke={isSelected('outer-jacket') ? '#F59E0B' : '#64748B'}
            strokeWidth={isSelected('outer-jacket') ? 3.5 : 2}
          />
          <line x1="158" y1="165" x2="140" y2="108" stroke="#64748B" strokeWidth="2" />
        </g>
        {renderCalloutBox({
          partId: 'outer-jacket',
          slotNumber: 1,
          title: 'Outer Jacket',
          subtitle: 'Protective plastic outer sheath',
          x: 24,
          y: 52,
          w: 225,
          h: 54,
        })}

        {/* 2. Metallic Shield */}
        <g
          onClick={(e) => handleActivate('metallic-shield', e)}
          {...getDragHandlers('metallic-shield')}
          className="cursor-pointer"
        >
          <rect
            x="260"
            y="179"
            width="150"
            height="104"
            rx="8"
            fill="url(#coax-braid)"
            stroke={isSelected('metallic-shield') ? '#F59E0B' : '#475569'}
            strokeWidth={isSelected('metallic-shield') ? 3.5 : 2}
          />
          <line x1="335" y1="179" x2="380" y2="108" stroke="#64748B" strokeWidth="2" />
        </g>
        {renderCalloutBox({
          partId: 'metallic-shield',
          slotNumber: 2,
          title: 'Metallic Shield',
          subtitle: 'Braided wire / foil grounding & EMI shield',
          x: 262,
          y: 52,
          w: 245,
          h: 54,
        })}

        {/* 3. Dielectric Insulation */}
        <g
          onClick={(e) => handleActivate('dielectric-insulation', e)}
          {...getDragHandlers('dielectric-insulation')}
          className="cursor-pointer"
        >
          <rect
            x="405"
            y="195"
            width="130"
            height="72"
            rx="6"
            fill="url(#coax-dielectric)"
            stroke={isSelected('dielectric-insulation') ? '#F59E0B' : '#94A3B8'}
            strokeWidth={isSelected('dielectric-insulation') ? 3.5 : 2}
          />
          <line x1="472" y1="195" x2="625" y2="108" stroke="#64748B" strokeWidth="2" />
        </g>
        {renderCalloutBox({
          partId: 'dielectric-insulation',
          slotNumber: 3,
          title: 'Dielectric Insulation',
          subtitle: 'Insulating plastic / foam spacer',
          x: 522,
          y: 52,
          w: 230,
          h: 54,
        })}

        {/* 4. Central Copper Conductor */}
        <g
          onClick={(e) => handleActivate('central-conductor', e)}
          {...getDragHandlers('central-conductor')}
          className="cursor-pointer"
        >
          <rect
            x="530"
            y="217"
            width="110"
            height="28"
            rx="6"
            fill="url(#coax-copper)"
            stroke={isSelected('central-conductor') ? '#F59E0B' : '#C2410C'}
            strokeWidth={isSelected('central-conductor') ? 3.5 : 2}
          />
          <line x1="585" y1="245" x2="585" y2="338" stroke="#EA580C" strokeWidth="2" />
        </g>
        {renderCalloutBox({
          partId: 'central-conductor',
          slotNumber: 4,
          title: 'Central Copper Conductor',
          subtitle: 'Solid copper wire transmitting signal',
          x: 455,
          y: 340,
          w: 260,
          h: 54,
        })}

        {/* Circular Cross-Section on the Right */}
        <g transform="translate(795, 231)">
          <circle
            r="74"
            fill="url(#coax-jacket)"
            stroke={isSelected('outer-jacket') ? '#F59E0B' : '#64748B'}
            strokeWidth={isSelected('outer-jacket') ? 3.5 : 2}
            onClick={(e) => handleActivate('outer-jacket', e)}
            className="cursor-pointer"
          />
          <circle
            r="56"
            fill="url(#coax-braid)"
            stroke={isSelected('metallic-shield') ? '#F59E0B' : '#475569'}
            strokeWidth={isSelected('metallic-shield') ? 3.5 : 1.8}
            onClick={(e) => handleActivate('metallic-shield', e)}
            className="cursor-pointer"
          />
          <circle
            r="38"
            fill="url(#coax-dielectric)"
            stroke={isSelected('dielectric-insulation') ? '#F59E0B' : '#94A3B8'}
            strokeWidth={isSelected('dielectric-insulation') ? 3.5 : 1.8}
            onClick={(e) => handleActivate('dielectric-insulation', e)}
            className="cursor-pointer"
          />
          <circle
            r="14"
            fill="url(#coax-copper)"
            stroke={isSelected('central-conductor') ? '#F59E0B' : '#C2410C'}
            strokeWidth={isSelected('central-conductor') ? 3.5 : 1.8}
            onClick={(e) => handleActivate('central-conductor', e)}
            className="cursor-pointer"
          />
          <text
            x="0"
            y="102"
            textAnchor="middle"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
            className="fill-slate-700 dark:fill-slate-300"
          >
            Cross-Section
          </text>
        </g>
      </svg>
    </div>
  );
};
