import type { WireName } from '@/lib/wires'

// Everything the project pages say. Work projects are use cases: no company, no numbers about it, no internal names.
/** One step of the story, and what the line becomes while it is told. */
export type Step = { wire: WireName; text: string }

/** A use case with a page of its own. */
export type Project = {
  slug: string
  title: string
  wire: WireName
  line: string
  /** The page title before the name, and what search engines show under it. */
  seoTitle: string
  description: string
  /** What was wrong before. */
  problem: string
  stack: string[]
  links?: { label: string; href: string }[]
  steps: Step[]
  /** Limits, privacy and the state of the project. */
  notes?: string[]
  /** The day the text of the page really changed. */
  updated: string
}

export const projects: Project[] = [
  {
    slug: 'pdf-signing-app',
    title: 'PDF signing app',
    wire: 'stamp',
    seoTitle: 'PDF signing app with a tamper check',
    line: 'Staff stamp and approve PDFs, and a later check shows whether a file was changed.',
    description:
      'A web app where staff approve PDF files with a visible stamp and a SHA-256 fingerprint, so a colleague can check later that nothing was changed.',
    problem:
      'A stamp shows who approved a document. It does not show whether the file was changed later.',
    stack: [
      'TypeScript',
      'Next.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'pdf-lib',
      'Microsoft Entra ID',
      'Azure',
      'Docker',
    ],
    steps: [
      {
        wire: 'page',
        text: 'The author uploads a PDF and chooses where the stamp goes.',
      },
      {
        wire: 'fingerprint',
        text: 'The server draws the stamp and takes a SHA-256 fingerprint of the file.',
      },
      { wire: 'cloud', text: 'The signed PDF is kept in Azure Blob Storage.' },
      {
        wire: 'signature',
        text: 'The fingerprint is saved with the name and the time. Several people can sign the same file one after another.',
      },
      {
        wire: 'person',
        text: 'Later a colleague drops a PDF on the check page.',
      },
      {
        wire: 'unequal',
        text: 'The app compares the fingerprint of that PDF with the saved ones. One changed letter, and they do not match.',
      },
    ],
    notes: [
      'Everybody signs in with Microsoft Entra ID.',
      'This is an internal approval. It does not replace a qualified electronic signature.',
    ],
    updated: '2026-12-29',
  },
  {
    slug: 'attendance-app',
    title: 'Attendance app',
    wire: 'calendar',
    seoTitle: 'Attendance app for a hybrid team',
    line: 'One click in Teams each morning replaces a shared attendance spreadsheet.',
    description:
      'An attendance app for a hybrid team: one card in Teams a day through Power Automate, leave from enova, a month grid for HR, PDF and Excel reports.',
    problem:
      'HR used to fill in office days and remote days by hand in one large spreadsheet.',
    stack: [
      'Power Automate',
      'Microsoft Teams',
      'enova',
      'Microsoft Entra ID',
      'TypeScript',
      'Next.js',
      'Express',
      'PostgreSQL',
      'Azure',
      'Docker',
    ],
    steps: [
      {
        wire: 'palm',
        text: 'The HR and payroll system enova sends approved leave and other absences.',
      },
      {
        wire: 'calendar',
        text: 'The app knows the rules, such as holidays and part-time, and decides who gets a card today.',
      },
      { wire: 'flow', text: 'Power Automate sends the card to Teams.' },
      { wire: 'skyline', text: 'Everybody clicks once: office or remote.' },
      {
        wire: 'clock',
        text: 'Power Automate brings the answer back. One that comes after the closing time is marked as late.',
      },
      { wire: 'grid', text: 'The answer lands in the month grid.' },
      {
        wire: 'pencil',
        text: 'HR can correct any day. The old value stays in the log.',
      },
      {
        wire: 'chart',
        text: 'Reports come out as PDF or Excel, also by mail on a schedule.',
      },
    ],
    notes: [
      'What a person typed is never overwritten. When it differs from enova, HR sees both and decides.',
      'The attendance app is in daily use.',
    ],
    updated: '2026-12-29',
  },
  {
    slug: 'photo-search',
    title: 'Photo search',
    wire: 'photo',
    seoTitle: 'AI photo and video search by description',
    line: 'Describe a photo in plain words and find it, even when the file is called IMG_4821.',
    description:
      'AI search for a large photo and video archive: describe the picture in plain words and find it. The model runs on a local server.',
    problem:
      'Folder and file names were not enough to find anything in a big archive of photos and videos. The photos are private, so they could not go to an outside AI service.',
    stack: [
      'Rust',
      'Python',
      'OpenCLIP',
      'PostgreSQL',
      'pgvector',
      'React',
      'Tauri',
      'SharePoint',
      'Microsoft Entra ID',
      'Docker',
    ],
    steps: [
      {
        wire: 'folder',
        text: 'The scanner reads new photos and videos from SharePoint and a network drive.',
      },
      {
        wire: 'eye',
        text: 'A local model looks at every photo and video frame.',
      },
      {
        wire: 'numbers',
        text: 'The model turns each picture into a vector, a long list of numbers that says what is in it. PostgreSQL keeps them.',
      },
      { wire: 'bubble', text: 'Somebody describes a photo in plain words.' },
      {
        wire: 'chip',
        text: 'The same model turns the words into numbers too.',
      },
      {
        wire: 'podium',
        text: 'The pictures with the closest numbers come first. Folder names, years and text in the pictures count too.',
      },
      { wire: 'play', text: 'A video opens at the matching second.' },
    ],
    notes: [
      'There is no face recognition. Search words are saved without a user name and deleted after a year.',
      'Actions such as running or carrying are still harder to find than things.',
    ],
    updated: '2026-12-29',
  },
  {
    slug: '365-flow-watcher',
    title: '365 Flow Watcher',
    wire: 'flow',
    seoTitle: '365 Flow Watcher: Power Automate dashboard',
    line: 'All Power Automate flows in one view: what fails, what has no active owner, who has access.',
    description:
      'Open-source Power Automate dashboard for Microsoft 365 admins: failing runs, orphaned flows without an active owner, and who has access. Try the live demo.',
    problem:
      'The Power Automate portal shows one flow at a time. When somebody leaves, their flows keep running until a connection breaks, and the error mails go to a mailbox that nobody reads.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'MSAL',
      'Microsoft Graph',
      'Power Automate',
      'Docker',
      'Vitest',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Jakbor32/365-flow-watcher' },
      { label: 'View live', href: 'https://365-flow-watcher.vercel.app' },
    ],
    steps: [
      {
        wire: 'key',
        text: 'The administrator signs in. The app works only with their permissions and has no database.',
      },
      {
        wire: 'clipboard',
        text: 'The app lists all flows with their last runs, errors, owners and the people with access.',
      },
      {
        wire: 'question',
        text: 'Then the app asks one question about every flow: is anybody still looking after it?',
      },
      {
        wire: 'flag',
        text: 'Microsoft Graph says whose account is active. A flow without an active owner or co-owner is marked as orphaned.',
      },
      {
        wire: 'people',
        text: 'A new co-owner can be added in the app. This is off by default.',
      },
    ],
    notes: ['The live demo uses invented data and needs no account.'],
    updated: '2026-12-29',
  },
  {
    slug: 'returned-mail-reader',
    title: 'Returned-mail reader',
    wire: 'envelope',
    seoTitle: 'Reading returned mail with local AI',
    line: 'Reads scans of returned envelopes into a spreadsheet, and a person checks the doubtful ones.',
    description:
      'Local AI reads scans of returned mail, simple rules propose the reason, and a person confirms every doubtful case before the export to Excel.',
    problem:
      'Somebody had to read every returned envelope and type the result into a table.',
    stack: [
      'Python',
      'FastAPI',
      'OpenCV',
      'Ollama',
      'SQLite',
      'htmx',
      'Microsoft Entra ID',
      'Docker',
    ],
    steps: [
      {
        wire: 'scissors',
        text: 'The operator uploads scans, and the program cuts out each envelope.',
      },
      {
        wire: 'glasses',
        text: 'Two local models read the envelope. No scan goes to an outside service.',
      },
      {
        wire: 'unequal',
        text: 'If the two models disagree, the row is marked as doubtful.',
      },
      {
        wire: 'split',
        text: 'Fixed rules propose the reason for the return, and it is shown next to the picture.',
      },
      {
        wire: 'person',
        text: 'A person checks the doubtful rows and has the last word.',
      },
      { wire: 'grid', text: 'Confirmed rows are exported to Excel or CSV.' },
    ],
    notes: [
      'The returned-mail reader is a pilot. On a small set of real envelopes most were read without a mistake, and the wrong ones had already been flagged for review.',
      'The same set was used for tuning, so the real result may be lower. Handwriting is the weak point.',
    ],
    updated: '2026-12-29',
  },
  {
    slug: 'flood-monitor',
    title: 'Flood monitor',
    wire: 'flood',
    seoTitle: 'Flood monitor on open satellite data',
    line: 'A daily map of flood water from open satellite, river and rain data.',
    description:
      'A daily flood picture from open satellite, river and rain data, with a map and an assistant that quotes its sources and shows the gaps in the data.',
    problem:
      'To see if a region is under water you had to read satellite maps, river forecasts and rain data one by one.',
    stack: [
      'Python',
      'GeoTIFF',
      'JavaScript',
      'MapLibre',
      'Claude',
      'Amazon Bedrock',
      'Docker',
    ],
    steps: [
      {
        wire: 'satellite',
        text: 'Every day a job collects open data from Copernicus, NASA and others.',
      },
      {
        wire: 'gauge',
        text: 'The job measures the water in each region and saves the numbers with the date of the picture.',
      },
      {
        wire: 'map',
        text: 'One map shows it all. Places the satellites could not see are striped, so they are not taken for dry land.',
      },
      {
        wire: 'people',
        text: 'The team sees where the water is and how old the picture is.',
      },
      { wire: 'bubble', text: 'The team can also ask in plain words.' },
      {
        wire: 'book',
        text: 'The assistant answers from the same data and names the source. An answer with a number that is not in the data is rejected.',
      },
    ],
    notes: ['The tool shows what was observed. It does not claim to predict.'],
    updated: '2026-12-29',
  },
  {
    slug: 'education-library',
    title: 'Library of teaching materials',
    wire: 'cap',
    seoTitle: 'Searchable library of teaching materials',
    line: 'Teachers search and download teaching materials, and editors publish them without a developer.',
    description:
      "A library of teaching materials with full-text search inside PDFs that forgives typos, previews in the browser and an editors' panel that needs no developer.",
    problem:
      'The materials used to be a flat list of PDF links. You could not search it, and every change needed somebody technical.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Payload CMS',
      'PostgreSQL',
      'Microsoft Entra ID',
      'Docker',
    ],
    steps: [
      {
        wire: 'pencil',
        text: 'An editor adds a PDF, picks the topics and sets the day it goes public.',
      },
      {
        wire: 'page',
        text: 'The program reads the text inside the PDF and makes previews.',
      },
      {
        wire: 'database',
        text: 'The text goes to one PostgreSQL database, the file stays on the server.',
      },
      {
        wire: 'search',
        text: 'A teacher searches by words, topic and age. No account needed.',
      },
      {
        wire: 'abc',
        text: 'The search looks inside the PDFs and forgives typos and missing accents.',
      },
      { wire: 'shield', text: 'Once a week a check looks for missing files.' },
    ],
    notes: [
      'The panel and the public site are one application. Editors sign in with Microsoft Entra ID.',
      'The library is a pilot with a few sample materials.',
    ],
    updated: '2026-12-29',
  },
  {
    slug: 'policy-assistant',
    title: 'Policy assistant',
    wire: 'book',
    seoTitle: 'AI policy assistant that cites its source',
    line: 'Answers questions about internal rules and names the document each answer comes from.',
    description:
      'An AI assistant for internal policies. It answers plainly, cites the document, warns when it is out of date and says "not found" instead of guessing.',
    problem:
      'The rules are in long documents in many places, and it is hard to tell which ones are still valid.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Claude',
      'Zod',
      'Vitest',
      'Tailwind CSS',
    ],
    steps: [
      { wire: 'question', text: 'An employee asks in plain words.' },
      { wire: 'chip', text: 'The question goes to a language model.' },
      {
        wire: 'folder',
        text: 'The model gets the documents with their review dates.',
      },
      {
        wire: 'clipboard',
        text: 'The model does not answer freely. It fills in a form: status, answer, sources.',
      },
      {
        wire: 'hand',
        text: 'A check stops every answer with an unknown source or an invented number. An outdated source is marked.',
      },
      { wire: 'flag', text: 'A wrong or old answer can be reported.' },
    ],
    notes: [
      'If the documents do not answer the question, the assistant says so.',
      'The policy assistant is a prototype on sample documents.',
    ],
    updated: '2026-12-29',
  },
  {
    slug: 'privnote',
    title: 'PrivNote',
    wire: 'lock',
    seoTitle: 'PrivNote: self-destructing encrypted notes',
    line: 'Send a password as a note that deletes itself after it is read.',
    description:
      'PrivNote is an open-source app for sending passwords as notes. The browser encrypts the note with AES-256, and the note is deleted after it is read.',
    problem:
      'A password sent by mail or chat stays there for years, and anybody who gets into the mailbox can find it.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'CryptoJS',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Jakbor32/privnote' },
      { label: 'View live', href: 'https://privnote-app.vercel.app' },
    ],
    steps: [
      {
        wire: 'pencil',
        text: 'The sender writes a note and chooses how long and how many times it can be read.',
      },
      {
        wire: 'lock',
        text: 'The browser encrypts the note with AES-256 before anything is sent.',
      },
      {
        wire: 'database',
        text: 'On the server the note exists only as encrypted text.',
      },
      {
        wire: 'link',
        text: 'The key is in the link, after the # sign. A browser never sends that part to a server.',
      },
      {
        wire: 'eye',
        text: 'The recipient opens the link, and the note is decrypted in their browser.',
      },
      {
        wire: 'bin',
        text: 'After the last reading the note is deleted from the database.',
      },
    ],
    notes: [
      'Anybody with the whole link can open the note. A password adds a second lock, so send it another way.',
      'Files can be shared too, with a link that expires. They are not encrypted in the browser like the notes.',
    ],
    updated: '2026-12-29',
  },
  {
    slug: 'browser-tool-for-ai',
    title: 'Browser tool for an AI assistant',
    wire: 'robot',
    seoTitle: 'Local browser tool for an AI assistant',
    line: 'Lets an AI assistant work in a real browser and asks before risky steps.',
    description:
      'A local tool that lets an AI assistant use a real browser: short text reports instead of screenshots, a guard for risky actions and no cloud service.',
    problem:
      'An AI assistant usually looks at screenshots of a page. That is slow, expensive and hard to control in a browser where you are signed in everywhere.',
    stack: [
      'Node.js',
      'Playwright',
      'Chrome DevTools Protocol',
      'Manifest V3',
      'MCP',
    ],
    steps: [
      {
        wire: 'laptop',
        text: 'The assistant writes one line to a small tool on your own computer.',
      },
      {
        wire: 'shield',
        text: 'Before each step a guard lets it through, refuses it or asks.',
      },
      { wire: 'hand', text: 'A risky step waits for your answer.' },
      {
        wire: 'window',
        text: 'The step is done in your real browser, through an extension.',
      },
      {
        wire: 'page',
        text: 'The result is a few lines of text: what changed, what failed, what can be clicked.',
      },
      {
        wire: 'loop',
        text: 'The assistant reads the lines and writes the next one. No screenshots.',
      },
    ],
    notes: [
      'A web page can contain instructions for an AI, so its text is marked as data. The backend listens only on your own computer.',
      'I use it in my own work. The code is not public.',
    ],
    updated: '2026-12-29',
  },
]

export function bySlug(slug: string): Project {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw new Error(`There is no project "${slug}"`)
  return project
}
