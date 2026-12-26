/**
 * Central site metadata, contact links, and editorial content for COLORceil.
 * Update githubUrl or url here to propagate changes across
 * the footer, About page, Privacy Policy, Terms of Use, and SEO metadata.
 */
export const SITE_INFO = {
  name: 'COLORceil',
  tagline: 'Color palettes and inspiration for your next design.',
  description:
    'Discover inspiring color palettes for branding, websites, and creative projects. Explore color combinations by mood and create your own palette with COLORceil.',
  url: 'https://colorceil-react.vercel.app',
  // Update if you move the repository or want to point to another profile.
  githubUrl: 'https://github.com/sryongkh/colorceil-react',
  copyrightHolder: 'COLORceil',
  copyrightYear: '2026',
  lastUpdated: 'December 2026',
} as const;

export interface SiteFeature {
  eyebrow: string;
  title: string;
  description: string;
  accent: 'yellow' | 'blue' | 'pink' | 'lavender';
}

export const SITE_FEATURES: SiteFeature[] = [
  {
    eyebrow: 'Curated library',
    title: 'Search by mood, name, or HEX',
    description:
      'Jump straight to pastel, sunset, minimal, retro, or nature combinations—or search an exact HEX shade to find harmonious partners.',
    accent: 'yellow',
  },
  {
    eyebrow: '5-color studio',
    title: 'Live HEX & RGB editing',
    description:
      'Fine-tune any of the five swatches with synchronized HEX inputs, RGB sliders, and one-click shuffling until the balance feels right.',
    accent: 'pink',
  },
  {
    eyebrow: 'Draft safety',
    title: 'Never lose work mid-idea',
    description:
      'Your palette colors, name, and tags stay saved on your device across refreshes and sign-in steps so creative momentum never breaks.',
    accent: 'lavender',
  },
  {
    eyebrow: 'Personal library',
    title: 'Save & revisit anywhere',
    description:
      'Create a free account to keep your favorite palettes together in My palettes, copy codes in a click, and share inspiration with the community.',
    accent: 'blue',
  },
];

export const MOOD_TAGS: string[] = [
  'pastel',
  'sunset',
  'nature',
  'ocean',
  'bright',
  'purple',
  'warm',
  'minimal',
  'retro',
  'neon',
  'earth',
  'dark',
];

export interface ColorPrinciple {
  step: string;
  title: string;
  summary: string;
  tip: string;
  swatches: string[];
}

export const COLOR_PRINCIPLES: ColorPrinciple[] = [
  {
    step: '01 / Balance',
    title: 'Use the 60–30–10 rule',
    summary:
      'Assign roughly 60% of a layout to a calm dominant background, 30% to a secondary surface or brand tone, and 10% to a vivid accent for buttons and highlights.',
    tip: 'Pick the lightest or darkest swatch in a five-color palette as your base, then reserve the highest-saturation shade for calls to action.',
    swatches: ['#FFFEF9', '#F2ECFF', '#151515', '#3157EF', '#FFB443'],
  },
  {
    step: '02 / Contrast',
    title: 'Check text legibility early',
    summary:
      'Beautiful color pairs still fail if copy is hard to read. Aim for strong light-dark separation between text and background—at least 4.5:1 for normal body copy.',
    tip: 'COLORceil automatically previews light or dark label ink on each swatch in the palette dialog and creator so you can spot contrast shifts immediately.',
    swatches: ['#0A2463', '#1E3A8A', '#3157EF', '#93C5FD', '#EFF6FF'],
  },
  {
    step: '03 / Temperature',
    title: 'Match temperature to mood',
    summary:
      'Warm palettes (amber, coral, terracotta, peach) feel energetic and welcoming; cool palettes (cobalt, sage, slate, lavender) feel calm, structured, and crisp.',
    tip: 'Pair four temperatures from the same family with one contrasting accent to keep a design lively without feeling chaotic.',
    swatches: ['#541388', '#D90368', '#F45B69', '#F7B32B', '#FFD6A5'],
  },
  {
    step: '04 / Consistency',
    title: 'Map swatches to design tokens',
    summary:
      'Turn your five HEX codes into named CSS variables—surface, surface-alt, ink, primary, and accent—so every screen stays cohesive as a project grows.',
    tip: 'Click any swatch in a palette dialog to copy its HEX code, or use “Copy palette” to grab all five values at once.',
    swatches: ['#283618', '#606C38', '#A3B18A', '#DAD7CD', '#FEFAE0'],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Is COLORceil free to use?',
    answer:
      'Yes. Browsing palettes, copying HEX codes, customizing five-color combinations, and saving personal palettes with an account are completely free.',
  },
  {
    question: 'Can I use these color palettes in commercial projects?',
    answer:
      'Yes. You are free to use any color combinations you discover or create on COLORceil in personal, client, or commercial designs, websites, and branding.',
  },
  {
    question: 'Are palettes I save public or private?',
    answer:
      'Saved palettes appear both in your personal “My palettes” view and in the public COLORceil library so others can discover them. Only your account can delete palettes you saved.',
  },
  {
    question: 'What happens if I refresh while creating a palette?',
    answer:
      'COLORceil automatically keeps your active five colors, palette name, and tags in your browser storage, so refreshing the page or signing in will not erase your draft.',
  },
  {
    question: 'How do I customize an existing palette from the library?',
    answer:
      'Click any palette card to open its detail view, then select “Customize ↗”. All five colors load directly into the color creator where you can tweak HEX or RGB values.',
  },
  {
    question: 'How do I delete a palette I saved?',
    answer:
      'Sign in, open “My palettes” from the navigation bar, and click the delete button below any palette you own. Deleted palettes are removed from both your collection and the public library.',
  },
];
