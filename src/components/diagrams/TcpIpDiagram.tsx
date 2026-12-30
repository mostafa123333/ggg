import React from 'react';
import { SingleDiagramSvgProps, useDiagramPartHelpers } from './diagramHelpers';

export const TcpIpDiagram: React.FC<SingleDiagramSvgProps> = (props) => {
  const { mode, revealedHiddenIds = {} } = props;
  const { isSelected, handleActivate, getDragHandlers, renderCalloutBox } =
    useDiagramPartHelpers(props);

  const layers: {
    id: string;
    num: number;
    slotNum: number;
    title: string;
    role: string;
    pills: string[];
    accent: string;
    y: number;
  }[] = [
    {
      id: 'app-layer',
      num: 4,
      slotNum: 1,
      title: 'Layer 4: Application Layer',
      role: 'Data, User Interface & Services',
      pills: ['HTTP', 'DNS', 'SMTP', 'FTP', 'SSH'],
      accent: '#38BDF8',
      y: 48,
    },
    {
      id: 'transport-layer',
      num: 3,
      slotNum: 2,
      title: 'Layer 3: Transport Layer',
      role: 'Host-to-Host Communication & Reliability',
      pills: [
        'TCP (Transmission Control Protocol)',
        'UDP (User Datagram Protocol)',
      ],
      accent: '#60A5FA',
      y: 148,
    },
    {
      id: 'internet-layer',
      num: 2,
      slotNum: 3,
      title: 'Layer 2: Internet Layer',
      role: 'Addressing, Routing & Packet Delivery',
      pills: ['IP (IPv4/IPv6)', 'ICMP', 'ARP'],
      accent: '#34D399',
      y: 248,
    },
    {
      id: 'link-layer',
      num: 1,
      slotNum: 4,
      title: 'Layer 1: Link Layer',
      role: 'Physical & Data Link Transmission',
      pills: [
        'Ethernet (IEEE 802.3)',
        'Wi-Fi (IEEE 802.11)',
        'ARP',
        'Fiber / Hardware',
      ],
      accent: '#10B981',
      y: 348,
    },
  ];

  const encSelected = isSelected('encapsulation');
  const decSelected = isSelected('decapsulation');

  return (
    <div
      dir="ltr"
      style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
      className="bidi-ltr w-full"
    >
      <svg
        viewBox="0 0 940 455"
        style={{ direction: 'ltr' }}
        className="w-full h-auto block select-none"
        role="img"
        aria-label="TCP/IP Protocol Stack Four-Layer Architecture"
      >
        <defs>
          <marker
            id="tcpip-arrow-down"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#38BDF8" />
          </marker>
          <marker
            id="tcpip-arrow-up"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#10B981" />
          </marker>
        </defs>

        {/* Diagram Title */}
        <text
          x="470"
          y="25"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          className="fill-slate-800 dark:fill-slate-100"
        >
          TCP/IP PROTOCOL STACK — THE FOUR-LAYER ARCHITECTURE
        </text>

        {/* Left Arrow: Encapsulation (Top to Bottom) */}
        <g
          onClick={(e) => handleActivate('encapsulation', e)}
          {...getDragHandlers('encapsulation')}
          className="cursor-pointer"
        >
          <line
            x1="92"
            y1="82"
            x2="92"
            y2="395"
            stroke={encSelected ? '#F59E0B' : '#38BDF8'}
            strokeWidth={encSelected ? 4 : 3}
            markerEnd="url(#tcpip-arrow-down)"
          />
          <line
            x1="92"
            y1="82"
            x2="182"
            y2="82"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <line
            x1="92"
            y1="390"
            x2="182"
            y2="390"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
        </g>
        {renderCalloutBox({
          partId: 'encapsulation',
          slotNumber: 5,
          title: 'Encapsulation',
          subtitle: '(Top to Bottom)',
          x: 12,
          y: 205,
          w: 160,
          h: 46,
          titleSize: 12,
          subtitleSize: 10,
        })}

        {/* Right Arrow: Decapsulation (Bottom to Top) */}
        <g
          onClick={(e) => handleActivate('decapsulation', e)}
          {...getDragHandlers('decapsulation')}
          className="cursor-pointer"
        >
          <line
            x1="848"
            y1="395"
            x2="848"
            y2="82"
            stroke={decSelected ? '#F59E0B' : '#10B981'}
            strokeWidth={decSelected ? 4 : 3}
            markerEnd="url(#tcpip-arrow-up)"
          />
          <line
            x1="758"
            y1="390"
            x2="848"
            y2="390"
            stroke="#10B981"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <line
            x1="758"
            y1="82"
            x2="848"
            y2="82"
            stroke="#10B981"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
        </g>
        {renderCalloutBox({
          partId: 'decapsulation',
          slotNumber: 6,
          title: 'Decapsulation',
          subtitle: '(Bottom to Top)',
          x: 768,
          y: 205,
          w: 160,
          h: 46,
          titleSize: 12,
          subtitleSize: 10,
        })}

        {/* 4 Layer Cards */}
        {layers.map((layer) => {
          const selected = isSelected(layer.id);
          const hideDetails =
            mode === 'hide-labels' && !revealedHiddenIds[layer.id];
          let pillCursorX = 246;

          return (
            <g
              key={layer.id}
              onClick={(e) => handleActivate(layer.id, e)}
              {...getDragHandlers(layer.id)}
              className="cursor-pointer"
            >
              <rect
                x="185"
                y={layer.y}
                width="570"
                height="86"
                rx="14"
                className="fill-white dark:fill-[#1E293B]"
                stroke={selected ? '#F59E0B' : layer.accent}
                strokeWidth={selected ? 3 : 2}
              />

              {/* Layer Number Badge */}
              <rect
                x="198"
                y={layer.y + 15}
                width="38"
                height="56"
                rx="10"
                fill={layer.accent}
                fillOpacity="0.18"
              />
              <text
                x="217"
                y={layer.y + 51}
                textAnchor="middle"
                fontSize="22"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
                fill={layer.accent}
              >
                {layer.num}
              </text>

              {/* Layer Name / Quiz or Practice Slot */}
              {renderCalloutBox({
                partId: layer.id,
                slotNumber: layer.slotNum,
                title: layer.title,
                x: 246,
                y: layer.y + 11,
                w: 242,
                h: 30,
                titleSize: 12.5,
              })}

              {/* Layer Subtitle */}
              <text
                x="500"
                y={layer.y + 30}
                fontSize="11.5"
                fontWeight="600"
                fontFamily="Inter, system-ui, sans-serif"
                className="fill-slate-500 dark:fill-slate-300"
              >
                {hideDetails ? '— Function hidden for practice —' : layer.role}
              </text>

              {/* Protocol Pills */}
              {hideDetails ? (
                <g>
                  <rect
                    x={246}
                    y={layer.y + 51}
                    width={235}
                    height="23"
                    rx="6"
                    className="fill-slate-100 dark:fill-[#0F172A]"
                    stroke={layer.accent}
                    strokeOpacity="0.45"
                    strokeDasharray="4 3"
                  />
                  <text
                    x={363}
                    y={layer.y + 66}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                    className="fill-slate-400 dark:fill-slate-500"
                  >
                    Protocols hidden (click to peek)
                  </text>
                </g>
              ) : (
                layer.pills.map((pill) => {
                  const pillW = Math.max(46, pill.length * 6.5 + 16);
                  const xPos = pillCursorX;
                  pillCursorX += pillW + 7;
                  return (
                    <g key={pill}>
                      <rect
                        x={xPos}
                        y={layer.y + 51}
                        width={pillW}
                        height="23"
                        rx="6"
                        className="fill-slate-100 dark:fill-[#0F172A]"
                        stroke={layer.accent}
                        strokeOpacity="0.6"
                        strokeWidth="1.2"
                      />
                      <text
                        x={xPos + pillW / 2}
                        y={layer.y + 66}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                        className="fill-slate-800 dark:fill-slate-200"
                      >
                        {pill}
                      </text>
                    </g>
                  );
                })
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
