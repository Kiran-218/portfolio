// Clickable objects in the illustrated room on the homepage.
//
// `box` is [left, top, right, bottom] in pixels of the original 2576 × 1438
// illustration (public/room-*.webp). The component turns these into
// percentages, so the hotspots stay on their objects at any screen size.
//
// `line` is what "Kiran" says in the speech bubble (typed out) after the room
// zooms in on the object, just before the panel opens. First person, one or
// two sentences.
//
// Two kinds of hotspot:
//   - `project`: the panel shows the full write-up from
//     src/content/projects/<project>.md.
//   - `custom`:  the panel shows the text written here. Edit freely.

export const ROOM_SIZE = { width: 2576, height: 1438 };

type Box = [number, number, number, number];

interface Base {
  id: string;
  label: string; // the little name tag shown on the object
  line: string; // speech-bubble line
  box: Box;
  labelBottom?: boolean; // put the name tag at the bottom of the box instead of the top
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
  // ---------- Research & projects ----------
  {
    id: 'dissertation', kind: 'project', project: 'dissertation',
    label: 'WARSHARE research', box: [1370, 410, 1690, 700],
    line: 'My MSc dissertation, done within the WARSHARE project: I tested whether image–caption mismatch can flag propaganda across 92 Russian-language Telegram channels.',
  },
  {
    id: 'triton', kind: 'project', project: 'glm-asr-kernels',
    label: 'GPU kernels', box: [1555, 925, 1690, 1205],
    line: 'This is where I wrote custom Triton GPU kernels for speech-recognition inference — and cut end-to-end latency by 70.4%.',
  },
  {
    id: 'eeg', kind: 'project', project: 'eeg-emotion',
    label: 'EEG emotions', box: [1175, 470, 1315, 725],
    line: 'My first published paper — classifying emotional states from EEG signals, at IEEE ICBSII 2024.',
  },
  {
    id: 'retina', kind: 'project', project: 'diabetic-retinopathy',
    label: 'Retinopathy', box: [1400, 165, 1555, 395],
    line: 'Pinned up here: how well diabetic retinopathy classifiers hold up when you move them to a different dataset.',
  },
  {
    id: 'nmt', kind: 'project', project: 'nmt-anlp',
    label: 'German → English', box: [445, 960, 522, 1210], labelBottom: true,
    line: 'My German–English translation Transformer, trained from scratch and taken apart with a proper error analysis.',
  },
  {
    id: 'spotify', kind: 'project', project: 'spotify-recommender',
    label: 'Artist recommender', box: [1605, 780, 1845, 885], labelBottom: true,
    line: 'Which artists should collaborate next? We framed it as link prediction on Spotify data — I built the K-NN side.',
  },

  {
    id: 'camera', kind: 'project', project: 'source-camera-id',
    label: 'Camera forensics', box: [815, 855, 920, 945], labelBottom: true,
    line: 'My undergrad thesis: working out which camera took a photo from the noise its sensor leaves behind. Our best model, VGG-19, reached 97.23% accuracy.',
  },

  // ---------- Work ----------
  {
    id: 'outamation', kind: 'custom', label: 'Document extraction', box: [365, 740, 770, 930],
    line: 'This tray is my document-extraction work: at Outamation I built a pipeline that pulls the text out of mortgage PDFs and answers questions about them, using an open-source LLM running locally.',
    category: 'Externship · Outamation via Extern · Remote, US · May–Jul 2025',
    title: 'Document extraction & RAG for mortgage paperwork',
    body: [
      'Mortgage decisions run on paperwork — bank statements, appraisal reports, contracts and pay slips, each in its own format and often many pages long. Finding one figure or clause by hand is slow and easy to get wrong.',
      'As an AI-Powered Workflow Automation Extern at Outamation, I worked through the full document-processing chain, from annotating and OCR-ing documents to a working question-answering pipeline that answers in plain English from the source files.',
      'Annotation: labelled pay slips and invoices in Label Studio, and preprocessed scanned documents to improve OCR accuracy.',
      'Extraction: pulled text and bounding boxes out of mortgage PDFs with PyMuPDF, ready for search and AI models.',
      'Retrieval: hybrid search over 250-word overlapping chunks — bge-small-en-v1.5 embeddings in a FAISS index, fused with BM25 keyword scores — so it matches on meaning and on exact names, dates and figures.',
      'Generation: Phi-2 (2.7B), quantised to 4-bit and run locally on CPU with llama.cpp — no paid API — answering from the retrieved passages and showing which documents each answer came from.',
      'Speed: a query cache returns repeated questions instantly instead of re-running retrieval and generation.',
      'Evaluation: compared open-source LLMs as part of the programme\u2019s model-evaluation project.',
    ],
  },
  {
    id: 'wayfair', kind: 'custom', label: 'Wayfair AI agents', box: [1765, 215, 2105, 540],
    line: 'My n8n whiteboard — at my Wayfair externship I built market-intelligence AI agents and was named a Top Performer.',
    category: 'Externship · Wayfair via Extern · Remote, US · Sep–Nov 2026',
    title: 'Market-intelligence AI agents in n8n',
    body: [
      'Completed five projects building market-intelligence AI agents in n8n, including a consumer trend discovery agent that scans sources such as Amazon and design blogs to spot rising area-rug trends and explain why they are rising.',
      'The capstone was a Market Intelligence Dashboard: an automation that unifies the trend and competitor reports into an HTML dashboard for Wayfair’s Rugs team, presented at the end of the programme.',
      'Named a Top Performer — top 10% of externs in the cohort, for effort, initiative and presentation.',
    ],
  },
  {
    id: 'captioning', kind: 'custom', label: 'Captioning', box: [1690, 545, 1875, 770],
    line: 'On my second screen: captions. I quality-check machine-generated captions for the University, and sit on its Captioning Standards Committee.',
    category: 'Work · University of Edinburgh · Nov 2025 – present',
    title: 'Media Captioning Editor, DLAM',
    body: [
      'I edit and quality-assure machine-generated captions for University media, meeting accessibility compliance standards and production deadlines.',
      'I’m also on the Captioning Standards Committee, where we co-write and maintain the University’s captioning style guide.',
    ],
  },

  // ---------- Me ----------
  {
    id: 'about', kind: 'custom', label: 'About me', box: [2105, 375, 2415, 870],
    line: 'That’s my judo gi — and yes, the red belt is mine. Here’s a bit more about me.',
    category: 'About',
    title: 'Hi, I’m Kiran',
    body: [
      'I did my MSc in Artificial Intelligence at the University of Edinburgh, and graduated in November 2026, after a BE in Electronics and Communication Engineering at Anna University.',
      'Outside work you’ll find me on the judo mat (that’s my red belt on the hook) or in the kitchen, baking. I find the slow, step-by-step process the best way to switch off. I’m always hunting for a new album to play on repeat, and I can lose whole afternoons in Blackwell’s without noticing. If I’m reading, it’s probably a thriller.',
    ],
    link: { href: '/about', text: 'More about me ▸' },
  },
];
