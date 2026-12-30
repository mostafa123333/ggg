import { InteractiveComparison } from '../types';

export const COMPARISONS: InteractiveComparison[] = [
  {
    id: 'comp-network-scope',
    chapter: 2,
    sectionRefs: ['2.2'],
    titleEn: 'Network Scope: PAN vs LAN vs MAN vs WAN',
    titleAr: 'مقارنة النطاق الجغرافي للشبكات',
    headers: [
      { label: 'Type', lang: 'en' },
      { label: 'Full form', lang: 'en' },
      { label: 'Coverage', lang: 'en' },
      { label: 'الشرح والمثال بالعربي', lang: 'ar' },
    ],
    rows: [
      [
        { text: 'PAN', lang: 'en', mono: true },
        { text: 'Personal Area Network', lang: 'en' },
        { text: 'Very small area around a person', lang: 'en' },
        { text: 'شبكة شخصية، مثل ربط الهاتف بسماعة Bluetooth.', lang: 'ar' },
      ],
      [
        { text: 'LAN', lang: 'en', mono: true },
        { text: 'Local Area Network', lang: 'en' },
        { text: 'Room, building, or site', lang: 'en' },
        { text: 'شبكة محلية في منزل أو معمل أو مبنى.', lang: 'ar' },
      ],
      [
        { text: 'MAN', lang: 'en', mono: true },
        { text: 'Metropolitan Area Network', lang: 'en' },
        { text: 'City or metropolitan region', lang: 'en' },
        { text: 'شبكة تغطي منطقة حضرية أو مدينة.', lang: 'ar' },
      ],
      [
        { text: 'WAN', lang: 'en', mono: true },
        { text: 'Wide Area Network', lang: 'en' },
        { text: 'Large geographic areas', lang: 'en' },
        { text: 'شبكة واسعة تربط أماكن بعيدة، وقد تمتد بين دول.', lang: 'ar' },
      ],
    ],
  },
  {
    id: 'comp-cs-vs-p2p',
    chapter: 2,
    sectionRefs: ['2.3'],
    titleEn: 'Client-Server vs Peer-to-Peer (P2P)',
    titleAr: 'مقارنة الخادم-العميل مقابل النظير-للنظير',
    headers: [
      { label: 'Aspect', lang: 'en' },
      { label: 'Client-Server', lang: 'en' },
      { label: 'Peer-to-Peer (P2P)', lang: 'en' },
    ],
    rows: [
      [
        { text: 'Service Provision', lang: 'en' },
        { text: 'Servers provide selected services.', lang: 'en' },
        { text: 'Devices can share directly.', lang: 'en' },
      ],
      [
        { text: 'Device Roles', lang: 'en' },
        { text: 'Roles are more clearly separated.', lang: 'en' },
        { text: 'A device can request and provide resources.', lang: 'en' },
      ],
      [
        { text: 'Administration', lang: 'en' },
        { text: 'Easier to centralize administration.', lang: 'en' },
        { text: 'Sharing can be more decentralized.', lang: 'en' },
      ],
    ],
  },
  {
    id: 'comp-centralized-vs-distributed',
    chapter: 2,
    sectionRefs: ['2.3'],
    titleEn: 'Centralized vs Distributed Architecture',
    titleAr: 'التصميم المركزي مقابل التصميم الموزع',
    headers: [
      { label: 'Feature', lang: 'en' },
      { label: 'Centralized Architecture', lang: 'en' },
      { label: 'Distributed Architecture', lang: 'en' },
    ],
    rows: [
      [
        { text: 'Organization', lang: 'en' },
        { text: 'Important services or control are concentrated in a central system.', lang: 'en' },
        { text: 'Processing or data is spread across multiple systems.', lang: 'en' },
      ],
      [
        { text: 'المعنى بالعربي', lang: 'ar' },
        { text: 'الإدارة أو المعالجة الأساسية متركزة في مكان أو نظام مركزي.', lang: 'ar' },
        { text: 'الشغل والبيانات متوزعين على أكثر من جهاز أو نظام (scalability & resilience).', lang: 'ar' },
      ],
    ],
  },
  {
    id: 'comp-tcpip-layers',
    chapter: 2,
    sectionRefs: ['2.6'],
    titleEn: 'The Four TCP/IP Layers (Top to Bottom)',
    titleAr: 'جدول طبقات TCP/IP الأربع',
    headers: [
      { label: 'Layer', lang: 'en' },
      { label: 'Main role', lang: 'en' },
      { label: 'الشرح بالعربي', lang: 'ar' },
      { label: 'Examples', lang: 'en' },
    ],
    rows: [
      [
        { text: 'Application', lang: 'en', mono: true },
        { text: 'Provides network services to applications.', lang: 'en' },
        { text: 'خدمات الشبكة التي تتعامل معها التطبيقات.', lang: 'ar' },
        { text: 'HTTP, DNS, SMTP (FTP, SSH)', lang: 'en', mono: true },
      ],
      [
        { text: 'Transport', lang: 'en', mono: true },
        { text: 'Provides end-to-end transport services.', lang: 'en' },
        { text: 'نقل البيانات بين التطبيقات على الطرفين.', lang: 'ar' },
        { text: 'TCP, UDP', lang: 'en', mono: true },
      ],
      [
        { text: 'Internet', lang: 'en', mono: true },
        { text: 'Provides IP addressing and delivery between networks.', lang: 'en' },
        { text: 'العنونة وتوصيل packets بين الشبكات.', lang: 'ar' },
        { text: 'IP (IPv4/IPv6, ICMP, ARP)', lang: 'en', mono: true },
      ],
      [
        { text: 'Link', lang: 'en', mono: true },
        { text: 'Provides access to the local transmission medium.', lang: 'en' },
        { text: 'نقل البيانات على الوصلة أو الشبكة المحلية.', lang: 'ar' },
        { text: 'Ethernet, Wi-Fi', lang: 'en', mono: true },
      ],
    ],
  },
  {
    id: 'comp-tcp-vs-udp',
    chapter: 2,
    sectionRefs: ['2.6'],
    titleEn: 'TCP vs UDP',
    titleAr: 'مقارنة بروتوكول TCP مقابل UDP',
    headers: [
      { label: 'Aspect', lang: 'en' },
      { label: 'TCP (Transmission Control Protocol)', lang: 'en' },
      { label: 'UDP (User Datagram Protocol)', lang: 'en' },
    ],
    rows: [
      [
        { text: 'Connection Mode', lang: 'en' },
        { text: 'Connection-oriented transport protocol.', lang: 'en' },
        { text: 'Connectionless transport protocol.', lang: 'en' },
      ],
      [
        { text: 'Delivery & Control', lang: 'en' },
        { text: 'Provides reliable, ordered delivery.', lang: 'en' },
        { text: 'Has less built-in delivery control; useful when low overhead is important.', lang: 'en' },
      ],
      [
        { text: 'الخلاصة بالعربي', lang: 'ar' },
        { text: 'توصيل موثوق ومرتب للبيانات.', lang: 'ar' },
        { text: 'نقل أبسط وأخف من غير نفس ضمانات TCP.', lang: 'ar' },
      ],
    ],
  },
  {
    id: 'comp-mac-vs-ip',
    chapter: 2,
    sectionRefs: ['2.8'],
    titleEn: 'MAC Address vs IP Address',
    titleAr: 'مقارنة عنوان MAC مقابل عنوان IP',
    headers: [
      { label: 'Aspect', lang: 'en' },
      { label: 'MAC Address (Link-layer)', lang: 'en' },
      { label: 'IP Address (Network-layer)', lang: 'en' },
    ],
    rows: [
      [
        { text: 'Layer', lang: 'en' },
        { text: 'Link-layer identifier.', lang: 'en' },
        { text: 'Network-layer identifier.', lang: 'en' },
      ],
      [
        { text: 'Delivery Scope', lang: 'en' },
        { text: 'Used for local-link delivery.', lang: 'en' },
        { text: 'Used for delivery across networks.', lang: 'en' },
      ],
      [
        { text: 'Association', lang: 'en' },
        { text: 'Associated with a network interface.', lang: 'en' },
        { text: 'Identifies a network endpoint/location for IP communication.', lang: 'en' },
      ],
    ],
  },
  {
    id: 'comp-switch-router-forwarding',
    chapter: 2,
    sectionRefs: ['2.9'],
    titleEn: 'Switch vs Router & Forwarding vs Routing',
    titleAr: 'مقارنة السويتش والراوتر والتمرير والتوجيه',
    headers: [
      { label: 'Concept / Device', lang: 'en' },
      { label: 'Role in English', lang: 'en' },
      { label: 'التوضيح بالعربي', lang: 'ar' },
    ],
    rows: [
      [
        { text: 'LAN Switch', lang: 'en' },
        { text: 'Generally makes forwarding decisions using link-layer information.', lang: 'en' },
        { text: 'يمرر الإطارات داخل الشبكة المحلية بمعلومات طبقة الوصلة.', lang: 'ar' },
      ],
      [
        { text: 'Router', lang: 'en' },
        { text: 'Uses network-layer information to move packets between networks.', lang: 'en' },
        { text: 'ينقل الحزم بين الشبكات بمعلومات طبقة الشبكة (IP).', lang: 'ar' },
      ],
      [
        { text: 'Forwarding', lang: 'en' },
        { text: 'Local action: sending a received data unit toward its next destination.', lang: 'en' },
        { text: 'أبعت البيانات من أي interface دلوقتي؟', lang: 'ar' },
      ],
      [
        { text: 'Routing', lang: 'en' },
        { text: 'Path determination: determining paths between networks.', lang: 'en' },
        { text: 'أختار أنهي مسار يوصل للشبكة المطلوبة؟', lang: 'ar' },
      ],
    ],
  },
  {
    id: 'comp-static-vs-dynamic',
    chapter: 2,
    sectionRefs: ['2.10'],
    titleEn: 'Static Routing vs Dynamic Routing',
    titleAr: 'مقارنة التوجيه الثابت مقابل التوجيه الديناميكي',
    headers: [
      { label: 'Aspect', lang: 'en' },
      { label: 'Static Routing', lang: 'en' },
      { label: 'Dynamic Routing', lang: 'en' },
    ],
    rows: [
      [
        { text: 'Configuration', lang: 'en' },
        { text: 'Manually configured.', lang: 'en' },
        { text: 'Learns and updates routes through protocols.', lang: 'en' },
      ],
      [
        { text: 'Best Fit', lang: 'en' },
        { text: 'Simple in small, stable networks.', lang: 'en' },
        { text: 'Useful when networks change or grow.', lang: 'en' },
      ],
      [
        { text: 'Path Changes', lang: 'en' },
        { text: 'Requires manual changes when paths change.', lang: 'en' },
        { text: 'Can adapt to changes automatically.', lang: 'en' },
      ],
    ],
  },
  {
    id: 'comp-guided-vs-unguided',
    chapter: 3,
    sectionRefs: ['3.1', '3.7'],
    titleEn: 'Guided Media vs Unguided Media',
    titleAr: 'مقارنة الوسائط الموجهة مقابل غير الموجهة',
    headers: [
      { label: 'Aspect', lang: 'en' },
      { label: 'Guided Media', lang: 'en' },
      { label: 'Unguided Media (Wireless)', lang: 'en' },
    ],
    rows: [
      [
        { text: 'Signal Path', lang: 'en' },
        { text: 'Signals travel through a physical path.', lang: 'en' },
        { text: 'Signals propagate through space without a physical cable.', lang: 'en' },
      ],
      [
        { text: 'Examples', lang: 'en' },
        { text: 'Copper cable (Twisted-pair, Coaxial) or Optical fiber.', lang: 'en' },
        { text: 'Radio waves (Wi-Fi, Bluetooth, cellular, satellite).', lang: 'en' },
      ],
      [
        { text: 'المعنى بالعربي', lang: 'ar' },
        { text: 'وسط مادي يوجه الإشارة داخل كابل أو ألياف ضوئية.', lang: 'ar' },
        { text: 'الإشارة تنتقل في الهواء أو الفضاء من غير كابل موجه.', lang: 'ar' },
      ],
    ],
  },
  {
    id: 'comp-utp-vs-stp',
    chapter: 3,
    sectionRefs: ['3.3'],
    titleEn: 'UTP vs STP (Twisted-Pair)',
    titleAr: 'مقارنة الكابل المجدول غير المحمي والمحمي',
    headers: [
      { label: 'Aspect', lang: 'en' },
      { label: 'UTP (Unshielded Twisted Pair)', lang: 'en' },
      { label: 'STP (Shielded Twisted Pair)', lang: 'en' },
    ],
    rows: [
      [
        { text: 'Shielding', lang: 'en' },
        { text: 'No additional overall metallic shielding around the pairs.', lang: 'en' },
        { text: 'Includes shielding to provide extra protection against interference.', lang: 'en' },
      ],
      [
        { text: 'المعنى بالعربي', lang: 'ar' },
        { text: 'زوج مجدول غير محمي بطبقة درع معدني إضافية.', lang: 'ar' },
        { text: 'زوج مجدول محمي بطبقة درع لتقليل التداخل الكهرومغناطيسي.', lang: 'ar' },
      ],
    ],
  },
  {
    id: 'comp-cables-all',
    chapter: 3,
    sectionRefs: ['3.3', '3.4', '3.5'],
    titleEn: 'Twisted-Pair vs Coaxial Cable vs Optical Fiber',
    titleAr: 'المقارنة الشاملة للكابلات الثلاثة (النقطة 10 في رادار المراجعة)',
    headers: [
      { label: 'Feature', lang: 'en' },
      { label: 'Twisted-Pair Cable (3.3)', lang: 'en' },
      { label: 'Coaxial Cable (3.4)', lang: 'en' },
      { label: 'Optical Fiber (3.5)', lang: 'en' },
    ],
    rows: [
      [
        { text: 'Signal Type', lang: 'en' },
        { text: 'Electrical signals over insulated copper pairs', lang: 'en' },
        { text: 'Electrical signals over central copper conductor', lang: 'en' },
        { text: 'Light signals through thin glass or plastic fiber', lang: 'en' },
      ],
      [
        { text: 'Construction', lang: 'en' },
        { text: 'Pairs of insulated conductors twisted together (UTP / STP)', lang: 'en' },
        { text: 'Central conductor, dielectric insulation, metallic shield, outer jacket', lang: 'en' },
        { text: 'Core (n1), cladding (n2, n1 > n2), protective coating/jacket', lang: 'en' },
      ],
      [
        { text: 'EMI / Interference', lang: 'en' },
        { text: 'Twisting reduces EMI & crosstalk, still affected by interference', lang: 'en' },
        { text: 'Metallic shield helps protect against external interference', lang: 'en' },
        { text: 'Low EMI (very low susceptibility to electromagnetic interference)', lang: 'en' },
      ],
      [
        { text: 'Common Uses', lang: 'en' },
        { text: 'Local Area Networks (LANs) and telephone systems', lang: 'en' },
        { text: 'Cable television, broadband distribution, earlier networks', lang: 'en' },
        { text: 'Internet backbones, long-distance telecom, links between buildings/data centers', lang: 'en' },
      ],
      [
        { text: 'Cost & Installation', lang: 'en' },
        { text: 'Common, flexible, relatively low cost, easy to install', lang: 'en' },
        { text: 'Layered shielded coaxial structure', lang: 'en' },
        { text: 'Physically delicate, specialized installation/repair, costly optical equipment', lang: 'en' },
      ],
    ],
  },
];
