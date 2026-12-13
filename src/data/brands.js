export const ORG_STORY = {
  eyebrow: 'Digital Org · Built Under One Roof',
  headlineLead: 'Art, engineering, and competitive gaming —',
  headlineAccent: 'built as one ecosystem.',
  subhead:
    'Odd Origin is the parent hub uniting three specialized branches. Instead of splitting creative work, software, and esports into disconnected silos, we build them side by side so every discipline sharpens the next.',
  stats: [
    { label: 'Branches', value: '03', note: 'Studios · Code · Team' },
    { label: 'Stage', value: 'Day 1', note: 'Building in public' },
    { label: 'Focus', value: '100%', note: 'Original IP & craft' },
  ],
  whyTitle: 'Why we built Odd Origin.',
  whyLead:
    'Most orgs treat design, code, and esports as separate worlds. We started Odd Origin because the best digital experiences happen when visual identity, real software, and competitive culture grow together from day one.',
  principles: [
    {
      index: '01',
      title: 'One Standard Across Disciplines',
      detail:
        'Whether it is a visual identity, a web platform, or a tournament roster, everything under Odd shares the same bar for polish and intentionality.',
    },
    {
      index: '02',
      title: 'Start Lean, Build Real Things',
      detail:
        'We do not pad our story with filler. We are early, focused, and shipping foundational systems, brand worlds, and tools step by step.',
    },
    {
      index: '03',
      title: 'Cross-Branch Momentum',
      detail:
        'Odd Studios shapes the visual world, Odd Code engineers the platforms and tools, and Odd Team brings it into live competitive arenas.',
    },
  ],
};

export const ROADMAP_ITEMS = [
  {
    id: 'hub-v1',
    branchId: 'origin',
    status: 'Live Now',
    statusTone: 'live',
    title: 'Odd Origin Flagship Hub',
    detail:
      'Public home base introducing our mission, unified brand architecture, and live entry points for all three branches.',
  },
  {
    id: 'studios-drop',
    branchId: 'studios',
    status: 'In Progress',
    statusTone: 'active',
    title: 'Motion & Visual Identity Pack',
    detail:
      'Expanding the approved mascot systems into broadcast graphics, launch visuals, and motion templates for Odd releases.',
  },
  {
    id: 'code-tools',
    branchId: 'code',
    status: 'In Progress',
    statusTone: 'active',
    title: 'First Web Apps & Dev Utilities',
    detail:
      'Shipping open-source frontend modules, interactive web tools, and the technical backbone powering future Odd launches.',
  },
  {
    id: 'team-roster',
    branchId: 'team',
    status: 'Up Next',
    statusTone: 'next',
    title: 'Inaugural Competitive Roster & Scrims',
    detail:
      'Forming the first Odd Team competitive lineup, establishing match operations, and entering community tournaments.',
  },
];

export const BRANDS = {
  origin: {
    id: 'origin',
    route: '/',
    name: 'Odd Origin',
    shortName: 'Origin',
    role: 'Parent Hub',
    status: 'Active Hub',
    tagline: 'Where art, engineering, and competitive gaming converge.',
    summary:
      'Odd Origin is the parent hub uniting Odd Studios, Odd Code, and Odd Team under one cohesive identity.',
    description:
      'Anchored on a deep void canvas with electric blue and crimson orbit accents, Odd Origin sets the direction, shared standards, and launchpad for every branch.',
    colors: {
      primary: '#237CFF',
      accent: '#DC143C',
      cream: '#F8F3F0',
      dark: '#0B0412',
    },
    assets: {
      horizontalLight: './assets/origin/Logos/horizontal_light.svg',
      horizontalPrimary: './assets/origin/Logos/horizontal_blue.svg',
      stackedLight: './assets/origin/Logos/stacked_light.svg',
      wordmarkLight: './assets/origin/Logos/wordmark_light.svg',
      symbolPrimary: './assets/origin/Symbols/symbol_blue.svg',
      symbolLight: './assets/origin/Symbols/symbol_light.svg',
      symbolAccent: './assets/origin/Symbols/symbol_crimson.svg',
      mascot: './assets/origin/Artwork/Primary_Mascot.png',
      horizontalArt: './assets/origin/Artwork/Primary_Horizontal.png',
      signatureArt: './assets/origin/Artwork/Blue_Red_Signature.png',
      profile: './assets/origin/Profile_256.png',
      favicon: './assets/origin/Symbol_Primary_64.png',
    },
    pillars: [
      {
        title: 'Unified Ecosystem',
        detail:
          'One parent organization connecting media production, software engineering, and competitive esports.',
      },
      {
        title: 'Distinct Branch Craft',
        detail:
          'Each branch owns its specialty, colorway, and mascot expression while sharing the Odd foundation.',
      },
      {
        title: 'Built in Public',
        detail:
          'Transparent progress from day one — shipping real milestones as each branch grows.',
      },
    ],
  },
  studios: {
    id: 'studios',
    route: '/studios',
    name: 'Odd Studios',
    shortName: 'Studios',
    role: 'Creative & Media',
    status: 'In Production',
    tagline: 'Visual worlds, motion, and brand craft.',
    summary:
      'The creative and media branch — shaping brand systems, artwork, video, and motion direction across every Odd release.',
    description:
      'Odd Studios defines how the Odd ecosystem looks and feels. Combining purple and crimson orbital energy with sharp illustration and motion, it builds the visual language behind our projects and broadcasts.',
    nowBuilding: 'Developing motion graphics, broadcast overlays, and visual templates for upcoming launches.',
    colors: {
      primary: '#8B3DFF',
      accent: '#DC143C',
      cream: '#F8F3F0',
      dark: '#0B0412',
    },
    assets: {
      horizontalLight: './assets/studios/Logos/Horizontal_Light.svg',
      horizontalPrimary: './assets/studios/Logos/Horizontal_Primary.svg',
      stackedLight: './assets/studios/Logos/Stacked_Light.svg',
      wordmarkLight: './assets/studios/Logos/Wordmark_Light.svg',
      symbolPrimary: './assets/studios/Symbols/Purple_Symbol.svg',
      symbolLight: './assets/studios/Symbols/Light_Symbol.svg',
      symbolAccent: './assets/studios/Symbols/Crimson_Symbol.svg',
      mascot: './assets/studios/Artwork/Primary_Mascot.png',
      horizontalArt: './assets/studios/Artwork/Primary_Horizontal.png',
      profile: './assets/studios/Profile_256.png',
      favicon: './assets/studios/Symbol_Primary_64.png',
    },
    pillars: [
      {
        title: 'Brand & Visual Systems',
        detail:
          'Mascot illustration, vector lockups, typography systems, and cohesive art direction.',
      },
      {
        title: 'Media & Motion',
        detail:
          'Short-form edits, stream packages, launch trailers, and atmospheric visual assets.',
      },
      {
        title: 'Art Direction',
        detail:
          'Concept boards, key art, and distinctive visual worlds for every Odd initiative.',
      },
    ],
  },
  code: {
    id: 'code',
    route: '/code',
    name: 'Odd Code',
    shortName: 'Code',
    role: 'Software & Dev',
    status: 'Shipping v1',
    tagline: 'Web platforms, tools, and clean engineering.',
    summary:
      'The software and engineering branch — building fast web applications, interactive experiences, and practical developer tools.',
    description:
      'Odd Code turns concepts into real, maintainable software. Anchored by emerald green and electric yellow accents, it builds the web presence, interactive apps, and open repositories powering the org.',
    nowBuilding: 'Building the Odd Origin web platform and preparing our first open-source utility repos.',
    colors: {
      primary: '#20DB8B',
      accent: '#E9D440',
      cream: '#F8F3F0',
      dark: '#0B0412',
    },
    assets: {
      horizontalLight: './assets/code/Logos/Horizontal_Light.svg',
      horizontalPrimary: './assets/code/Logos/Horizontal_Primary.svg',
      stackedLight: './assets/code/Logos/Stacked_Light.svg',
      wordmarkLight: './assets/code/Logos/Wordmark_Light.svg',
      symbolPrimary: './assets/code/Symbols/Symbol_Primary.svg',
      symbolLight: './assets/code/Symbols/Symbol_Light.svg',
      symbolAccent: './assets/code/Symbols/Symbol_Accent.svg',
      mascot: './assets/code/Artwork/Primary_Mascot.png',
      horizontalArt: './assets/code/Artwork/Primary_Horizontal.png',
      profile: './assets/code/Profile_256.png',
      favicon: './assets/code/Symbol_Primary_64.png',
    },
    pillars: [
      {
        title: 'Web & Interactive Apps',
        detail:
          'Modern React interfaces, responsive frontends, and smooth user experiences.',
      },
      {
        title: 'Tools & Automation',
        detail:
          'Developer utilities, workflow automation, and clean modular architectures.',
      },
      {
        title: 'Open Repositories',
        detail:
          'Versioned builds, reproducible setups, and public code hosted on GitHub.',
      },
    ],
  },
  team: {
    id: 'team',
    route: '/team',
    name: 'Odd Team',
    shortName: 'Team',
    role: 'Esports & Competitive',
    status: 'Forming Roster',
    tagline: 'Competitive rosters, tournaments, and arena energy.',
    summary:
      'The competitive gaming and esports branch — fielding disciplined rosters, tournament runs, and high-stakes play.',
    description:
      'Odd Team is the competitive esports arm of the hub. Marked by crimson smoke and violet accents, it unites players, tournament campaigns, and the competitive community around Odd.',
    nowBuilding: 'Scouting inaugural players, organizing scrim blocks, and setting up tournament ops.',
    colors: {
      primary: '#DC143C',
      accent: '#8B3DFF',
      cream: '#F8F3F0',
      dark: '#0B0412',
    },
    assets: {
      horizontalLight: './assets/team/Logos/Horizontal_Light.svg',
      horizontalPrimary: './assets/team/Logos/Horizontal_Primary.svg',
      stackedLight: './assets/team/Logos/Stacked_Light.svg',
      wordmarkLight: './assets/team/Logos/Wordmark_Light.svg',
      symbolPrimary: './assets/team/Symbols/Symbol_Primary.svg',
      symbolLight: './assets/team/Symbols/Symbol_Light.svg',
      symbolAccent: './assets/team/Symbols/Symbol_Accent.svg',
      mascot: './assets/team/Artwork/Primary_Mascot.png',
      horizontalArt: './assets/team/Artwork/Primary_Horizontal.png',
      profile: './assets/team/Profile_256.png',
      favicon: './assets/team/Symbol_Primary_64.png',
    },
    pillars: [
      {
        title: 'Competitive Rosters',
        detail:
          'Players and squads representing Odd across competitive titles and ranked ladders.',
      },
      {
        title: 'Tournaments & Events',
        detail:
          'Brackets, scrims, showmatches, and organized live tournament runs.',
      },
      {
        title: 'Esports Community',
        detail:
          'Match updates, highlight drops, and a home for supporters and scrim partners.',
      },
    ],
  },
};

export const BRANCH_IDS = ['studios', 'code', 'team'];
export const ALL_BRAND_IDS = ['origin', 'studios', 'code', 'team'];
