// All site copy lives here. In any string rendered through <RichText>, wrap a figure in
// **double asterisks** to highlight it; the advisor's name is linked automatically.

export interface Link {
  label: string
  href: string
}

export interface Publication {
  title: string
  venue: string
  year: string
  authors: string[]
  summary: string
  /** What I did on it. */
  contribution: string
  link: string
  results: {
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
  /** What I personally built, one item per line. */
  built: string[]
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
  /** What I did there, one item per line. Wrap figures in **double asterisks**. */
  points: string[]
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
    availability: 'Available after May 2027',
    role: 'Software engineer & ML researcher',
    sub: "I’m a master’s student at Penn State working on **reinforcement learning for large language models**. I study how feedback on one task shapes the way an LLM approaches a new one.",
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
      "I work with Prof. Rui Zhang in the Penn State NLP Group. I use reinforcement learning to train language models to simulate human behavior. I also study how to make their answers more factual and their code more reliable.",
    publication: {
      title: 'Improving LLM-Assisted Secure Code Generation through Retrieval-Augmented-Generation and Multi-Tool Feedback',
      venue: 'arXiv',
      year: '2026',
      authors: ['Vidyut Sriram', 'Sawan Pandita', 'Achintya Lakshmanan', 'Aneesh Shamraj', 'Suman Saha'],
      summary:
        'We tested whether language models could repair their own C and C++ code across 3,242 programs using feedback from three analysis tools.',
      contribution: 'I built the retrieval pipeline that finds similar bugs and shows the model which fixes worked.',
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
    } satisfies Publication,
    // Unpublished work: say what each project asks, not what it found.
    current: [
      {
        id: 'aura',
        name: 'AURA',
        board: 'One day, 288 time slots. How does heat change the schedule?',
        question: 'Can a model capture how people change their routines in extreme heat?',
        line: 'I fine-tune a diffusion language model on American Time Use Survey diaries. Given a profile and the weather, it generates a day in five-minute intervals. I compare those schedules with real diaries.',
        status: 'Paper in preparation',
        tags: ['Diffusion models', 'LoRA', 'Reinforcement learning'],
      },
      {
        id: 'steering',
        name: 'Activation steering',
        board: 'Tune on one topic. Switch topics. Does the model still make fewer mistakes?',
        question: 'Can a fix for hallucinations work on a new set of questions?',
        line: 'I adjust the internal activations of reasoning models as they generate answers. I then test whether a setting that helps on one topic also improves factual accuracy on another.',
        status: 'Paper in preparation',
        tags: ['Qwen', 'Gemma', 'vLLM'],
      },
      {
        id: 'secure-dpo',
        name: 'DPO for code',
        board: 'Five protocols. Two solutions at a time. Which one passes the tests?',
        question: 'Can a model learn one network protocol and write code for another?',
        line: 'I train code models on pairs of implementations using direct preference optimization (DPO). I run the generated code through automated tests across five protocols to see which skills transfer.',
        status: 'In progress',
        tags: ['Code generation', 'QLoRA', 'Preference learning'],
      },
    ] satisfies ResearchProject[],
    earlier: {
      kicker: 'NTIRE Dense Haze Removal · 2024',
      title: 'Seeing through uneven haze',
      summary:
        'I paired a lightweight ResNet-based U-Net with histogram equalization to restore detail in hazy photos. Equalizing the images before training raised the peak signal-to-noise ratio by 20%.',
      results: [
        { headline: 'Ranked 16th', label: 'of 128 submissions worldwide' },
      ],
    },
  },
  software: [
    {
      id: 'chillysos',
      title: 'ChillySOS',
      label: 'HackPSU · Fall 2026',
      badge: 'Best Use of Vultr',
      tagline: 'If Philadelphia could open just three cooling centers, which would reach the most people at risk?',
      stats: [
        { value: '20,000', label: 'simulated residents' },
        { value: '9.2 s → 1.1 s', label: 'chatbot response time' },
      ],
      built: [
        'Combined Census data, NOAA weather records and time-use diaries to simulate who needs shelter each hour.',
        'Built an iPhone app to find open sites, check in by voice or request help from a volunteer.',
        'Built a chatbot that answers planners’ questions by querying over two million simulated person-hours in TimescaleDB.',
      ],
      team: 'My teammates designed the dashboard and branding and trained the models that rank shelter sites.',
      tags: ['Python', 'Swift / SwiftUI', 'TimescaleDB', 'MapLibre', 'scikit-learn', 'Gemini', 'Auth0'],
      images: [
        { label: 'Heat wave', src: '/projects/chillysos-heat.webp', alt: 'ChillySOS dashboard replaying a severe Philadelphia heatwave, with simulated residents on a map and a headline of 10.2 hours of predicted danger for unhoused residents', width: 800, height: 624 },
        { label: 'Winter storm', src: '/projects/chillysos-cold.webp', alt: 'ChillySOS dashboard in winter-storm mode, with simulated residents on a blue-themed map and a headline of 13.8 hours of predicted danger for unhoused residents', width: 800, height: 624 },
      ],
      caption: 'The dashboard replays a heat wave or winter storm and ranks sites by how many people at risk they can reach.',
      links: [
        { label: 'View source', href: 'https://github.com/Achintya-Lakshmanan/chillysos' },
        { label: 'Visit ChillySOS', href: 'https://chillysos.us' },
      ],
    },
    {
      id: 'notchnest',
      title: 'NotchNest',
      label: 'Personal project · macOS · 2026',
      tagline: 'Hover over the MacBook notch to change the music, join a meeting or send a file without leaving your app.',
      built: [
        'Built a floating AppKit panel that keeps keyboard focus in the app you’re using.',
        'Connected Apple Music, Spotify, EventKit and AirDrop. A countdown timer traces the edge of the notch.',
      ],
      tags: ['Swift 6', 'AppKit', 'SwiftUI', 'macOS'],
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
      tagline: 'Bank analysts can check when and where a transaction happened alongside the model’s fraud prediction.',
      built: [
        'Trained random forest models to flag suspicious transactions in **under five seconds**.',
        'Connected the models to the dashboard so analysts could investigate each flag.',
      ],
      team: 'My teammates built the API and data storage.',
      tags: ['Python', 'React', 'FastAPI', 'MongoDB', 'Random forest'],
      images: [
        { label: 'Dashboard', src: '/projects/krypton-home.webp', alt: 'Krypton dashboard with transaction trends and account activity', width: 1280, height: 803 },
        { label: 'Prediction', src: '/projects/krypton-prediction.webp', alt: 'Transaction details and the model’s fraud prediction', width: 1280, height: 803 },
        { label: 'Map', src: '/projects/krypton-iptrack.webp', alt: 'Krypton showing the location associated with an IP address', width: 1280, height: 803 },
      ],
      caption: 'The dashboard appears as LAVA in these screenshots.',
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
      points: [
        'I use reinforcement learning and LoRA to fine-tune an **8B diffusion language model** that simulates how people spend their day.',
        'I build tools to test whether steering a reasoning model reduces factual errors when the topic changes.',
        'I run automated tests across **five network protocols** to see whether a model trained on one can write working code for another.',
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
      points: [
        'I write assignments and exam questions for **180 students** in CMPSC 461, Programming Language Concepts.',
        'I grade coursework and help students work through topics like lexical analysis and finite automata during office hours.',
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
      points: [
        'Supported CMPSC 461 in Fall 2025 and Spring 2026, then CMPSC 311, Systems Programming in C, in Summer 2026.',
        'Helped students implement projects, design evaluations and interpret the results.',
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
      points: [
        'Built a collaborative JSON editor for **30+ concurrent users** with React, Node.js and WebSockets.',
        "Automated formula writing for Inforiver, Lumel’s Power BI reporting tool, cutting manual effort by **70%**.",
        'Made Microsoft Project imports into Power BI **40% faster** by optimizing the parser.',
        'Built an automated Power BI theme generator, cutting report customization time by **50%**.',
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
      points: [
        'Built a NeRF-based pipeline, enhanced with Mamba modules, that reconstructs 3D bone structure from a single X-ray.',
        'Reached **PSNR 28.54** and **LPIPS 0.309** on clinical X-ray datasets, ahead of the 3DGS and GAMBA baselines.',
        'Reached **96% IoU** on noisy, low-contrast scans in the Fetal Ultrasound Grand Challenge using semi-supervised segmentation.',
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
      points: [
        'Led a team of five building a PyTorch deepfake detector. It reached **91% accuracy** and took about **5 seconds** per video.',
        'Raised F1 by **22%** relative to baseline by training on blurred, compressed and color-shifted video.',
        'Applied the MINTIME detector to videos with several faces, and generated test deepfakes with DeepFaceLab.',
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
      points: [
        'Built a student-management portal in Next.js and Node.js, with class tracking and onboarding.',
        'Integrated GPT-based assistants into a gamified learning platform, and tuned their conversation flow and response time.',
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
      points: [
        'Deployed a YOLOv8 soot detector on a Jetson Nano with **98% accuracy at 25 FPS**.',
        'Built a GPT-4 issue-resolution app with React and FastAPI, improving employee issue turnaround by **20%**.',
        'Built a UI design generator with React, FastAPI and Stable Diffusion, fine-tuning the diffusion models in PyTorch.',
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
      points: [
        'Built Tamil text-to-speech systems and deployed a Tacotron voice-cloning model.',
        'Researched voice transcreation for Tamil versions of IIT online courses, reaching a naturalness score of about **3.5 / 5**.',
      ],
    },
  ] satisfies Experience[],
  about: [
    'I’m from Chennai and studied AI at Shiv Nadar University. In the speech lab, I worked on Tamil narration for online courses.',
    'Four industry internships later, I’m at Penn State, where I split my time between NLP research and teaching programming languages.',
    'The other keyboard in my room is for music. I earned a Grade 6 distinction in electronic keyboard from Trinity College London.',
  ],
  education: [
    {
      id: 'ms-psu',
      degree: 'MS Computer Science and Engineering',
      institution: 'Pennsylvania State University',
      location: 'University Park, PA',
      period: 'Expected May 2027',
      gpa: '3.8 / 4.0',
      logo: '/logos/psu.webp',
    },
    {
      id: 'btech-snu',
      degree: 'BTech Artificial Intelligence and Data Science',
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
    { title: '1st place of 400+ teams, Encryptcon', detail: 'IIT Madras × Temenos · Krypton', organization: 'IIT Madras', logo: '/logos/iitm.ico' },
    { title: 'NPTEL Gold + Elite (top 2%) and Silver + Elite (top 5%)', detail: 'Soft Computing, IIT Kharagpur · Applied Accelerated AI, IIT Palakkad', organization: 'IIT Kharagpur', logo: '/logos/iitkgp.png' },
  ] satisfies Achievement[],
  skills: [
    { category: 'Languages', skills: ['Python', 'C/C++', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'Go', 'Swift'] },
    { category: 'ML and research', skills: ['PyTorch', 'Hugging Face (Transformers, PEFT)', 'vLLM', 'LoRA / QLoRA', 'DPO', 'Reinforcement learning', 'Diffusion LMs', 'scikit-learn', 'OpenCV'] },
    { category: 'Software and cloud', skills: ['React', 'Next.js', 'Node.js', 'FastAPI', 'WebSockets', 'SwiftUI / AppKit', 'three.js', 'Docker', 'Linux GPU clusters', 'AWS'] },
    { category: 'Databases', skills: ['PostgreSQL / TimescaleDB', 'MongoDB'] },
  ],
  contactCopy:
    "I finish my MS at Penn State in May 2027 and I’m looking for a full-time software or ML engineering role. If you’re hiring or want to talk research, email me.",
}
