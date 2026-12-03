// Clickable objects in the illustrated room on the homepage.
//
// `box` is [left, top, right, bottom] in pixels of the original 2576 × 1438
// illustration (public/room-*.webp). The component turns these into
// percentages, so the hotspots stay on their objects at any screen size.
//
// Two kinds of hotspot:
//   - `project`: opens a panel built from the Markdown file in
//     src/content/projects/<project>.md (title, summary, tags, repo link).
//   - `custom`:  opens a panel with the text written here. Edit freely.

export const ROOM_SIZE = { width: 2576, height: 1438 };

type Box = [number, number, number, number];

interface Base {
  id: string;
  label: string; // the little name tag shown on the object
  box: Box;
}

export interface ProjectHotspot extends Base {
  kind: 'project';
  project: string; // file name in src/content/projects, without .md
}

export interface CustomHotspot extends Base {
  kind: 'custom';
  category: string;
  title: string;
  body: string[]; // one string per paragraph
  link?: { href: string; text: string };
}

export type Hotspot = ProjectHotspot | CustomHotspot;

export const hotspots: Hotspot[] = [
  // ---------- Work ----------
  { id: 'dissertation', kind: 'project', project: 'dissertation',
    label: 'Propaganda detection', box: [1355, 415, 1675, 700] },
  { id: 'triton', kind: 'project', project: 'glm-asr-kernels',
    label: 'GPU kernels', box: [1535, 925, 1670, 1205] },
  { id: 'eeg', kind: 'project', project: 'eeg-emotion',
    label: 'EEG emotions', box: [1165, 470, 1320, 740] },
  { id: 'retina', kind: 'project', project: 'diabetic-retinopathy',
    label: 'Retinopathy', box: [1390, 175, 1540, 400] },
  { id: 'nmt', kind: 'project', project: 'nmt-anlp',
    label: 'German → English', box: [385, 800, 620, 925] },
  { id: 'spotify', kind: 'project', project: 'spotify-recommender',
    label: 'Artist recommender', box: [1580, 775, 1790, 900] },
  {
    id: 'wayfair', kind: 'custom', label: 'Wayfair AI agents', box: [1745, 225, 2080, 575],
    category: 'Externship · Wayfair via Extern · Remote, US',
    title: 'Market-intelligence AI agents in n8n',
    body: [
      'Completed five projects building market-intelligence AI agents in n8n, including a consumer trend discovery agent that scans sources such as Amazon and design blogs to spot rising area-rug trends and explain why they are rising.',
      'The capstone was a Market Intelligence Dashboard: an automation that unifies the trend and competitor reports into an HTML dashboard for Wayfair’s Rugs team, presented at the end of the programme.',
      'Named a Top Performer — top 10% of externs in the cohort, for effort, initiative and presentation.',
    ],
  },
  {
    id: 'captioning', kind: 'custom', label: 'Captioning', box: [1675, 565, 1850, 770],
    category: 'Work · University of Edinburgh · Nov 2025 – present',
    title: 'Media Captioning Editor, DLAM',
    body: [
      'I edit and quality-assure machine-generated captions for University media, meeting accessibility compliance standards and production deadlines.',
      'I’m also on the Captioning Standards Committee, where we co-write and maintain the University’s captioning style guide.',
    ],
  },

  // ---------- Me ----------
  {
    id: 'about', kind: 'custom', label: 'About me', box: [2090, 380, 2390, 860],
    category: 'About',
    title: 'Hi, I’m Kiran',
    body: [
      'I did my MSc in Artificial Intelligence at the University of Edinburgh, after a BE in Electronics and Communication Engineering at Anna University.',
      'Outside work you’ll find me on the judo mat — that’s my red belt on the hook.',
    ],
    link: { href: '/about', text: 'More about me →' },
  },
  {
    id: 'baking', kind: 'custom', label: 'Off the clock', box: [1790, 860, 2195, 1060],
    category: 'Off the clock',
    title: 'Lemon loaf',
    body: ['I love baking.'],
  },
  {
    id: 'camera', kind: 'custom', label: 'Photography', box: [665, 755, 770, 840],
    category: 'Off the clock',
    title: 'Photography',
    body: ['I’m learning exposure, ISO and shutter speed on a compact camera.'],
  },
  {
    id: 'racket', kind: 'custom', label: 'Badminton', box: [2210, 865, 2380, 1255],
    category: 'Off the clock',
    title: 'Badminton',
    body: ['I play badminton.'],
  },
];
