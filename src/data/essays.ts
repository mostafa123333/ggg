import { EssayQuestion } from '../types';

export const ESSAY_QUESTIONS: EssayQuestion[] = [
  // ==========================================
  // A. Explain — Detailed answer expected (13 questions)
  // ==========================================
  {
    id: 'explain-1',
    number: 1,
    category: 'Explain',
    questionEn: 'Explain the concept of a computer network and its main purposes.',
    sectionRef: '2.1',
    keywords: [
      'interconnected devices',
      'exchange information',
      'share resources',
      'communication',
      'access to services',
      'physical connectivity',
      'logical rules',
    ],
    modelAnswerEn:
      'A computer network is a collection of interconnected devices that exchange information and share resources. Its main purposes are: (1) Information exchange between devices, (2) Resource sharing such as printers, servers, and storage, (3) Communication among users and applications, and (4) Access to services inside or outside the network. Effective network communication requires both physical connectivity (cables or wireless links) and logical rules (protocols governing data format, timing, and exchange). For example, a university network connects laboratories, servers, wireless users, and printers.',
  },
  {
    id: 'explain-2',
    number: 2,
    category: 'Explain',
    questionEn:
      'Explain the four types of networks according to geographical scope: PAN, LAN, MAN, and WAN.',
    sectionRef: '2.2',
    keywords: [
      'PAN',
      'LAN',
      'MAN',
      'WAN',
      'geographical coverage',
      'Bluetooth',
      'building/site',
      'city/metropolitan',
      'distant networks',
    ],
    modelAnswerEn:
      'Networks are classified according to their geographical coverage from smallest to largest (PAN -> LAN -> MAN -> WAN):\n1. PAN (Personal Area Network): Covers a very small area around a person, usually connecting personal devices (e.g., a phone paired with a Bluetooth headset).\n2. LAN (Local Area Network): Covers a limited local area such as a room, building, or site, often managed by one organization (e.g., a university lab or office network).\n3. MAN (Metropolitan Area Network): Larger than a LAN and commonly covers a city or metropolitan region.\n4. WAN (Wide Area Network): Covers large geographic areas, connecting distant networks across regions or countries and often involving multiple service providers.',
  },
  {
    id: 'explain-3',
    number: 3,
    category: 'Explain',
    questionEn: 'Explain the TCP/IP architecture and the function of each layer.',
    sectionRef: '2.6',
    keywords: [
      'Application',
      'Transport',
      'Internet',
      'Link',
      'HTTP/DNS/SMTP',
      'TCP/UDP',
      'IP addressing',
      'local transmission medium',
      'Encapsulation',
    ],
    modelAnswerEn:
      'TCP/IP is the practical four-layer protocol architecture used for communication across the Internet and interconnected networks. Each layer performs a specific communication function and provides services to the layer above:\n1. Application Layer: Provides network services to user applications (e.g., HTTP, DNS, SMTP, FTP, SSH).\n2. Transport Layer: Provides end-to-end transport services between applications using TCP (connection-oriented, reliable, ordered) or UDP (connectionless, low overhead).\n3. Internet Layer: Provides IP addressing and packet delivery between networks (e.g., IP / IPv4 / IPv6, ICMP).\n4. Link Layer: Provides access to the local transmission medium (e.g., Ethernet, Wi-Fi).\nDuring transmission, data undergoes Encapsulation from top to bottom at the sender and Decapsulation from bottom to top at the receiver.',
  },
  {
    id: 'explain-4',
    number: 4,
    category: 'Explain',
    questionEn: 'Explain network addressing and the difference between MAC and IP addresses.',
    sectionRef: '2.8',
    keywords: [
      'identifiers',
      'MAC address',
      'link-layer',
      'local-link delivery',
      'IP address',
      'network-layer',
      'across networks',
      'original endpoints',
    ],
    modelAnswerEn:
      'Addressing uses identifiers to identify devices, interfaces, or endpoints so data can be delivered to the correct destination.\n- A MAC address is a link-layer identifier associated with a network interface and is used for local-link delivery within the same local network.\n- An IP address is a network-layer identifier that identifies a network endpoint/location and is used for delivery across interconnected networks.\nFor example, a packet may cross several routers on its journey while its source and destination IP addresses remain associated with the original endpoints.',
  },
  {
    id: 'explain-5',
    number: 5,
    category: 'Explain',
    questionEn: 'Explain routing and compare static routing with dynamic routing.',
    sectionRef: '2.10',
    keywords: [
      'determining paths',
      'Static routing',
      'manually configured',
      'Dynamic routing',
      'protocols',
      'adapt automatically',
      'metrics',
      'reachability',
      'policies',
    ],
    modelAnswerEn:
      'Routing is the process of determining paths between networks. Routing decisions may consider reachability, metrics, policies, and administrative preferences.\n- Static routing: Routes are manually configured by an administrator. It is simple and effective in small, stable networks, but requires manual updates whenever network paths change.\n- Dynamic routing: Routers learn and update routes automatically through routing protocols. It is useful when networks grow or change and can adapt automatically to topology changes or link failures.',
  },
  {
    id: 'explain-6',
    number: 6,
    category: 'Explain',
    questionEn: 'Explain the main security goals: confidentiality, integrity, and availability.',
    sectionRef: '2.17',
    keywords: [
      'Confidentiality',
      'authorized parties',
      'Integrity',
      'unauthorized modification',
      'Availability',
      'accessible when needed',
      'unauthorized access',
    ],
    modelAnswerEn:
      'Network security protects data, devices, and network services against unauthorized access, misuse, modification, or disruption. Its three core goals (CIA) are:\n1. Confidentiality: Ensuring information is accessible only to authorized parties.\n2. Integrity: Protecting information against unauthorized modification so received data remains accurate and unaltered.\n3. Availability: Ensuring systems, network services, and data remain accessible when needed by authorized users.',
  },
  {
    id: 'explain-7',
    number: 7,
    category: 'Explain',
    questionEn: 'Explain transmission media and the factors affecting the choice of a medium.',
    sectionRef: '3.1',
    keywords: [
      'physical path',
      'Guided media',
      'Unguided media',
      'Bandwidth',
      'Distance',
      'Installation cost',
      'Electromagnetic behavior',
      'Security exposure',
      'Maintenance',
    ],
    modelAnswerEn:
      'Transmission media provide the physical path over which signals travel from sender to receiver. They are divided into Guided media (signals travel through a physical path such as copper cable or optical fiber) and Unguided media (signals propagate through space, such as radio waves).\nFactors affecting medium selection include: Bandwidth, Distance, Installation cost, Electromagnetic behavior (interference susceptibility), Security exposure, and Maintenance. Importantly, medium selection depends on the whole system requirements, not just nominal speed.',
  },
  {
    id: 'explain-8',
    number: 8,
    category: 'Explain',
    questionEn:
      'Explain twisted-pair cable, its construction, and why its wires are twisted.',
    sectionRef: '3.3',
    keywords: [
      'insulated conductors',
      'twisted together',
      'electromagnetic interference',
      'crosstalk',
      'UTP',
      'STP',
      'LANs',
      'telephone systems',
    ],
    modelAnswerEn:
      'Twisted-pair cable consists of pairs of insulated copper conductors twisted together. The wires are twisted specifically to reduce electromagnetic interference (EMI) from external sources and to reduce crosstalk between neighboring wire pairs.\nIt comes in two main types: UTP (Unshielded Twisted Pair), which has no additional overall metallic shielding around the pairs, and STP (Shielded Twisted Pair), which includes metallic shielding for extra protection against interference. Twisted-pair cables are widely used in Local Area Networks (LANs) and telephone systems because they are flexible, relatively low cost, and easy to install, though performance depends on conductor quality, twist characteristics, shielding, connectors, and installation practices.',
  },
  {
    id: 'explain-9',
    number: 9,
    category: 'Explain',
    questionEn: 'Explain the construction and operation of coaxial cable.',
    sectionRef: '3.4',
    keywords: [
      'central conductor',
      'dielectric insulation',
      'metallic shield',
      'outer jacket',
      'interference',
      'cable TV',
      'broadband',
    ],
    modelAnswerEn:
      'Coaxial cable has a layered concentric construction composed of four main parts from inside out:\n1. Central conductor: A copper conductor at the center that carries the electrical signal.\n2. Dielectric insulation: An insulating layer that separates the central conductor from the shield.\n3. Metallic shield: A braided/foil shield surrounding the insulation that helps protect the signal against external electromagnetic interference.\n4. Outer jacket: A protective outer sheath that protects the cable physically.\nCoaxial cable is commonly used in cable television (cable TV), broadband distribution, and some earlier computer-network systems.',
  },
  {
    id: 'explain-10',
    number: 10,
    category: 'Explain',
    questionEn:
      'Explain how optical fiber transmits data and discuss its advantages and limitations.',
    sectionRef: '3.5',
    keywords: [
      'light',
      'core',
      'cladding',
      'total internal reflection',
      'n1 > n2',
      'high bandwidth',
      'low EMI',
      'difficult to tap',
      'delicate',
      'specialized installation',
    ],
    modelAnswerEn:
      'Optical fiber is a transmission medium that carries information as light pulses through a thin glass or plastic fiber. Structurally, it consists of a central Core (with higher refractive index n1) through which light travels, surrounded by Cladding (with lower refractive index n2, where n1 > n2) that keeps light confined inside the core via total internal reflection, and an outer Protective coating/jacket that protects against moisture and damage.\n- Advantages: High bandwidth, long-distance communication, very low electromagnetic interference (low EMI), and difficult to tap.\n- Limitations: Requires specialized installation and repair, is physically delicate compared to copper, and involves higher optical equipment cost.\nIt is widely used in Internet backbones, long-distance telecommunications, and links between buildings and data centers.',
  },
  {
    id: 'explain-11',
    number: 11,
    category: 'Explain',
    questionEn: 'Explain wireless transmission and its main characteristics.',
    sectionRef: '3.7',
    keywords: [
      'through space',
      'electromagnetic waves',
      'mobility',
      'frequency',
      'power',
      'distance',
      'obstacles',
      'Wi-Fi/Bluetooth',
      'interference',
      'security',
    ],
    modelAnswerEn:
      'Wireless transmission (unguided media) sends signals through space without using a physical cable as the transmission path. Its main characteristics include using electromagnetic waves, supporting user and device mobility, and having signal propagation that depends on frequency, transmission power, distance, physical obstacles, and the surrounding environment.\nCommon examples include Wi-Fi, Bluetooth, cellular communication, and radio communication. While wireless provides mobility and flexible deployment where cables are hard or costly to install, it faces more exposure to interference, variable signal quality with distance/obstacles, and requires strong security measures.',
  },
  {
    id: 'explain-12',
    number: 12,
    category: 'Explain',
    questionEn: 'Explain satellite communication, including uplink and downlink.',
    sectionRef: '3.9',
    keywords: [
      'relay systems',
      'earth station',
      'Uplink',
      'transponder',
      'Downlink',
      'large geographic coverage',
      'delay',
      'weather effects',
      'costly',
    ],
    modelAnswerEn:
      'Satellite communication uses orbiting satellites as relay systems to receive and retransmit signals between distant locations on Earth. The basic process operates in three steps:\n1. Uplink: A transmitting earth station sends a signal upward toward the satellite.\n2. Relay / Transponder: The satellite receives, processes, and relays the signal.\n3. Downlink: The satellite retransmits the signal back down toward a receiving earth station.\nSatellite systems provide large geographic coverage for broadcasting, remote areas, and navigation/data communication, but have limitations including significant propagation delay (especially in high orbits), costly equipment and services, and susceptibility to weather effects.',
  },
  {
    id: 'explain-13',
    number: 13,
    category: 'Explain',
    questionEn: 'Explain noise and discuss its common types and effects.',
    sectionRef: '3.12',
    keywords: [
      'unwanted energy/disturbance',
      'Thermal noise',
      'Induced noise',
      'Crosstalk',
      'Impulse noise',
      'bit errors',
      'reduced signal quality',
      'less reliable',
    ],
    modelAnswerEn:
      'Noise is unwanted energy or disturbance that affects a signal during transmission and can make the received information less accurate.\nCommon types of noise:\n1. Thermal Noise: Caused by the random motion of electrons in electronic components due to temperature.\n2. Induced Noise: Caused by external electromagnetic sources introducing unwanted signals.\n3. Crosstalk: Unwanted signal coupling from one communication channel or wire pair into another.\n4. Impulse Noise: Short-duration, high-amplitude disturbances.\nEffects: Noise causes bit errors, reduced signal quality, and less reliable communication. Its impact can be reduced through shielding, grounding, cable separation, optical fiber, and error detection/correction.',
  },

  // ==========================================
  // B. Discuss — Brief points expected (10 questions)
  // ==========================================
  {
    id: 'discuss-1',
    number: 1,
    category: 'Discuss',
    questionEn: 'Discuss the advantages and limitations of client-server architecture.',
    sectionRef: '2.3',
    keywords: [
      'clear role separation',
      'centralized administration',
      'server provides services',
      'clients request',
    ],
    modelAnswerEn:
      '- Structure: Servers provide selected services or resources, while clients request and use them.\n- Advantages: Roles between service providers (servers) and requesters (clients) are clearly separated; easier to centralize administration, management, and control.\n- Conceptual Limitation (Note): Because clients depend on central servers to provide services, heavy load or failure at the central server can affect service availability.',
    studyNoteAr:
      'ملاحظة منهجية: يركّز الملخص الدراسي على فصل الأدوار الواضح وسهولة الإدارة المركزية كمزايا أساسية، ويمكن ذكر الاعتماد على السيرفر المركزي كقيد مفاهيمي مختصر ومباشر.',
  },
  {
    id: 'discuss-2',
    number: 2,
    category: 'Discuss',
    questionEn: 'Discuss the difference between client-server and peer-to-peer architecture.',
    sectionRef: '2.3',
    keywords: [
      'servers provide selected services',
      'direct sharing',
      'role separation',
      'client and provider',
      'centralized vs decentralized',
    ],
    modelAnswerEn:
      '- Service delivery: In Client-Server, dedicated servers provide selected services to clients; in Peer-to-Peer (P2P), devices communicate and share resources directly.\n- Device roles: Client-Server has clearly separated roles, whereas in P2P a single device can act as both a client (requesting resources) and a provider.\n- Administration: Client-Server is easier to centralize administration, while P2P sharing is more decentralized.',
  },
  {
    id: 'discuss-3',
    number: 3,
    category: 'Discuss',
    questionEn: 'Discuss the differences between TCP and UDP.',
    sectionRef: '2.6',
    keywords: [
      'connection-oriented',
      'connectionless',
      'reliable',
      'ordered delivery',
      'low overhead',
      'built-in delivery control',
    ],
    modelAnswerEn:
      '- TCP (Transmission Control Protocol): Connection-oriented transport protocol that provides reliable, ordered delivery of data.\n- UDP (User Datagram Protocol): Connectionless transport protocol with less built-in delivery control, making it faster and useful when low overhead is important.',
  },
  {
    id: 'discuss-4',
    number: 4,
    category: 'Discuss',
    questionEn: 'Discuss the difference between switching, forwarding, and routing.',
    sectionRef: '2.9',
    keywords: [
      'Switching',
      'outgoing interface',
      'Forwarding',
      'local action',
      'Routing',
      'path determination',
      'switch (link-layer)',
      'router (network-layer)',
    ],
    modelAnswerEn:
      '- Switching: Moving traffic through a network by selecting an appropriate outgoing interface (a LAN switch generally uses link-layer information).\n- Forwarding: The local action on a device of sending a received data unit out of an interface toward its next destination.\n- Routing: Path determination across networks—deciding which end-to-end path traffic should follow (a router uses network-layer IP information to move packets between networks).',
  },
  {
    id: 'discuss-5',
    number: 5,
    category: 'Discuss',
    questionEn: 'Discuss the advantages and limitations of static and dynamic routing.',
    sectionRef: '2.10',
    keywords: [
      'manual configuration',
      'small stable networks',
      'manual updates',
      'dynamic protocols',
      'adapt automatically',
      'growing networks',
    ],
    modelAnswerEn:
      '- Static Routing: Manually configured; simple and predictable in small, stable networks (Advantage), but requires manual reconfiguration whenever paths fail or change (Limitation).\n- Dynamic Routing: Uses protocols to learn and update routes; adapts automatically to topology changes and growing networks (Advantage), though it relies on protocol operation rather than simple manual entries (Limitation).',
  },
  {
    id: 'discuss-6',
    number: 6,
    category: 'Discuss',
    questionEn: 'Discuss the importance of defense in depth in network security.',
    sectionRef: '2.17',
    keywords: [
      'multiple security protections',
      'different levels',
      'protocol layers',
      'single failure',
      'expose entire system',
    ],
    modelAnswerEn:
      '- Defense in depth uses multiple security protections at different levels and across protocol layers (link-level, network-level, and transport/application-level).\n- Importance: If a single security control fails or is bypassed, remaining layers continue protecting the system so one failed protection does not automatically expose the entire network.',
  },
  {
    id: 'discuss-7',
    number: 7,
    category: 'Discuss',
    questionEn: 'Discuss the differences between guided and unguided media.',
    sectionRef: '3.1',
    keywords: [
      'physical path',
      'copper/optical fiber',
      'propagate through space',
      'radio waves',
    ],
    modelAnswerEn:
      '- Guided Media: Signals travel along a contained physical path, such as copper cables (twisted-pair, coaxial) or optical fiber.\n- Unguided Media: Signals propagate freely through air or space without a physical cable, such as radio waves in wireless communication.',
  },
  {
    id: 'discuss-8',
    number: 8,
    category: 'Discuss',
    questionEn: 'Discuss the advantages and limitations of wireless transmission.',
    sectionRef: '3.7',
    keywords: [
      'mobility',
      'flexible deployment',
      'hard/costly cables',
      'interference',
      'obstacles',
      'security measures',
    ],
    modelAnswerEn:
      '- Advantages: Supports user mobility, offers flexible deployment, and is practical where installing cables is difficult or costly.\n- Limitations: Greater exposure to electromagnetic interference, signal quality varies with distance, obstacles, and environment, and requires dedicated security measures.',
  },
  {
    id: 'discuss-9',
    number: 9,
    category: 'Discuss',
    questionEn: 'Discuss the advantages and limitations of satellite communication.',
    sectionRef: '3.9',
    keywords: [
      'large geographic coverage',
      'remote areas',
      'broadcasting',
      'significant delay',
      'costly equipment',
      'weather effects',
    ],
    modelAnswerEn:
      '- Advantages: Provides very large geographic coverage, effective for broadcasting, reaching remote areas, and supporting navigation/data services.\n- Limitations: Experiences significant transmission delay (particularly in high orbits), involves costly equipment and service, and can be degraded by weather effects.',
  },
  {
    id: 'discuss-10',
    number: 10,
    category: 'Discuss',
    questionEn: 'Discuss methods used to reduce the effect of noise.',
    sectionRef: '3.12',
    keywords: [
      'shielding',
      'grounding',
      'cable separation',
      'optical fiber',
      'error detection/correction',
    ],
    modelAnswerEn:
      '- Metallic shielding and proper grounding to block external electromagnetic interference.\n- Cable separation (and wire twisting) to minimize coupling and crosstalk.\n- Using optical fiber, which has very low susceptibility to electromagnetic interference.\n- Applying error detection and error correction techniques at protocol layers.',
  },

  // ==========================================
  // C. Show — Diagram + very short explanation (4 questions)
  // ==========================================
  {
    id: 'show-1',
    number: 1,
    category: 'Show',
    questionEn: 'Show the four layers of the TCP/IP architecture.',
    sectionRef: '2.6',
    diagramId: 'tcpip',
    keywords: [
      'Application Layer',
      'Transport Layer',
      'Internet Layer',
      'Link Layer',
      'Encapsulation',
      'Decapsulation',
      'TCP/UDP',
      'IP',
    ],
    modelAnswerEn:
      'Each layer performs a specific communication function and provides services to the layer above.',
    modelAnswerAr:
      'كل طبقة تؤدي وظيفة اتصال محددة وتقدم خدماتها للطبقة التي تعلوها.',
  },
  {
    id: 'show-2',
    number: 2,
    category: 'Show',
    questionEn: 'Show the structure of a coaxial cable and label its components.',
    sectionRef: '3.4',
    diagramId: 'coaxial',
    keywords: [
      'Central Copper Conductor',
      'Dielectric Insulation',
      'Metallic Shield',
      'Outer Jacket',
      'reduces interference',
    ],
    modelAnswerEn:
      'Central conductor carries the signal; dielectric insulation separates it from the metallic shield; the shield reduces interference; outer jacket protects the cable.',
    modelAnswerAr:
      'الموصل المركزي يحمل الإشارة، والعازل يفصله عن الدرع المعدني، والدرع يقلل التداخل، والغلاف الخارجي يحمي الكابل.',
  },
  {
    id: 'show-3',
    number: 3,
    category: 'Show',
    questionEn: 'Show the structure of an optical fiber and label its components.',
    sectionRef: '3.5',
    diagramId: 'fiber',
    keywords: [
      'Core (n1)',
      'Cladding (n2)',
      'Protective Coating',
      'Total Internal Reflection',
      'n1 > n2',
      'light',
    ],
    modelAnswerEn:
      'Light travels through the core, while the cladding helps confine it through total internal reflection.',
    modelAnswerAr:
      'ينتقل الضوء عبر القلب، بينما تساعد الكسوة على حصره بالداخل من خلال الانعكاس الكلي الداخلي (n1 > n2).',
  },
  {
    id: 'show-4',
    number: 4,
    category: 'Show',
    questionEn:
      'Show the basic satellite communication process, including uplink and downlink.',
    sectionRef: '3.9',
    diagramId: 'satellite',
    keywords: [
      'Earth Station A',
      'Uplink',
      'Satellite (Transponder / Relay)',
      'Downlink',
      'Earth Station B',
      'Curved Earth Horizon',
    ],
    modelAnswerEn:
      'The satellite receives the uplink signal and relays it via downlink between distant earth stations.',
    modelAnswerAr:
      'يستقبل القمر الصناعي إشارة الصعود ويعيد إرسالها عبر إشارة الهبوط بين المحطات الأرضية المتباعدة.',
  },
];
