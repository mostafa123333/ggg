import React from 'react';
import { SingleDiagramSvgProps, useDiagramPartHelpers } from './diagramHelpers';

export const SatelliteDiagram: React.FC<SingleDiagramSvgProps> = (props) => {
  const { mode } = props;
  const { isSelected, handleActivate, getDragHandlers, renderCalloutBox } =
    useDiagramPartHelpers(props);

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
        aria-label="Satellite Communication Process Diagram with Uplink and Downlink"
      >
        <defs>
          <linearGradient id="sat-earth-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.88" />
          </linearGradient>
          <marker
            id="sat-arrow-uplink"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#F59E0B" />
          </marker>
          <marker
            id="sat-arrow-downlink"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#10B981" />
          </marker>
        </defs>

        <text
          x="460"
          y="24"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          className="fill-slate-800 dark:fill-slate-100"
        >
          SATELLITE COMMUNICATION SYSTEM — UPLINK & DOWNLINK
        </text>

        {/* Satellite Orbit Dashed Arc */}
        <path
          d="M 95 200 Q 460 42 825 200"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.7"
          strokeDasharray="7 5"
        />
        <text
          x="752"
          y="152"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
          className="fill-slate-500 dark:fill-slate-300"
        >
          Satellite Orbit
        </text>

        {/* Curved Earth Horizon */}
        <path
          d="M 60 415 Q 460 292 860 415 Z"
          fill="url(#sat-earth-grad)"
          stroke="#38BDF8"
          strokeWidth="2.2"
        />
        <text
          x="460"
          y="350"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fontFamily="Inter, system-ui, sans-serif"
          className="fill-slate-700 dark:fill-sky-300"
        >
          {mode === 'hide-labels' ? '— Horizon —' : 'Curved Earth Horizon'}
        </text>
        <text
          x="460"
          y="395"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          className="fill-slate-900 dark:fill-white"
        >
          Earth
        </text>

        {/* 2. Uplink Dashed Animated Arrow */}
        <g
          onClick={(e) => handleActivate('uplink', e)}
          {...getDragHandlers('uplink')}
          className="cursor-pointer"
        >
          <line
            x1="238"
            y1="286"
            x2="415"
            y2="152"
            stroke="#F59E0B"
            strokeWidth={isSelected('uplink') ? 4.5 : 3.5}
            className="animate-ray-flow animate-signal-pulse"
            markerEnd="url(#sat-arrow-uplink)"
          />
        </g>
        {renderCalloutBox({
          partId: 'uplink',
          slotNumber: 2,
          title: 'Uplink',
          subtitle: 'Uplink Signal with frequency',
          x: 132,
          y: 162,
          w: 198,
          h: 50,
        })}

        {/* 4. Downlink Dashed Animated Arrow */}
        <g
          onClick={(e) => handleActivate('downlink', e)}
          {...getDragHandlers('downlink')}
          className="cursor-pointer"
        >
          <line
            x1="505"
            y1="152"
            x2="682"
            y2="286"
            stroke={isSelected('downlink') ? '#F59E0B' : '#10B981'}
            strokeWidth={isSelected('downlink') ? 4.5 : 3.5}
            className="animate-ray-flow animate-signal-pulse"
            markerEnd="url(#sat-arrow-downlink)"
          />
        </g>
        {renderCalloutBox({
          partId: 'downlink',
          slotNumber: 4,
          title: 'Downlink',
          subtitle: 'Downlink Signal with frequency',
          x: 590,
          y: 162,
          w: 198,
          h: 50,
        })}

        {/* 3. Satellite (Transponder / Relay) */}
        <g
          onClick={(e) => handleActivate('satellite-relay', e)}
          {...getDragHandlers('satellite-relay')}
          className="cursor-pointer"
        >
          {/* Left solar panel */}
          <rect
            x="375"
            y="108"
            width="52"
            height="22"
            rx="3"
            fill="#0284C7"
            stroke={isSelected('satellite-relay') ? '#F59E0B' : '#38BDF8'}
            strokeWidth="1.8"
          />
          <line x1="392" y1="108" x2="392" y2="130" stroke="#BAE6FD" strokeWidth="1" />
          <line x1="410" y1="108" x2="410" y2="130" stroke="#BAE6FD" strokeWidth="1" />

          {/* Right solar panel */}
          <rect
            x="493"
            y="108"
            width="52"
            height="22"
            rx="3"
            fill="#0284C7"
            stroke={isSelected('satellite-relay') ? '#F59E0B' : '#38BDF8'}
            strokeWidth="1.8"
          />
          <line x1="510" y1="108" x2="510" y2="130" stroke="#BAE6FD" strokeWidth="1" />
          <line x1="528" y1="108" x2="528" y2="130" stroke="#BAE6FD" strokeWidth="1" />

          {/* Satellite Chassis */}
          <rect
            x="434"
            y="100"
            width="52"
            height="38"
            rx="8"
            fill="#334155"
            stroke={isSelected('satellite-relay') ? '#F59E0B' : '#94A3B8'}
            strokeWidth={isSelected('satellite-relay') ? 3 : 2}
          />
          {/* Transponder Dish */}
          <path
            d="M 444 138 Q 460 156 476 138"
            fill="#64748B"
            stroke="#38BDF8"
            strokeWidth="2"
          />
        </g>
        {renderCalloutBox({
          partId: 'satellite-relay',
          slotNumber: 3,
          title: 'Satellite',
          subtitle: '(Transponder / Relay)',
          x: 345,
          y: 40,
          w: 230,
          h: 50,
        })}

        {/* 1. Earth Station A (Left Transmitter) */}
        <g
          onClick={(e) => handleActivate('earth-station-a', e)}
          {...getDragHandlers('earth-station-a')}
          className="cursor-pointer"
        >
          <polygon
            points="195,365 225,365 210,320"
            fill="#475569"
            stroke={isSelected('earth-station-a') ? '#F59E0B' : '#94A3B8'}
            strokeWidth="2"
          />
          <path
            d="M 188 322 Q 198 284 236 296 Z"
            fill="#CBD5E1"
            stroke={isSelected('earth-station-a') ? '#F59E0B' : '#38BDF8'}
            strokeWidth={isSelected('earth-station-a') ? 3 : 2}
          />
          <line x1="212" y1="308" x2="232" y2="290" stroke="#F59E0B" strokeWidth="2.2" />
          <circle cx="233" cy="289" r="3.5" fill="#F59E0B" />
        </g>
        {renderCalloutBox({
          partId: 'earth-station-a',
          slotNumber: 1,
          title: 'Earth Station A',
          subtitle: 'Transmitter / Ground Station',
          x: 12,
          y: 292,
          w: 175,
          h: 52,
        })}

        {/* 5. Earth Station B (Right Receiver) */}
        <g
          onClick={(e) => handleActivate('earth-station-b', e)}
          {...getDragHandlers('earth-station-b')}
          className="cursor-pointer"
        >
          <polygon
            points="695,365 725,365 710,320"
            fill="#475569"
            stroke={isSelected('earth-station-b') ? '#F59E0B' : '#94A3B8'}
            strokeWidth="2"
          />
          <path
            d="M 732 322 Q 722 284 684 296 Z"
            fill="#CBD5E1"
            stroke={isSelected('earth-station-b') ? '#F59E0B' : '#10B981'}
            strokeWidth={isSelected('earth-station-b') ? 3 : 2}
          />
          <line x1="708" y1="308" x2="688" y2="290" stroke="#10B981" strokeWidth="2.2" />
          <circle cx="687" cy="289" r="3.5" fill="#10B981" />
        </g>
        {renderCalloutBox({
          partId: 'earth-station-b',
          slotNumber: 5,
          title: 'Earth Station B',
          subtitle: 'Receiver / Ground Station',
          x: 733,
          y: 292,
          w: 175,
          h: 52,
        })}
      </svg>
    </div>
  );
};
