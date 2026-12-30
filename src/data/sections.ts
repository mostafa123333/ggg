import { StudySection } from '../types';

export const SECTIONS: StudySection[] = [
  // ==========================================
  // CHAPTER 2 — Networks and Protocol Architectures (8 Sections)
  // ==========================================
  {
    id: '2.1',
    chapter: 2,
    number: '2.1',
    titleEn: 'Introduction to Computer Networks',
    titleAr: 'مقدمة في شبكات الحاسب',
    definitionEn:
      'A computer network is a collection of interconnected devices that exchange information and share resources.',
    arabicExplanation:
      'شبكة الكمبيوتر هي مجموعة أجهزة متصلة ببعض بتتبادل البيانات والمعلومات وبتشارك الموارد، زي الطابعات والملفات والإنترنت.',
    cramSummaryAr:
      'مجموعة أجهزة متصلة تتبادل المعلومات وتشارك الموارد، وتحتاج اتصالًا ماديًا (كابل/لاسلكي) وقواعد منطقية (بروتوكولات).',
    blocks: [
      {
        headingEn: 'Why are networks used?',
        headingAr: 'أغراض وفوائد استخدام الشبكات',
        bullets: [
          {
            termEn: 'Information exchange',
            descAr: 'نقل وتبادل البيانات بين الأجهزة.',
          },
          {
            termEn: 'Resource sharing',
            descEn: 'printers, servers, and storage',
            descAr: 'مشاركة موارد مثل الطابعات والسيرفرات ووحدات التخزين.',
          },
          {
            termEn: 'Communication',
            descAr: 'تمكين المستخدمين والتطبيقات من التواصل.',
          },
          {
            termEn: 'Access to services',
            descAr: 'الوصول لخدمات داخل الشبكة أو خارجها.',
          },
        ],
      },
      {
        headingEn: 'Network communication requirements',
        headingAr: 'متطلبات الاتصال الشبكي',
        bullets: [
          {
            termEn: 'Physical connectivity',
            descEn: 'cable or wireless link',
            descAr: 'وجود اتصال فعلي بين الأجهزة عن طريق كابل أو وصلة لاسلكية.',
          },
          {
            termEn: 'Logical rules',
            descAr: 'قواعد وبروتوكولات بتنظم شكل وتوقيت وطريقة تبادل البيانات.',
          },
        ],
      },
      {
        headingEn: 'Types of network traffic',
        headingAr: 'أنواع حركة البيانات على الشبكة',
        bullets: [
          {
            termEn: 'Application data',
            descAr: 'بيانات التطبيقات التي يستخدمها الشخص.',
          },
          {
            termEn: 'Control information',
            descAr: 'معلومات تساعد على تنظيم الاتصال والتحكم فيه.',
          },
          {
            termEn: 'Routing information',
            descAr: 'معلومات تستخدمها أجهزة الشبكة لاختيار المسارات.',
          },
          {
            termEn: 'Management traffic',
            descAr: 'معلومات لمراقبة الشبكة وإدارتها.',
          },
        ],
      },
    ],
    exampleEn:
      'A university network may connect laboratories, servers, wireless users, printers, and external services.',
    exampleAr:
      'شبكة الجامعة ممكن تربط أجهزة المعامل بالسيرفرات والطابعات والـ Wi-Fi، وتحدد سياسات مختلفة لأنواع البيانات.',
    examFocusEn:
      'Define a computer network; explain its purposes; distinguish physical connectivity from logical rules.',
    comparisonIds: [],
  },
  {
    id: '2.2',
    chapter: 2,
    number: '2.2',
    titleEn: 'Network Scope: PAN, LAN, MAN, WAN',
    titleAr: 'النطاق الجغرافي للشبكات',
    definitionEn: 'Networks can be classified according to their geographical coverage.',
    arabicExplanation:
      'يتم تصنيف الشبكات حسب المساحة الجغرافية التي تغطيها الشبكة. أهم معيار هنا هو حجم التغطية من الأصغر للأكبر.',
    cramSummaryAr:
      'تصنيف الشبكات حسب التغطية الجغرافية من الأصغر للأكبر: شخصية ثم محلية ثم حضرية (مدينة) ثم واسعة.',
    keyRuleEn: 'Order from smallest to largest: PAN -> LAN -> MAN -> WAN',
    keyRuleAr: 'الترتيب من الأصغر للأكبر في المساحة الجغرافية.',
    blocks: [
      {
        headingEn: 'Important differences',
        headingAr: 'الفروق الجوهرية بين النطاقات الأربعة',
        bullets: [
          {
            termEn: 'PAN (Personal Area Network)',
            descEn: 'smallest coverage; usually personal devices (Very small area around a person).',
            descAr: 'شبكة شخصية، مثل ربط الهاتف بسماعة بلوتوث.',
          },
          {
            termEn: 'LAN (Local Area Network)',
            descEn: 'limited local area (Room, building, or site); often managed by one organization.',
            descAr: 'شبكة محلية في منزل أو معمل أو مبنى.',
          },
          {
            termEn: 'MAN (Metropolitan Area Network)',
            descEn: 'larger than a LAN and commonly covers a city or metropolitan region.',
            descAr: 'شبكة تغطي منطقة حضرية أو مدينة.',
          },
          {
            termEn: 'WAN (Wide Area Network)',
            descEn: 'large geographic areas; connects distant networks and may involve multiple service providers.',
            descAr: 'شبكة واسعة تربط أماكن بعيدة، وقد تمتد بين دول.',
          },
        ],
      },
    ],
    keyNoteEn:
      "A network's scope can affect technology, ownership, cost, and performance. Modern networks may overlap categories.",
    keyNoteAr:
      'نطاق الشبكة يؤثر على التكنولوجيا المستخدمة والملكية والتكلفة والأداء، وقد تتداخل الشبكات الحديثة بين هذه الفئات.',
    examFocusEn: 'Compare PAN, LAN, MAN, and WAN; give an example of each.',
    comparisonIds: ['comp-network-scope'],
  },
  {
    id: '2.3',
    chapter: 2,
    number: '2.3',
    titleEn: 'Network Architecture',
    titleAr: 'معمارية وتنظيم الشبكة',
    definitionEn:
      'Network architecture describes how network functions, devices, services, and protocols are organized.',
    arabicExplanation:
      'تصميم أو تنظيم الشبكة — الأجهزة والخدمات بتتوزع إزاي، ومين بيقدم الخدمة لمين، وإزاي الأجزاء بتتواصل.',
    cramSummaryAr:
      'تنظيم وظائف وأجهزة وخدمات وبروتوكولات الشبكة (خادم-عميل، نظير لنظير، مركزي، موزع، وسحابي).',
    blocks: [
      {
        headingEn: 'Common architectural patterns (5)',
        headingAr: 'الأنماط المعمارية الشائعة للشبكات',
        bullets: [
          {
            termEn: '1. Client-Server Architecture',
            descEn: 'A server provides services or resources, and clients request and use them.',
            descAr: 'جهاز أو أكثر بيقدموا الخدمة (خادم)، وباقي الأجهزة تطلب الخدمة (عملاء).',
          },
          {
            termEn: '2. Peer-to-Peer (P2P) Architecture',
            descEn:
              'Devices can communicate and share resources directly. A device may act as both a client and a provider.',
            descAr: 'الأجهزة تتعامل مع بعض مباشرة، وكل جهاز يقدر يطلب موارد ويشارك موارده.',
          },
          {
            termEn: '3. Centralized Architecture',
            descEn: 'Important services or control are concentrated in a central system.',
            descAr: 'الإدارة أو المعالجة الأساسية متركزة في مكان أو نظام مركزي.',
          },
          {
            termEn: '4. Distributed Architecture',
            descEn:
              'Processing or data is spread across multiple systems (helps in scalability and resilience).',
            descAr: 'الشغل والبيانات متوزعين على أكثر من جهاز أو نظام؛ مما يساعد في التوسع والمرونة.',
          },
          {
            termEn: '5. Cloud-oriented Architecture',
            descEn:
              'Computing resources and services are provided through network-accessible cloud systems.',
            descAr: 'موارد زي التخزين والمعالجة والتطبيقات بتتوفر عبر خدمات سحابية عبر الشبكة.',
          },
        ],
      },
    ],
    exampleEn: 'A student uses a browser (client) to access a university web server.',
    exampleAr: 'طالب يستخدم المتصفح (عميل) للدخول إلى سيرفر موقع الجامعة.',
    examFocusEn:
      'Define network architecture; explain client-server and peer-to-peer; compare centralized and distributed designs.',
    comparisonIds: ['comp-cs-vs-p2p', 'comp-centralized-vs-distributed'],
  },
  {
    id: '2.6',
    chapter: 2,
    number: '2.6',
    titleEn: 'The TCP/IP Architecture',
    titleAr: 'معمارية بروتوكولات TCP/IP',
    definitionEn:
      'TCP/IP is the practical protocol architecture used for communication across the Internet and interconnected networks. The book presents four layers.',
    arabicExplanation:
      'هي معمارية البروتوكولات العملية المستخدمة للاتصال عبر الإنترنت والشبكات المترابطة، وتتكون في الكتاب من 4 طبقات مرتبة من الأعلى للأسفل.',
    cramSummaryAr:
      'معمارية الإنترنت العملية من 4 طبقات: التطبيقات، النقل، الإنترنت، والوصلة المحلية.',
    blocks: [
      {
        headingEn: 'The Four TCP/IP Layers (Top to Bottom)',
        headingAr: 'طبقات TCP/IP الأربع من الأعلى للأسفل',
        bullets: [
          {
            termEn: '4. Application Layer',
            descEn: 'Provides network services to applications. Examples: HTTP, DNS, SMTP (also FTP, SSH).',
            descAr: 'خدمات الشبكة التي تتعامل معها التطبيقات.',
          },
          {
            termEn: '3. Transport Layer',
            descEn: 'Provides end-to-end transport services. Examples: TCP, UDP.',
            descAr: 'نقل البيانات بين التطبيقات على الطرفين.',
          },
          {
            termEn: '2. Internet Layer',
            descEn:
              'Provides IP addressing and delivery between networks. Examples: IP (IPv4/IPv6, ICMP, ARP).',
            descAr: 'العنونة وتوصيل الحزم بين الشبكات.',
          },
          {
            termEn: '1. Link Layer',
            descEn:
              'Provides access to the local transmission medium. Examples: Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11), ARP, Fiber/Hardware.',
            descAr: 'نقل البيانات على الوصلة أو الشبكة المحلية.',
          },
        ],
      },
      {
        headingEn: 'Transport Protocols: TCP vs UDP',
        headingAr: 'بروتوكولات طبقة النقل',
        bullets: [
          {
            termEn: 'TCP (Transmission Control Protocol)',
            descEn: 'Connection-oriented transport protocol; provides reliable, ordered delivery.',
            descAr: 'يركز على توصيل البيانات بشكل موثوق ومرتب.',
          },
          {
            termEn: 'UDP (User Datagram Protocol)',
            descEn:
              'Connectionless transport protocol; has less built-in delivery control and is useful when low overhead is important.',
            descAr: 'يقدم نقلًا أبسط وأخف بدون نفس ضمانات TCP.',
          },
        ],
      },
    ],
    examFocusEn: 'Draw the four TCP/IP layers in order; explain the role of each; compare TCP and UDP.',
    comparisonIds: ['comp-tcpip-layers', 'comp-tcp-vs-udp'],
    diagramId: 'tcpip',
  },
  {
    id: '2.8',
    chapter: 2,
    number: '2.8',
    titleEn: 'Addressing in Networks',
    titleAr: 'العنونة في الشبكات',
    definitionEn:
      'Addressing uses identifiers to identify devices, interfaces, or endpoints so data can be delivered to the correct destination.',
    arabicExplanation:
      'استخدام عناوين تميز الأجهزة أو واجهات الشبكة عشان البيانات تعرف تروح لمين وتوصل للوجهة الصحيحة.',
    cramSummaryAr:
      'استخدام مُعرّفات لتحديد الأجهزة والواجهات؛ عنوان MAC للتوصيل المحلي وعنوان IP للتوصيل عبر الشبكات.',
    blocks: [
      {
        headingEn: 'MAC Address vs IP Address',
        headingAr: 'الفرق بين العنوان الفيزيائي والعنوان الشبكي',
        bullets: [
          {
            termEn: 'MAC Address (Link-layer)',
            descEn:
              'Link-layer identifier; used for local-link delivery; associated with a network interface.',
            descAr: 'مُعرّف على مستوى الوصلة يُستخدم للتوصيل داخل الشبكة المحلية ومرتبط ببطاقة الشبكة.',
          },
          {
            termEn: 'IP Address (Network-layer)',
            descEn:
              'Network-layer identifier; used for delivery across networks; identifies a network endpoint/location for IP communication.',
            descAr: 'مُعرّف على مستوى الشبكة يُستخدم لتوصيل البيانات بين الشبكات المختلفة.',
          },
        ],
      },
    ],
    keyNoteEn:
      'A packet may cross several routers while its source and destination IP addresses remain associated with the original endpoints.',
    keyNoteAr:
      'الراوترات بتنقل الحزمة بين الشبكات لكن عنواني IP للمصدر والوجهة بيظلوا مرتبطين بالطرفين الأصليين في الاتصال.',
    examFocusEn: 'Explain why addressing is needed; compare MAC and IP addresses.',
    comparisonIds: ['comp-mac-vs-ip'],
  },
  {
    id: '2.9',
    chapter: 2,
    number: '2.9',
    titleEn: 'Switching and Forwarding',
    titleAr: 'التبديل والتوجيه المحلي',
    definitionEn:
      'Switching moves traffic through a network by selecting an outgoing interface, while forwarding is the local act of sending a received data unit toward its next destination.',
    arabicExplanation:
      'التبديل يمرر البيانات داخل الشبكة باختيار المنفذ المناسب، أما التمرير المحلي فهو القرار والتنفيذ المحلي لإرسال البيانات للخطوة التالية.',
    cramSummaryAr:
      'التوجيه (Routing) يحدد المسار بين الشبكات، بينما التمرير (Forwarding) ينفذ الإرسال المحلي من المنفذ المناسب.',
    blocks: [
      {
        headingEn: 'Key Terms',
        headingAr: 'المصطلحات الأساسية',
        bullets: [
          {
            termEn: 'Switching',
            descEn: 'moves traffic through a network by selecting an outgoing interface.',
            descAr: 'تمرير البيانات داخل الشبكة باختيار المنفذ المناسب.',
          },
          {
            termEn: 'Forwarding',
            descEn: 'the local act of sending a received data unit toward its next destination.',
            descAr: 'القرار والتنفيذ المحلي لإرسال البيانات للخطوة التالية (أبعت البيانات من أي منفذ دلوقتي؟).',
          },
          {
            termEn: 'Routing',
            descEn: 'path determination across networks.',
            descAr: 'تحديد المسار — أختار أنهي مسار يوصل للشبكة المطلوبة؟',
          },
        ],
      },
      {
        headingEn: 'LAN Switch vs Router',
        headingAr: 'السويتش مقابل الراوتر',
        bullets: [
          {
            termEn: 'LAN Switch',
            descEn: 'generally makes forwarding decisions using link-layer information.',
            descAr: 'يتخذ قرارات التمرير غالبًا باستخدام معلومات طبقة الوصلة المحلية.',
          },
          {
            termEn: 'Router',
            descEn: 'uses network-layer information to move packets between networks.',
            descAr: 'يستخدم معلومات طبقة الشبكة لنقل الحزم بين الشبكات المختلفة.',
          },
        ],
      },
    ],
    keyNoteEn: 'Routing determines the path; Forwarding executes the local step of sending data along that path.',
    keyNoteAr: 'التوجيه بيحدد الطريق، والتمرير بينفذ خطوة إرسال البيانات على الطريق ده.',
    examFocusEn:
      'Differentiate switching, forwarding, and routing; explain the difference between a switch and a router.',
    comparisonIds: ['comp-switch-router-forwarding'],
  },
  {
    id: '2.10',
    chapter: 2,
    number: '2.10',
    titleEn: 'Routing Concepts',
    titleAr: 'مفاهيم التوجيه بين الشبكات',
    definitionEn: 'Routing is the process of determining paths between networks.',
    arabicExplanation:
      'تحديد المسارات اللي البيانات هتمشي فيها عشان تنتقل من شبكة لشبكة تانية.',
    cramSummaryAr:
      'تحديد المسارات بين الشبكات؛ إما يدويًا (ثابت) للشبكات الصغيرة المستقرة أو تلقائيًا عبر بروتوكولات (ديناميكي) يتكيف مع الأعطال.',
    blocks: [
      {
        headingEn: 'Static Routing vs Dynamic Routing',
        headingAr: 'التوجيه الثابت مقابل التوجيه الديناميكي',
        bullets: [
          {
            termEn: 'Static Routing',
            descEn:
              'Manually configured; simple in small, stable networks; requires manual changes when paths change.',
            descAr: 'يُضبط يدويًا، بسيط في الشبكات الصغيرة المستقرة، ويحتاج تعديلًا يدويًا عند تغير المسارات.',
          },
          {
            termEn: 'Dynamic Routing',
            descEn:
              'Learns and updates routes through protocols; useful when networks change or grow; can adapt to changes automatically.',
            descAr: 'يتعلم ويحدّث المسارات عبر بروتوكولات، مناسب للشبكات المتغيرة أو المتنامية، ويتكيف تلقائيًا مع التغيرات أو انقطاع الوصلات.',
          },
        ],
      },
      {
        headingEn: 'Routing decisions may consider',
        headingAr: 'عوامل اتخاذ قرار التوجيه',
        bullets: [
          {
            termEn: 'Reachability',
            descAr: 'هل الوجهة ممكن الوصول ليها؟',
          },
          {
            termEn: 'Metrics',
            descAr: 'قياسات للمقارنة بين المسارات.',
          },
          {
            termEn: 'Policies',
            descAr: 'قواعد تحدد المسارات المسموحة أو المفضلة.',
          },
          {
            termEn: 'Administrative preferences',
            descAr: 'تفضيلات مسؤول الشبكة.',
          },
        ],
      },
    ],
    examFocusEn:
      'Explain routing; compare static and dynamic routing; explain how dynamic routing can respond to a link failure.',
    comparisonIds: ['comp-static-vs-dynamic'],
  },
  {
    id: '2.17',
    chapter: 2,
    number: '2.17',
    titleEn: 'Security and Protocol Architecture',
    titleAr: 'أمن الشبكات ومعمارية البروتوكولات',
    definitionEn:
      'Network security protects data, devices, and network services against unauthorized access, misuse, modification, or disruption.',
    arabicExplanation:
      'حماية البيانات والأجهزة والخدمات من الوصول غير المصرح به أو التغيير أو التعطيل.',
    cramSummaryAr:
      'حماية الشبكة عبر مثلث السرية والسلامة والتوافر، مع تطبيق الدفاع متعدد الطبقات عبر طبقات البروتوكول.',
    blocks: [
      {
        headingEn: 'CIA Triad (Core Security Goals)',
        headingAr: 'الأهداف الثلاثة الأساسية لأمن المعلومات',
        bullets: [
          {
            termEn: 'Confidentiality',
            descEn: 'Information is accessible only to authorized parties.',
            descAr: 'السرية — البيانات ما يشوفهاش غير المصرح لهم.',
          },
          {
            termEn: 'Integrity',
            descEn: 'Information is protected against unauthorized modification.',
            descAr: 'السلامة — البيانات ما تتغيرش بشكل غير مصرح به.',
          },
          {
            termEn: 'Availability',
            descEn: 'Systems and data remain accessible when needed.',
            descAr: 'التوافر — الخدمة والبيانات يفضلوا متاحين وقت الحاجة.',
          },
        ],
      },
      {
        headingEn: 'Layered Security & Defense in Depth',
        headingAr: 'الأمان عبر الطبقات والدفاع في العمق',
        bullets: [
          {
            termEn: 'Security across protocol layers',
            descEn:
              'Link-level protection for a local connection, network-level protection for IP communication, and transport or application security for endpoints or applications.',
            descAr: 'توزيع الحماية على مستوى الوصلة المحلية، ومستوى الشبكة، ومستوى النقل أو التطبيقات.',
          },
          {
            termEn: 'Defense in depth',
            descEn:
              'Using multiple security protections at different levels so that one failed protection does not automatically expose the entire system.',
            descAr: 'استخدام أكثر من طبقة حماية في مستويات مختلفة؛ لو واحدة حصل فيها خلل تفضل وسائل تانية تحمي النظام.',
          },
        ],
      },
    ],
    examFocusEn:
      'Explain confidentiality, integrity, and availability; discuss why security should be considered across protocol layers.',
    comparisonIds: [],
  },

  // ==========================================
  // CHAPTER 3 — Transmission Media and Transmission Impairments (7 Sections)
  // ==========================================
  {
    id: '3.1',
    chapter: 3,
    number: '3.1',
    titleEn: 'Transmission Media',
    titleAr: 'وسائط النقل',
    definitionEn: 'Transmission media provide the physical path over which signals travel.',
    arabicExplanation:
      'الوسط أو المسار اللي الإشارة بتتحرك من خلاله من المرسل للمستقبل.',
    cramSummaryAr:
      'المسار الفيزيائي لانتقال الإشارة: إما موجّه داخل كابل/ألياف، أو غير موجّه ينتشر في الفضاء والهواء.',
    blocks: [
      {
        headingEn: 'Guided vs Unguided Media',
        headingAr: 'الوسائط الموجهة مقابل غير الموجهة',
        bullets: [
          {
            termEn: '1. Guided Media',
            descEn: 'Signals travel through a physical path, such as copper cable or optical fiber.',
            descAr: 'وسط مادي يوجه الإشارة داخل كابل نحاسي أو ألياف ضوئية.',
          },
          {
            termEn: '2. Unguided Media',
            descEn: 'Signals propagate through space, such as radio waves.',
            descAr: 'الإشارة تنتقل في الهواء أو الفضاء من غير كابل موجه.',
          },
        ],
      },
      {
        headingEn: 'Factors when selecting a medium',
        headingAr: 'عوامل اختيار وسيط النقل',
        bullets: [
          { termEn: 'Bandwidth', descAr: 'سعة النطاق الترددي ومعدل نقل البيانات.' },
          { termEn: 'Distance', descAr: 'المسافة المطلوب تغطيتها.' },
          { termEn: 'Installation cost', descAr: 'تكلفة التركيب والتمديد.' },
          { termEn: 'Electromagnetic behavior', descAr: 'مدى التأثر بالتداخل الكهرومغناطيسي.' },
          { termEn: 'Security exposure', descAr: 'مدى التعرض للتنصت أو الاختراق.' },
          { termEn: 'Maintenance', descAr: 'سهولة وتكلفة الصيانة.' },
        ],
      },
    ],
    keyNoteEn: 'Selection depends on the whole system, not just nominal speed.',
    keyNoteAr: 'اختيار الوسيط يعتمد على متطلبات النظام بالكامل وليس السرعة الاسمية فقط.',
    examFocusEn:
      'Define transmission media; compare guided and unguided media; list factors affecting medium selection.',
    comparisonIds: ['comp-guided-vs-unguided'],
  },
  {
    id: '3.3',
    chapter: 3,
    number: '3.3',
    titleEn: 'Twisted-Pair Cable',
    titleAr: 'الكابلات المجدولة (الأزواج الملفوفة)',
    definitionEn:
      'Twisted-pair cable contains pairs of insulated conductors twisted together to reduce electromagnetic interference and crosstalk.',
    arabicExplanation:
      'كابل من أسلاك نحاس معزولة، كل سلكين بيتلفوا حوالين بعض لتقليل التداخل الكهرومغناطيسي وتداخل الإشارات بين الأزواج.',
    cramSummaryAr:
      'أزواج أسلاك نحاسية معزولة ملفوفة معًا لتقليل التداخل والـ Crosstalk؛ منها غير محمي UTP ومحمي STP.',
    blocks: [
      {
        headingEn: 'UTP vs STP',
        headingAr: 'النوع غير المحمي مقابل المحمي',
        bullets: [
          {
            termEn: 'UTP (Unshielded Twisted Pair)',
            descEn: 'No additional overall metallic shielding around the pairs.',
            descAr: 'بدون طبقة درع معدني إضافي حول الأزواج.',
          },
          {
            termEn: 'STP (Shielded Twisted Pair)',
            descEn: 'Includes shielding to provide extra protection against interference.',
            descAr: 'يتضمن طبقة حماية معدنية لتقليل التداخل بشكل إضافي.',
          },
        ],
      },
      {
        headingEn: 'Uses, Performance Factors, Advantages & Limitations',
        headingAr: 'الاستخدامات وعوامل الأداء والمميزات والعيوب',
        bullets: [
          {
            termEn: 'Uses',
            descEn: 'Local Area Networks (LANs) and telephone systems.',
            descAr: 'الشبكات المحلية وأنظمة الهاتف.',
          },
          {
            termEn: 'Performance factors',
            descEn:
              'Conductor quality, twist characteristics, shielding, connector quality, installation practices.',
            descAr: 'جودة الموصل، خصائص اللف، التدريع، جودة الموصلات، وطريقة التركيب.',
          },
          {
            termEn: 'Advantages',
            descEn: 'Common, flexible, relatively low cost, easy to install.',
            descAr: 'شائع، مرن، منخفض التكلفة نسبيًا، وسهل التركيب.',
          },
          {
            termEn: 'Limitations',
            descEn: 'Affected by interference, cable quality, and installation.',
            descAr: 'يتأثر بالتداخل وجودة الكابل ودقة التركيب.',
          },
        ],
      },
    ],
    examFocusEn:
      'Explain why pairs are twisted; compare UTP and STP; mention uses and factors affecting performance.',
    comparisonIds: ['comp-utp-vs-stp', 'comp-cables-all'],
  },
  {
    id: '3.4',
    chapter: 3,
    number: '3.4',
    titleEn: 'Coaxial Cable',
    titleAr: 'الكابل المحوري',
    definitionEn:
      'Coaxial cable contains a central conductor, dielectric insulation, shielding, and an outer jacket.',
    arabicExplanation:
      'كابل محوري فيه موصل نحاسي في المنتصف، حواليه عازل، وبعده طبقة حماية معدنية، وفي الخارج غلاف حماية.',
    cramSummaryAr:
      'يتكون من 4 طبقات من الداخل للخارج: موصل مركزي للإشارة، عازل، درع معدني ضد التداخل، وغلاف خارجي.',
    blocks: [
      {
        headingEn: '4 Components of Coaxial Cable',
        headingAr: 'المكونات الأربعة للكابل المحوري',
        bullets: [
          {
            termEn: '1. Central conductor',
            descEn: 'carries the signal.',
            descAr: 'الموصل النحاسي المركزي الذي يحمل الإشارة.',
          },
          {
            termEn: '2. Dielectric insulation',
            descEn: 'separates the central conductor from the shield.',
            descAr: 'طبقة العزل التي تفصل الموصل المركزي عن الدرع المعدني.',
          },
          {
            termEn: '3. Shield',
            descEn: 'helps protect against external interference.',
            descAr: 'الدرع المعدني لحماية الإشارة من التداخل الخارجي.',
          },
          {
            termEn: '4. Outer jacket',
            descEn: 'protects the cable physically.',
            descAr: 'الغلاف الخارجي لحماية الكابل ماديًا.',
          },
        ],
      },
      {
        headingEn: 'Common Uses',
        headingAr: 'الاستخدامات الشائعة',
        bullets: [
          {
            termEn: 'Uses',
            descEn:
              'Cable television, broadband distribution, and some earlier computer-network systems.',
            descAr: 'تلفزيون الكابل، توزيع الإنترنت عريض النطاق، وبعض أنظمة شبكات الحاسب القديمة.',
          },
        ],
      },
    ],
    examFocusEn:
      'Draw and label the coaxial cable; explain the function of its components; mention its uses.',
    comparisonIds: ['comp-cables-all'],
    diagramId: 'coaxial',
  },
  {
    id: '3.5',
    chapter: 3,
    number: '3.5',
    titleEn: 'Optical Fiber',
    titleAr: 'الألياف الضوئية',
    definitionEn:
      'Optical fiber is a transmission medium that carries information as light through a thin glass or plastic fiber.',
    arabicExplanation:
      'الألياف الضوئية بتنقل البيانات باستخدام الضوء بدل الإشارات الكهربائية في الأسلاك النحاسية.',
    cramSummaryAr:
      'تنقل البيانات كضوء داخل القلب الزجاجي المحاط بالكسوة اعتمادًا على الانعكاس الكلي الداخلي؛ سريعة جدًا ولا تتأثر بالتداخل الكهرومغناطيسي.',
    blocks: [
      {
        headingEn: '3 Structure Components',
        headingAr: 'المكونات الثلاثة لليفة الضوئية',
        bullets: [
          {
            termEn: '1. Core',
            descEn: 'central region through which light travels (higher refractive index).',
            formulaEn: 'n1',
            descAr: 'القلب المركزي الذي ينتقل خلاله الضوء وله معامل انكسار أعلى.',
          },
          {
            termEn: '2. Cladding',
            descEn:
              'surrounds the core and helps keep light inside it via total internal reflection (lower refractive index).',
            formulaEn: 'n2, n1 > n2',
            descAr: 'الطبقة المحيطة بالقلب وتحافظ على بقاء الضوء داخله عبر الانعكاس الكلي الداخلي.',
          },
          {
            termEn: '3. Protective coating/jacket',
            descEn: 'protects the fiber from moisture and damage.',
            descAr: 'الغلاف الواقي لحماية الليفة من الرطوبة والتلف.',
          },
        ],
      },
      {
        headingEn: 'Advantages, Limitations & Uses',
        headingAr: 'المميزات والقيود والاستخدامات',
        bullets: [
          {
            termEn: 'Advantages',
            descEn: 'High bandwidth, long-distance communication, low EMI, difficult to tap.',
            descAr: 'سعة عالية جدًا، مسافات طويلة، مقاومة عالية للتداخل الكهرومغناطيسي، وصعوبة التنصت.',
          },
          {
            termEn: 'Limitations',
            descEn: 'Specialized installation/repair, physically delicate, optical equipment cost.',
            descAr: 'تحتاج تركيبًا وإصلاحًا متخصصًا، حساسة للكسر، وتكلفة المعدات الضوئية مرتفعة.',
          },
          {
            termEn: 'Uses',
            descEn:
              'Internet backbones, long-distance telecom, links between buildings/data centers.',
            descAr: 'العمود الفقري للإنترنت، الاتصالات بعيدة المدى، والربط بين المباني ومراكز البيانات.',
          },
        ],
      },
    ],
    examFocusEn:
      'Explain how optical fiber carries data; draw and label its structure; discuss advantages and limitations.',
    comparisonIds: ['comp-cables-all'],
    diagramId: 'fiber',
  },
  {
    id: '3.7',
    chapter: 3,
    number: '3.7',
    titleEn: 'Wireless Transmission',
    titleAr: 'النقل اللاسلكي',
    definitionEn:
      'Wireless transmission sends signals through space without using a physical cable as the transmission path.',
    arabicExplanation:
      'نقل البيانات لاسلكيًا عن طريق إشارات تنتشر في الهواء أو الفضاء بدل ما تمشي داخل كابل.',
    cramSummaryAr:
      'إرسال موجات كهرومغناطيسية عبر الفضاء دون كابل؛ يوفر الحركة والمرونة لكنه أكثر عرضة للتداخل والعوائق ويحتاج تأمينًا.',
    blocks: [
      {
        headingEn: 'Characteristics, Examples, Advantages & Limitations',
        headingAr: 'الخصائص والأمثلة والمميزات والعيوب',
        bullets: [
          {
            termEn: 'Characteristics',
            descEn:
              'Electromagnetic waves; supports mobility; depends on frequency, power, distance, obstacles, and environment.',
            descAr: 'يعتمد على الموجات الكهرومغناطيسية، ويدعم الحركة، ويتأثر بالتردد والطاقة والمسافة والعوائق والبيئة.',
          },
          {
            termEn: 'Examples',
            descEn: 'Wi-Fi, Bluetooth, cellular communication, radio communication.',
            descAr: 'الواي فاي، البلوتوث، شبكات المحمول، والاتصالات الراديوية.',
          },
          {
            termEn: 'Advantages',
            descEn: 'Mobility, flexible deployment, useful where cables are hard or costly.',
            descAr: 'حرية الحركة، مرونة النشر، ومفيد حيث يصعب تمديد الكابلات أو ترتفع تكلفتها.',
          },
          {
            termEn: 'Limitations',
            descEn:
              'More exposure to interference, signal quality varies with distance/obstacles, requires security measures.',
            descAr: 'عرضة أكبر للتداخل، تغير جودة الإشارة بالمسافة والعوائق، وضرورة تطبيق إجراءات حماية وأمان.',
          },
        ],
      },
    ],
    examFocusEn:
      'Define wireless transmission; discuss advantages and limitations; compare wireless with guided media.',
    comparisonIds: ['comp-guided-vs-unguided'],
  },
  {
    id: '3.9',
    chapter: 3,
    number: '3.9',
    titleEn: 'Satellite Communication',
    titleAr: 'الاتصال عبر الأقمار الصناعية',
    definitionEn:
      'Satellite communication uses satellites as relay systems to receive and retransmit signals between distant locations.',
    arabicExplanation:
      'بيستخدم القمر الصناعي كنقطة وسيطة تستقبل الإشارة وتعيد إرسالها لمكان تاني بعيد.',
    cramSummaryAr:
      'القمر الصناعي يعمل كمُرحّل يستقبل إشارة الصعود (Uplink) من محطة أرضية ويعيد إرسالها كإشارة هبوط (Downlink) لمحطة أخرى.',
    blocks: [
      {
        headingEn: 'Communication Steps (3)',
        headingAr: 'خطوات الاتصال عبر القمر الصناعي',
        bullets: [
          {
            termEn: '1. Uplink',
            descEn: 'An earth station sends a signal toward the satellite.',
            descAr: 'ترسل المحطة الأرضية الإشارة صعودًا نحو القمر الصناعي.',
          },
          {
            termEn: '2. Transponder / Relay',
            descEn: 'The satellite receives and relays the signal.',
            descAr: 'يستقبل القمر الصناعي الإشارة ويعيد تمريرها وتقويتها.',
          },
          {
            termEn: '3. Downlink',
            descEn: 'The satellite sends the signal back toward an earth station.',
            descAr: 'يرسل القمر الصناعي الإشارة نزولًا نحو محطة أرضية مستقبلة.',
          },
        ],
      },
      {
        headingEn: 'Uses & Limitations',
        headingAr: 'الاستخدامات والقيود',
        bullets: [
          {
            termEn: 'Uses',
            descEn: 'Large geographic coverage, broadcasting, remote areas, navigation/data.',
            descAr: 'تغطية جغرافية واسعة، البث التلفزيوني والإذاعي، المناطق النائية، والملاحة والبيانات.',
          },
          {
            termEn: 'Limitations',
            descEn: 'Significant delay (high orbits), costly equipment/service, weather effects.',
            descAr: 'تأخير زمني ملحوظ خاصة في المدارات المرتفعة، ارتفاع تكلفة المعدات والخدمة، والتأثر بالطقس.',
          },
        ],
      },
    ],
    examFocusEn:
      'Explain satellite communication; distinguish uplink and downlink; discuss advantages and limitations.',
    comparisonIds: [],
    diagramId: 'satellite',
  },
  {
    id: '3.12',
    chapter: 3,
    number: '3.12',
    titleEn: 'Noise',
    titleAr: 'الضوضاء والتشويش',
    definitionEn:
      'Noise is unwanted energy or disturbance that affects a signal during transmission and can make the received information less accurate.',
    arabicExplanation:
      'أي إشارة أو تأثير غير مرغوب فيه بيتداخل مع الإشارة الأصلية وممكن يصعب على المستقبل فهم البيانات بشكل صحيح.',
    cramSummaryAr:
      'طاقة غير مرغوبة تشوّه الإشارة (حرارية، مستحثة، تداخل أسلاك، ونبضية مفاجئة) وتسبب أخطاء بتات، وتُقلل بالتدريع والتأريض والألياف الضوئية.',
    blocks: [
      {
        headingEn: '4 Common Types of Noise',
        headingAr: 'الأنواع الأربعة الشائعة للضوضاء',
        bullets: [
          {
            termEn: 'Thermal Noise',
            descEn: 'Random motion of electrons in electronic components.',
            descAr: 'بسبب درجة الحرارة وحركة الإلكترونات العشوائية في المكونات الإلكترونية.',
          },
          {
            termEn: 'Induced Noise',
            descEn: 'External electromagnetic sources introducing unwanted signals.',
            descAr: 'بسبب مصادر كهرومغناطيسية خارجية كالمحركات وخطوط الكهرباء.',
          },
          {
            termEn: 'Crosstalk',
            descEn: 'Unwanted signal coupling from one channel/wire pair into another.',
            descAr: 'تداخل غير مرغوب للإشارة بين سلكين أو قناتين متقاربتين.',
          },
          {
            termEn: 'Impulse Noise',
            descEn: 'Short-duration, high-amplitude disturbances.',
            descAr: 'تشويش مفاجئ وقصير المدة لكنه عالي الشدة.',
          },
        ],
      },
      {
        headingEn: 'Effects & Reduction Methods',
        headingAr: 'تأثيرات الضوضاء وطرق تقليلها',
        bullets: [
          {
            termEn: 'Effects',
            descEn: 'Bit errors, reduced signal quality, less reliable communication.',
            descAr: 'حدوث أخطاء في البتات، انخفاض جودة الإشارة، وضعف موثوقية الاتصال.',
          },
          {
            termEn: 'Reduction',
            descEn:
              'Shielding, grounding, cable separation, optical fiber, error detection/correction.',
            descAr: 'التدريع المعدني، التأريض، فصل الكابلات، استخدام الألياف الضوئية، وتقنيات اكتشاف وتصحيح الأخطاء.',
          },
        ],
      },
    ],
    examFocusEn: 'Define noise; discuss its types and effects; explain ways to reduce its impact.',
    comparisonIds: [],
  },
];
