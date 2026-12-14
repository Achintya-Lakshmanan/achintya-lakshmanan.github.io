// All site copy lives here. In any string rendered through <RichText>, wrap a figure in
// **double asterisks** to highlight it; the advisor's name is linked automatically.

export interface Link {
  label: string
  href: string
}

export interface Publication {
  id: string
  name: string
  board: string
  question: string
  title?: string
  venue: string
  year: string
  authors: string[]
  summary: string
  /** What I did on it. */
  contribution?: string
  link: string
  results?: {
    model: string
    headline: string
    label: string
  }[]
}

export interface ResearchProject {
  id: string
  /** Short name, set large on the card. */
  name: string
  /** The question the project asks. */
  question: string
  board: string
  line: string
  status: string
  tags: string[]
}

export interface SoftwareProject {
  id: string
  title: string
  label: string
  badge?: string
  tagline: string
  stats?: { value: string; label: string }[]
  contribution: string[]
  team?: string
  tags: string[]
  images?: { label: string; src: string; alt: string; width: number; height: number }[]
  caption?: string
  links?: Link[]
}

export type ExperienceCategory = 'research' | 'industry' | 'teaching'

export interface Experience {
  id: string
  title: string
  organization: string
  period: string
  category: ExperienceCategory
  /** Path under /public. Falls back to a monogram if missing or broken. */
  logo?: string
  /** Short paragraphs. Wrap figures in **double asterisks**. */
  description: string[]
  /** Short name for the chart. */
  short: string
  /** First and last month as YYYY-MM. Leave `end` out for a current role. */
  start: string
  end?: string
}

export interface Education {
  id: string
  degree: string
  institution: string
  location: string
  period: string
  gpa: string
  logo: string
}

export interface Achievement {
  title: string
  detail: string
  /** Name used for the monogram fallback. */
  organization: string
  logo?: string
}

export const content = {
  name: 'Achintya Lakshmanan',
  email: 'aql6062@psu.edu',
  copyrightYear: '2026',
  location: 'University Park, PA',
  photo: '/me.webp',
  advisor: { name: 'Prof. Rui Zhang', href: 'https://ryanzhumich.github.io/' },
  hero: {
    availability: 'MS at Penn State · May 2027',
    role: 'ML researcher & software engineer',
    sub: "I study **reinforcement learning for large language models**, especially how agents learn when to stick to a plan and when to change it.",
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/Achintya-Lakshmanan' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/achintya975' },
  ] satisfies Link[],
  nav: [
    { label: 'Research', href: '#research' },
    { label: 'Projects', href: '#engineering' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ] satisfies Link[],
  // The experience chart runs from the first month to the last; roles with no `end` run to the right edge.
  timeline: { from: '2022-08', to: '2026-12' },
  research: {
    interests:
      "I work with Prof. Rui Zhang in the Penn State NLP Group. My research explores how language models learn from feedback and whether we can reduce hallucinations without retraining them.",
    preprints: [
      {
        id: 'publication',
        name: 'Code repair',
        board: 'Can a past fix help a model correct a new mistake?',
        question: 'Can a model fix its own security bugs?',
        title: 'Improving LLM-Assisted Secure Code Generation through Retrieval-Augmented-Generation and Multi-Tool Feedback',
        venue: 'arXiv',
        year: '2026',
        authors: ['Vidyut Sriram', 'Sawan Pandita', 'Achintya Lakshmanan', 'Aneesh Shamraj', 'Suman Saha'],
        summary:
          'We tested two language models on 3,242 C and C++ programs they generated. Each model revised its code using feedback from a compiler, CodeQL and KLEE.',
        contribution: 'I built the retrieval system that finds similar bugs in earlier programs and shows the model which fixes worked.',
        link: 'https://arxiv.org/abs/2601.00509',
        results: [
          {
            model: 'DeepSeek-Coder-1.3B',
            headline: '−96%',
            label: 'security vulnerabilities',
          },
          {
            model: 'CodeLlama-7B',
            headline: '58.55% → 22.19%',
            label: 'critical security defect rate',
          },
        ],
      },
      {
        id: 'rootsink',
        name: 'RootSink',
        board: 'The crash points to one line. The fix might be somewhere else.',
        question: 'Is the bug where the program crashes?',
        venue: 'arXiv',
        year: '2026',
        authors: ['Suryansh Singh Sijwali', 'Achintya Lakshmanan', 'Abhiram Dodda', 'Shaiful Chowdhury', 'Suman Saha'],
        summary:
          'We built RootSink to help researchers test whether debugging tools can trace a crash back to its cause. The dataset covers 3,341 crash reports from 354 open-source C and C++ projects. We reproduced 1,954 crashes and verified that the developers’ fixes stopped them.',
        link: 'https://arxiv.org/abs/2611.23336',
      },
    ] satisfies Publication[],
    // Unpublished work: say what each project asks, not what it found.
    current: [
      {
        id: 'aura',
        name: 'AURA',
        board: 'On a hot day, would you move a 3 p.m. errand to the morning?',
        question: 'Can reinforcement learning teach an agent to adapt its daily routine?',
        line: 'I’m experimenting with GRPO and its variants and exploring whether to use entropy as a reward signal. To see how well AURA captures changes in people’s routines on hot days, I compare its schedules with diaries from the American Time Use Survey.',
        status: 'Paper in preparation',
        tags: ['Reinforcement learning', 'Diffusion LMs', 'LoRA'],
      },
      {
        id: 'secure-dpo',
        name: 'DPO for code generation',
        board: 'Train on one protocol. Test on another.',
        question: 'Can a model trained on one network protocol write code for another?',
        line: 'I train code models on pairs of implementations using direct preference optimization (DPO). Automated tests tell me which parts of the new protocol the model implements correctly.',
        status: 'Paper submitted',
        tags: ['Preference optimization', 'QLoRA', 'Code generation'],
      },
      {
        id: 'steering',
        name: 'Activation steering',
        board: 'Same model, same steering. New topic.',
        question: 'Does steering reduce hallucinations across topics?',
        line: 'I adjust the internal activations of Qwen and Gemma as they answer questions. When a setting improves accuracy on one topic, I keep it fixed and test it on another.',
        status: 'Paper in preparation',
        tags: ['Reasoning models', 'Inference-time steering', 'vLLM'],
      },
    ] satisfies ResearchProject[],
    earlier: {
      kicker: 'NTIRE Dense Haze Removal · 2024',
      title: 'Restoring detail in hazy photos',
      summary:
        'I used histogram equalization to bring out details in low-contrast photos, then trained a lightweight ResNet-based U-Net to remove patches of dense haze.',
      results: [
        { headline: '16th', label: 'out of 128 entries worldwide' },
      ],
    },
  },
  software: [
    {
      id: 'chillysos',
      title: 'ChillySOS',
      label: 'HackPSU · Fall 2026',
      badge: 'Best Use of Vultr',
      tagline: 'A city planning tool that simulates how 20,000 Philadelphians move through a day of extreme weather.',
      stats: [
        { value: '2M+', label: 'hours of simulated activity' },
        { value: '9.2 s → 1.1 s', label: 'chatbot response time' },
      ],
      contribution: [
        'I built the simulation by matching census data with real daily routines from a time-use survey. Each dot on the map follows one of those routines through a recorded heat wave or winter storm.',
        'I built a Gemini assistant that translates planners’ questions into SQL queries over the simulation. Residents can use the iPhone app I built to find an open center or ask a volunteer for help.',
      ],
      team: 'My teammates designed the dashboard and trained the models that rank cooling and warming centers.',
      tags: ['Python', 'SwiftUI', 'TimescaleDB', 'Gemini'],
      images: [
        { label: 'Heat wave', src: '/projects/chillysos-heat.webp', alt: 'ChillySOS dashboard replaying a severe Philadelphia heatwave, with simulated residents on a map and a headline of 10.2 hours of predicted danger for unhoused residents', width: 800, height: 624 },
        { label: 'Winter storm', src: '/projects/chillysos-cold.webp', alt: 'ChillySOS dashboard in winter-storm mode, with simulated residents on a blue-themed map and a headline of 13.8 hours of predicted danger for unhoused residents', width: 800, height: 624 },
      ],
      caption: 'If the city opens three emergency centers, who can reach one? Planners can replay the day hour by hour to find out.',
      links: [
        { label: 'View source', href: 'https://github.com/Achintya-Lakshmanan/chillysos' },
        { label: 'Visit ChillySOS', href: 'https://chillysos.us' },
      ],
    },
    {
      id: 'notchnest',
      title: 'NotchNest',
      label: 'Personal project · macOS · 2026',
      tagline: 'Hover over the MacBook notch to skip a song, join a meeting or send a file with AirDrop.',
      contribution: [
        'I built the panel in AppKit and SwiftUI. It opens without taking keyboard focus, so you can change the music and keep typing in the same document.',
        'Even when the panel is closed, a running timer traces the edge of the notch.',
      ],
      tags: ['Swift 6', 'AppKit', 'SwiftUI', 'EventKit'],
      images: [
        { label: 'Music', src: '/projects/notchnest-music.webp', alt: 'NotchNest music panel with artwork, playback controls, and audio output', width: 960, height: 510 },
        { label: 'Calendar', src: '/projects/notchnest-calendar.webp', alt: 'NotchNest calendar panel with a month grid, events, and a reminder', width: 960, height: 510 },
      ],
      caption: 'NotchNest on macOS, shown with sample data.',
      links: [{ label: 'View source', href: 'https://github.com/Achintya-Lakshmanan/NotchNest' }],
    },
    {
      id: 'krypton',
      title: 'Krypton',
      label: 'Encryptcon · IIT Madras × Temenos · 2024',
      badge: '1st place · 400+ teams',
      tagline: 'Bank analysts can review a fraud alert alongside the transaction’s time and location.',
      contribution: [
        'I trained the random forest models and connected their predictions to the dashboard. My teammates built the API and database.',
      ],
      tags: ['Python', 'React', 'FastAPI', 'MongoDB'],
      images: [
        { label: 'Dashboard', src: '/projects/krypton-home.webp', alt: 'Krypton dashboard with transaction trends and account activity', width: 1280, height: 803 },
        { label: 'Prediction', src: '/projects/krypton-prediction.webp', alt: 'Transaction details and the model’s fraud prediction', width: 1280, height: 803 },
        { label: 'Map', src: '/projects/krypton-iptrack.webp', alt: 'Krypton showing the location associated with an IP address', width: 1280, height: 803 },
      ],
      caption: 'The screenshots show the prototype under the name LAVA.',
      links: [{ label: 'View source', href: 'https://github.com/Achintya-Lakshmanan/Technica_LAVA' }],
    },
  ] satisfies SoftwareProject[],
  experience: [
    {
      id: 'psu-nlp',
      short: 'PSU NLP Group',
      start: '2026-04',
      title: 'Graduate Researcher',
      organization: 'Penn State NLP Group · advised by Prof. Rui Zhang',
      period: 'Apr 2026 – Present',
      category: 'research',
      logo: '/logos/psu.webp',
      description: [
        'For AURA, I use LoRA to fine-tune an **8B diffusion language model**. Given a person’s profile and the weather, the model plans their day in five-minute intervals.',
        'I also train code models with direct preference optimization (DPO) and measure how well they generalize across **five network protocols**.',
      ],
    },
    {
      id: 'psu-ta',
      short: 'Penn State TA',
      start: '2026-08',
      title: 'Teaching Assistant',
      organization: 'Pennsylvania State University',
      period: 'Aug 2026 – Present',
      category: 'teaching',
      logo: '/logos/psu.webp',
      description: [
        'I write assignments and exam questions for **180 students** in CMPSC 461, Programming Language Concepts. In office hours, we work through problems in lexical analysis and finite automata.',
      ],
    },
    {
      id: 'psu-la',
      short: 'Penn State LA',
      start: '2025-09',
      end: '2026-08',
      title: 'Learning Assistant',
      organization: 'Pennsylvania State University',
      period: 'Sep 2025 – Aug 2026',
      category: 'teaching',
      logo: '/logos/psu.webp',
      description: [
        'I helped students debug and test their projects over two semesters of Programming Language Concepts and a summer of Systems Programming in C.',
      ],
    },
    {
      id: 'lumel',
      short: 'Lumel',
      start: '2025-03',
      end: '2025-06',
      title: 'Product Developer Intern',
      organization: 'Lumel Technologies',
      period: 'Mar – Jun 2025',
      category: 'industry',
      logo: '/logos/lumel.svg',
      description: [
        'I built an LLM assistant that writes formulas for Inforiver, Lumel’s Power BI reporting tool. It reduced manual work on formulas by **70%**.',
        'I built a collaborative JSON editor for **30+ concurrent users**. Changes to the Microsoft Project parser made imports **40% faster**, and a theme generator cut report customization time in half.',
      ],
    },
    {
      id: 'snu-vip',
      short: 'Shiv Nadar Vision Lab',
      start: '2024-08',
      end: '2025-03',
      title: 'Research Intern',
      organization: 'Vision and Image Processing Lab, Shiv Nadar University Chennai',
      period: 'Aug 2024 – Mar 2025',
      category: 'research',
      logo: '/logos/snu.svg',
      description: [
        'I combined NeRF and Mamba to reconstruct 3D bone shapes from a single X-ray. On clinical images, the model outperformed 3DGS and GAMBA with a PSNR of 28.54 and an LPIPS of 0.309.',
        'For the Fetal Ultrasound Grand Challenge, my segmentation models reached **96% IoU** on noisy, low-contrast scans.',
      ],
    },
    {
      id: 'phosphene',
      short: 'Phosphene AI',
      start: '2024-05',
      end: '2024-07',
      title: 'Deep Learning Intern',
      organization: 'Phosphene AI',
      period: 'May – Jul 2024',
      category: 'industry',
      logo: '/logos/phosphene.png',
      description: [
        'I led a five-person team that built a deepfake detector in PyTorch. It reached **91% accuracy** and took about five seconds per video.',
        'Training on blurred, compressed and color-shifted footage improved the F1 score by **22%** relative to our baseline.',
      ],
    },
    {
      id: 'culvii',
      short: 'Culvii',
      start: '2024-02',
      end: '2024-05',
      title: 'Software Engineering Intern',
      organization: 'Culvii',
      period: 'Feb – May 2024',
      category: 'industry',
      logo: '/logos/culvii.svg',
      description: [
        'I built a Next.js and Node.js portal for onboarding students and tracking classes. On the learning platform, I added GPT assistants and tuned their response times.',
      ],
    },
    {
      id: 'optisol',
      short: 'Optisol',
      start: '2023-05',
      end: '2024-01',
      title: 'Machine Learning Intern',
      organization: 'Optisol Business Solutions',
      period: 'May 2023 – Jan 2024',
      category: 'industry',
      logo: '/logos/optisol.png',
      description: [
        'I deployed a YOLOv8 soot detector on a Jetson Nano. It ran at **25 frames per second** with **98% accuracy**.',
        'A GPT-4 support app I built cut the time it took to resolve employee issues by **20%**.',
      ],
    },
    {
      id: 'snu-speech',
      short: 'Shiv Nadar Speech Lab',
      start: '2022-09',
      end: '2022-11',
      title: 'Speech Lab Research Intern',
      organization: 'Speech Lab, Shiv Nadar University Chennai',
      period: 'Sep – Nov 2022',
      category: 'research',
      logo: '/logos/snu.svg',
      description: [
        'I built Tamil text-to-speech models and deployed a Tacotron voice cloning system. Our Tamil narration for IIT online courses scored about **3.5 out of 5** for naturalness.',
      ],
    },
  ] satisfies Experience[],
  about: [
    'The red string on my whiteboard starts in Chennai, where I studied AI and data science at Shiv Nadar University. I worked on Tamil speech synthesis and on reconstructing bones in 3D from a single X-ray.',
    'After four industry internships, I moved to State College. I now split my time between the NLP lab and teaching programming languages at Penn State.',
    'The other keyboard in my room is for music. I earned a Grade 6 distinction in electronic keyboard from Trinity College London.',
  ],
  education: [
    {
      id: 'ms-psu',
      degree: 'MS in Computer Science and Engineering',
      institution: 'Pennsylvania State University',
      location: 'University Park, PA',
      period: 'Expected May 2027',
      gpa: '3.8 / 4.0',
      logo: '/logos/psu.webp',
    },
    {
      id: 'btech-snu',
      degree: 'BTech in Artificial Intelligence and Data Science',
      institution: 'Shiv Nadar University Chennai',
      location: 'Chennai, India',
      period: 'June 2025',
      gpa: '9.15 / 10',
      logo: '/logos/snu.svg',
    },
  ] satisfies Education[],
  // Where I've been, pinned on the whiteboard: home and where I am now are named; the rest are countries. [lon, lat]
  travel: {
    home: { name: 'Chennai', at: [80.27, 13.08] },
    now: { name: 'State College', at: [-77.86, 40.79] },
    places: [
      { name: 'Thailand', at: [100.9, 15.2], label: 'above-left' },
      { name: 'Vietnam', at: [106.3, 16.5], label: 'right' },
      { name: 'Malaysia', at: [101.9, 4.4], label: 'left' },
      { name: 'Singapore', at: [103.8, 1.35], label: 'below' },
      { name: 'Japan', at: [138.5, 36.5], label: 'above' },
      { name: 'France', at: [2.4, 46.8], label: 'left' },
      { name: 'Switzerland', at: [8.2, 46.8], label: 'below' },
      { name: 'Germany', at: [10.4, 51.2], label: 'above' },
    ],
  },
  achievements: [
    { title: 'Winner, Best Use of Vultr', detail: 'HackPSU Fall 2026 · ChillySOS', organization: 'HackPSU' },
    { title: '1st place at Encryptcon, out of 400+ teams', detail: 'IIT Madras × Temenos · Krypton', organization: 'IIT Madras', logo: '/logos/iitm.ico' },
    { title: 'NPTEL Gold + Elite (top 2%) and Silver + Elite (top 5%)', detail: 'Soft Computing, IIT Kharagpur · Applied Accelerated AI, IIT Palakkad', organization: 'IIT Kharagpur', logo: '/logos/iitkgp.png' },
  ] satisfies Achievement[],
  skills: [
    { category: 'Languages', skills: ['Python', 'C/C++', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'Go', 'Swift'] },
    { category: 'ML and research', skills: ['PyTorch', 'Hugging Face (Transformers, PEFT)', 'vLLM', 'LoRA / QLoRA', 'DPO', 'Reinforcement learning', 'Diffusion LMs', 'scikit-learn', 'OpenCV'] },
    { category: 'Software and cloud', skills: ['React', 'Next.js', 'Node.js', 'FastAPI', 'WebSockets', 'SwiftUI / AppKit', 'three.js', 'Docker', 'Linux GPU clusters', 'AWS'] },
    { category: 'Databases', skills: ['PostgreSQL / TimescaleDB', 'MongoDB'] },
  ],
  contactCopy:
    "I’m looking for a full-time ML or software engineering role after graduation in May 2027. If your team trains or evaluates language models, I’d love to hear what you’re working on.",
}
