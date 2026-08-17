import { WorkspaceItem, Quote } from './types';

export const WORKSPACE_ITEMS: WorkspaceItem[] = [
  // ==================== AI TOOLS ====================
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: 'OpenAI\'s flagship conversational model for reasoning and creative output.',
    url: 'https://chatgpt.com',
    iconName: 'MessageSquareText',
    category: 'ai',
    tags: ['chatgpt', 'openai', 'llm', 'chat', 'code']
  },
  {
    id: 'claude',
    name: 'Claude',
    description: 'Anthropic\'s advanced model, acclaimed for complex reasoning and coding.',
    url: 'https://claude.ai',
    iconName: 'Sparkles',
    category: 'ai',
    tags: ['claude', 'anthropic', 'llm', 'code', 'writing']
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    description: 'Prototype with Gemini models using system prompts, structured formats, and settings.',
    url: 'https://aistudio.google.com',
    iconName: 'Cpu',
    category: 'ai',
    tags: ['google', 'gemini', 'api', 'ai studio', 'dev']
  },
  {
    id: 'gemini',
    name: 'Gemini',
    description: 'Google\'s conversational assistant integrated with Google Workspace and search.',
    url: 'https://gemini.google.com',
    iconName: 'Orbit',
    category: 'ai',
    tags: ['gemini', 'google', 'assistant', 'chat']
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    description: 'AI-driven search engine that pulls sources and answers complex queries directly.',
    url: 'https://perplexity.ai',
    iconName: 'SearchCode',
    category: 'ai',
    tags: ['perplexity', 'search', 'research', 'info']
  },
  {
    id: 'grok',
    name: 'Grok',
    description: 'xAI\'s search assistant with real-time access to social context and conversations.',
    url: 'https://grok.com',
    iconName: 'Compass',
    category: 'ai',
    tags: ['grok', 'xai', 'twitter', 'chat']
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    description: 'Cost-efficient and powerful open-source models offering elite coding & reasoning.',
    url: 'https://chat.deepseek.com',
    iconName: 'Brain',
    category: 'ai',
    tags: ['deepseek', 'chat', 'reasoning', 'coding', 'llm']
  },
  {
    id: 'copilot',
    name: 'Microsoft Copilot',
    description: 'Microsoft\'s personal AI assistant integrated with Windows, Office, and GPT-4.',
    url: 'https://copilot.microsoft.com',
    iconName: 'Laptop',
    category: 'ai',
    tags: ['copilot', 'microsoft', 'office', 'chat']
  },
  {
    id: 'poe',
    name: 'Poe',
    description: 'Quora\'s hub to create custom bots and access popular LLMs side-by-side.',
    url: 'https://poe.com',
    iconName: 'Layers',
    category: 'ai',
    tags: ['poe', 'quora', 'bot', 'chat']
  },
  {
    id: 'mistral',
    name: 'Mistral AI',
    description: 'Le Chat conversation tool backed by Mistral\'s European open-weights models.',
    url: 'https://chat.mistral.ai',
    iconName: 'Zap',
    category: 'ai',
    tags: ['mistral', 'le chat', 'europe', 'llm']
  },
  {
    id: 'huggingchat',
    name: 'HuggingChat',
    description: 'Hugging Face\'s open playground of community-driven models.',
    url: 'https://huggingface.co/chat',
    iconName: 'Smile',
    category: 'ai',
    tags: ['huggingchat', 'huggingface', 'open-source']
  },
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    description: 'Personalized research assistant that generates synthesized summaries and podcasts.',
    url: 'https://notebooklm.google',
    iconName: 'BookOpenText',
    category: 'ai',
    tags: ['notebooklm', 'google', 'audio overview', 'notes']
  },
  {
    id: 'leonardo-ai',
    name: 'Leonardo AI',
    description: 'Studio-quality image generation with fine-grained control and active assets.',
    url: 'https://leonardo.ai',
    iconName: 'Palette',
    category: 'ai',
    tags: ['leonardo', 'images', 'art', 'design']
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    description: 'Photorealistic and stylized text-to-image engine popular worldwide.',
    url: 'https://midjourney.com',
    iconName: 'Image',
    category: 'ai',
    tags: ['midjourney', 'art', 'generation']
  },
  {
    id: 'ideogram',
    name: 'Ideogram',
    description: 'Elite text-to-image generator specialized in flawless typography rendering.',
    url: 'https://ideogram.ai',
    iconName: 'Type',
    category: 'ai',
    tags: ['ideogram', 'image', 'text render']
  },
  {
    id: 'canva-ai',
    name: 'Canva AI',
    description: 'Suite of AI graphic design tools including Magic Edit, Write, and Design.',
    url: 'https://www.canva.com/ai-image-generator/',
    iconName: 'PenTool',
    category: 'ai',
    tags: ['canva', 'design', 'magic']
  },
  {
    id: 'adobe-firefly',
    name: 'Adobe Firefly',
    description: 'Generative AI content generator designed for safe, commercial visual styling.',
    url: 'https://firefly.adobe.com',
    iconName: 'Wind',
    category: 'ai',
    tags: ['adobe', 'firefly', 'images']
  },
  {
    id: 'runway',
    name: 'Runway Gen-3',
    description: 'Cinematic AI video generation and video editing tools.',
    url: 'https://runwayml.com',
    iconName: 'Video',
    category: 'ai',
    tags: ['runway', 'video', 'gen-2', 'gen-3']
  },
  {
    id: 'pika',
    name: 'Pika Labs',
    description: 'Dynamic text-to-video animation system that brings concepts to motion.',
    url: 'https://pika.art',
    iconName: 'Clapperboard',
    category: 'ai',
    tags: ['pika', 'video', 'animation']
  },
  {
    id: 'luma-ai',
    name: 'Luma Dream Machine',
    description: 'Generate high-fidelity, interactive 3D and high-speed motion videos.',
    url: 'https://lumalabs.ai',
    iconName: 'Box',
    category: 'ai',
    tags: ['luma', '3d', 'video', 'dream machine']
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    description: 'Ultra-realistic AI voice generation, cloning, and sound effects.',
    url: 'https://elevenlabs.io',
    iconName: 'Mic',
    category: 'ai',
    tags: ['elevenlabs', 'voice', 'audio', 'clone']
  },
  {
    id: 'suno',
    name: 'Suno AI',
    description: 'Generate complete, broadcast-quality songs with lyrics and arrangements.',
    url: 'https://suno.com',
    iconName: 'Music',
    category: 'ai',
    tags: ['suno', 'music', 'song']
  },
  {
    id: 'udio',
    name: 'Udio',
    description: 'Create beautiful multi-genre tracks with vocals and high structural complexity.',
    url: 'https://udio.com',
    iconName: 'Radio',
    category: 'ai',
    tags: ['udio', 'music', 'creative']
  },
  {
    id: 'gamma',
    name: 'Gamma App',
    description: 'Generate stunning decks, webpages, and document drafts in minutes.',
    url: 'https://gamma.app',
    iconName: 'Presentation',
    category: 'ai',
    tags: ['gamma', 'deck', 'presentation', 'docs']
  },
  {
    id: 'beautiful-ai',
    name: 'Beautiful.ai',
    description: 'Smart presentation designer that auto-adjusts layout as you type.',
    url: 'https://beautiful.ai',
    iconName: 'Tv2',
    category: 'ai',
    tags: ['beautiful.ai', 'slide', 'presentation']
  },
  {
    id: 'napkin-ai',
    name: 'Napkin AI',
    description: 'Visual business writer that transforms standard text into clean diagrams.',
    url: 'https://napkin.ai',
    iconName: 'GitCommit',
    category: 'ai',
    tags: ['napkin', 'diagrams', 'charts', 'write']
  },
  {
    id: 'notion-ai',
    name: 'Notion AI',
    description: 'Synthesize workspaces, draft content, and ask questions about team pages.',
    url: 'https://www.notion.so/product/ai',
    iconName: 'FileText',
    category: 'ai',
    tags: ['notion', 'notes', 'docs', 'summarize']
  },
  {
    id: 'figma-ai',
    name: 'Figma AI',
    description: 'Automate static wireframing, content generation, and prototyping inside Figma.',
    url: 'https://www.figma.com/ai',
    iconName: 'Figma',
    category: 'ai',
    tags: ['figma', 'design', 'vector']
  },
  {
    id: 'framer-ai',
    name: 'Framer AI',
    description: 'Generate production-ready webpages directly from simple text prompts.',
    url: 'https://framer.com',
    iconName: 'Framer',
    category: 'ai',
    tags: ['framer', 'nocode', 'web design']
  },
  {
    id: 'lovable',
    name: 'Lovable',
    description: 'Full-stack software developer bot that builds real apps from natural text.',
    url: 'https://lovable.dev',
    iconName: 'Heart',
    category: 'ai',
    tags: ['lovable', 'dev', 'builder', 'nocode']
  },
  {
    id: 'bolt-new',
    name: 'Bolt.new',
    description: 'StackBlitz-powered sandbox that spins up fully responsive web containers in-browser.',
    url: 'https://bolt.new',
    iconName: 'Flame',
    category: 'ai',
    tags: ['bolt', 'stackblitz', 'dev', 'container']
  },
  {
    id: 'replit-ai',
    name: 'Replit Agent',
    description: 'End-to-end software building bot that provisions databases and hosts apps.',
    url: 'https://replit.com',
    iconName: 'Terminal',
    category: 'ai',
    tags: ['replit', 'agent', 'ide', 'host']
  },
  {
    id: 'v0',
    name: 'V0',
    description: 'Vercel\'s AI engine generating beautiful, styled React and Tailwind blocks.',
    url: 'https://v0.dev',
    iconName: 'Triangle',
    category: 'ai',
    tags: ['v0', 'vercel', 'ui', 'tailwind', 'shadcn']
  },
  {
    id: 'cursor',
    name: 'Cursor',
    description: 'Advanced VS Code fork featuring multi-file edits, codebase chat, and autocomplete.',
    url: 'https://cursor.com',
    iconName: 'MousePointer2',
    category: 'ai',
    tags: ['cursor', 'ide', 'code', 'editor']
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    description: 'The original code autocomplete utility, integrated directly into IDEs.',
    url: 'https://github.com/features/copilot',
    iconName: 'Github',
    category: 'ai',
    tags: ['github', 'copilot', 'ide', 'autocomplete']
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    description: 'Agentic IDE that works alongside you, taking context from broad files.',
    url: 'https://codeium.com/windsurf',
    iconName: 'Activity',
    category: 'ai',
    tags: ['windsurf', 'codeium', 'ide', 'editor']
  },
  {
    id: 'codeium',
    name: 'Codeium',
    description: 'Lightning-fast, highly accurate free AI autocomplete plugin for developers.',
    url: 'https://codeium.com',
    iconName: 'Cpu',
    category: 'ai',
    tags: ['codeium', 'autocomplete', 'ide']
  },
  {
    id: 'tabnine',
    name: 'Tabnine',
    description: 'Secure, private, enterprise-grade AI autocomplete for codebases.',
    url: 'https://tabnine.com',
    iconName: 'ShieldAlert',
    category: 'ai',
    tags: ['tabnine', 'privacy', 'ide', 'dev']
  },
  {
    id: 'firebase-studio',
    name: 'Firebase Studio',
    description: 'Next-gen console capabilities for managing Firestore, Auth, and Cloud Runs.',
    url: 'https://firebase.google.com',
    iconName: 'Database',
    category: 'ai',
    tags: ['firebase', 'google', 'database', 'auth']
  },

  // ==================== DEVELOPER TOOLS ====================
  {
    id: 'agent-qa',
    name: 'Agent QA',
    description: 'Source-available QA harness for agent-driven browser and mobile test flows with reviewable evidence.',
    url: 'https://github.com/vostride/agent-qa',
    iconName: 'Bug',
    category: 'developer',
    tags: ['agent qa', 'testing', 'browser', 'mobile', 'mcp', 'automation']
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'The world\'s largest software development, code hosting, and version control platform.',
    url: 'https://github.com',
    iconName: 'Github',
    category: 'developer',
    tags: ['github', 'git', 'repo', 'social']
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    description: 'Comprehensive DevOps software package that handles Git lifecycle management.',
    url: 'https://gitlab.com',
    iconName: 'Gitlab',
    category: 'developer',
    tags: ['gitlab', 'git', 'devops']
  },
  {
    id: 'stackoverflow',
    name: 'Stack Overflow',
    description: 'Community Q&A site that developers trust to resolve bugs and share advice.',
    url: 'https://stackoverflow.com',
    iconName: 'MessageSquare',
    category: 'developer',
    tags: ['stack', 'overflow', 'qna', 'help']
  },
  {
    id: 'mdn-docs',
    name: 'MDN Web Docs',
    description: 'The absolute standard for CSS, HTML, Web APIs, and JavaScript reference.',
    url: 'https://developer.mozilla.org',
    iconName: 'BookOpen',
    category: 'developer',
    tags: ['mdn', 'mozilla', 'javascript', 'css', 'html']
  },
  {
    id: 'react-docs',
    name: 'React Docs',
    description: 'Official interactive handbook and guidelines for React development.',
    url: 'https://react.dev',
    iconName: 'Atom',
    category: 'developer',
    tags: ['react', 'components', 'frontend', 'js']
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    description: 'An open-source, cross-platform JavaScript runtime environment.',
    url: 'https://nodejs.org',
    iconName: 'Server',
    category: 'developer',
    tags: ['node', 'js', 'backend', 'npm']
  },
  {
    id: 'express',
    name: 'Express',
    description: 'Minimalist and highly flexible Node.js web application framework.',
    url: 'https://expressjs.com',
    iconName: 'Route',
    category: 'developer',
    tags: ['express', 'node', 'backend', 'api']
  },
  {
    id: 'firebase-console',
    name: 'Firebase Console',
    description: 'Control board for serverless databases, cloud functions, and analytics.',
    url: 'https://console.firebase.google.com',
    iconName: 'Database',
    category: 'developer',
    tags: ['firebase', 'console', 'firestore', 'auth']
  },
  {
    id: 'supabase',
    name: 'Supabase',
    description: 'The open-source Firebase alternative featuring real-time Postgres DB.',
    url: 'https://supabase.com',
    iconName: 'Flame',
    category: 'developer',
    tags: ['supabase', 'postgres', 'auth', 'database']
  },
  {
    id: 'mongodb-atlas',
    name: 'MongoDB Atlas',
    description: 'Global developer database service built for modern cloud applications.',
    url: 'https://mongodb.com/atlas',
    iconName: 'DatabaseBackup',
    category: 'developer',
    tags: ['mongodb', 'atlas', 'nosql', 'json']
  },
  {
    id: 'railway',
    name: 'Railway',
    description: 'Provision databases, background queues, and servers with absolute speed.',
    url: 'https://railway.app',
    iconName: 'Train',
    category: 'developer',
    tags: ['railway', 'deployment', 'host', 'paas']
  },
  {
    id: 'render',
    name: 'Render',
    description: 'Easiest cloud platform to host web services, static sites, and cron tasks.',
    url: 'https://render.com',
    iconName: 'Cloud',
    category: 'developer',
    tags: ['render', 'host', 'deployment']
  },
  {
    id: 'vercel',
    name: 'Vercel',
    description: 'Premium deployment suite built for instant frontend, serverless, and Next.js scale.',
    url: 'https://vercel.com',
    iconName: 'Triangle',
    category: 'developer',
    tags: ['vercel', 'deployment', 'host', 'nextjs']
  },
  {
    id: 'netlify',
    name: 'Netlify',
    description: 'Comprehensive static asset, serverless functions, and frontend host system.',
    url: 'https://netlify.com',
    iconName: 'Box',
    category: 'developer',
    tags: ['netlify', 'deployment', 'host']
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    description: 'DNS, CDN speed, DDoS protection, and edge workers cloud scale.',
    url: 'https://cloudflare.com',
    iconName: 'Shield',
    category: 'developer',
    tags: ['cloudflare', 'dns', 'cdn', 'edge', 'workers']
  },
  {
    id: 'docker',
    name: 'Docker',
    description: 'Build, package, and deploy software services in lightweight containers.',
    url: 'https://docker.com',
    iconName: 'Container',
    category: 'developer',
    tags: ['docker', 'container', 'deployment']
  },
  {
    id: 'postman',
    name: 'Postman',
    description: 'API design, request testing, and environment mock workspace.',
    url: 'https://postman.com',
    iconName: 'Send',
    category: 'developer',
    tags: ['postman', 'api', 'test', 'http']
  },
  {
    id: 'hoppscotch',
    name: 'Hoppscotch',
    description: 'Extremely fast, open-source HTTP client for testing APIs directly.',
    url: 'https://hoppscotch.io',
    iconName: 'ZapOff',
    category: 'developer',
    tags: ['hoppscotch', 'api', 'test', 'http']
  },
  {
    id: 'npm',
    name: 'NPM Registry',
    description: 'The standard directory for Node package registries and package searches.',
    url: 'https://npmjs.com',
    iconName: 'Package',
    category: 'developer',
    tags: ['npm', 'package', 'node', 'js']
  },
  {
    id: 'jsfiddle',
    name: 'JSFiddle',
    description: 'In-browser code editor to quickly share HTML, CSS, and JS testbeds.',
    url: 'https://jsfiddle.net',
    iconName: 'FileCode',
    category: 'developer',
    tags: ['jsfiddle', 'playground', 'html', 'css', 'js']
  },
  {
    id: 'codesandbox',
    name: 'CodeSandbox',
    description: 'Robust collaborative web development environments in browser.',
    url: 'https://codesandbox.io',
    iconName: 'BoxSelect',
    category: 'developer',
    tags: ['codesandbox', 'playground', 'node', 'react']
  },
  {
    id: 'codepen',
    name: 'CodePen',
    description: 'Social developer sandbox built to show off frontend CSS and JS layouts.',
    url: 'https://codepen.io',
    iconName: 'Codepen',
    category: 'developer',
    tags: ['codepen', 'frontend', 'css', 'html', 'js']
  },
  {
    id: 'excalidraw-dev',
    name: 'Excalidraw',
    description: 'Virtual whiteboard that gives system diagrams a beautiful, hand-drawn layout.',
    url: 'https://excalidraw.com',
    iconName: 'FileSignature',
    category: 'developer',
    tags: ['excalidraw', 'diagram', 'whiteboard']
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Instantly clean, validate, and format nested JSON trees.',
    url: 'https://jsonformatter.org',
    iconName: 'Braces',
    category: 'developer',
    tags: ['json', 'formatter', 'lint', 'tool']
  },
  {
    id: 'regex101',
    name: 'Regex101',
    description: 'Elite regular expressions tester with visual explanations and debuggers.',
    url: 'https://regex101.com',
    iconName: 'Binary',
    category: 'developer',
    tags: ['regex', 'regex101', 'string', 'match']
  },
  {
    id: 'tinypng',
    name: 'TinyPNG',
    description: 'Smart WebP, PNG, and JPEG compression that preserves transparent channels.',
    url: 'https://tinypng.com',
    iconName: 'Shrink',
    category: 'developer',
    tags: ['tinypng', 'compress', 'image', 'optimize']
  },
  {
    id: 'remove-bg',
    name: 'Remove.bg',
    description: 'Auto-strip photo backgrounds in one click with precision edge models.',
    url: 'https://remove.bg',
    iconName: 'Scissors',
    category: 'developer',
    tags: ['removebg', 'background', 'image', 'edit']
  },

  // ==================== JOB PORTALS ====================
  {
    id: 'naukri',
    name: 'Naukri',
    description: 'India\'s leading career finder and job search aggregator network.',
    url: 'https://naukri.com',
    iconName: 'Briefcase',
    category: 'job',
    tags: ['naukri', 'india', 'apply', 'career']
  },
  {
    id: 'linkedin-jobs',
    name: 'LinkedIn Jobs',
    description: 'Search professional vacancies and build recruitment pathways directly.',
    url: 'https://linkedin.com/jobs',
    iconName: 'Linkedin',
    category: 'job',
    tags: ['linkedin', 'jobs', 'apply', 'career']
  },
  {
    id: 'indeed',
    name: 'Indeed',
    description: 'Worldwide search tool aggregating salary logs, reviews, and active listings.',
    url: 'https://indeed.com',
    iconName: 'Search',
    category: 'job',
    tags: ['indeed', 'global', 'resume', 'apply']
  },
  {
    id: 'internshala',
    name: 'Internshala',
    description: 'India\'s largest training program finder and student internship database.',
    url: 'https://internshala.com',
    iconName: 'GraduationCap',
    category: 'job',
    tags: ['internshala', 'internship', 'student', 'freshers']
  },
  {
    id: 'unstop',
    name: 'Unstop',
    description: 'Compete in hackathons, hiring challenges, and coding competitions directly.',
    url: 'https://unstop.com',
    iconName: 'Trophy',
    category: 'job',
    tags: ['unstop', 'compete', 'hackathon', 'jobs']
  },
  {
    id: 'foundit',
    name: 'Foundit (Monster)',
    description: 'Modern job finder portal customized around personalized AI matching.',
    url: 'https://foundit.in',
    iconName: 'Compass',
    category: 'job',
    tags: ['foundit', 'monster', 'career', 'jobs']
  },
  {
    id: 'wellfound',
    name: 'Wellfound (AngelList)',
    description: 'The ultimate site to find startups hiring top engineering and product talent.',
    url: 'https://wellfound.com',
    iconName: 'Building2',
    category: 'job',
    tags: ['wellfound', 'angellist', 'startup', 'tech']
  },
  {
    id: 'glassdoor',
    name: 'Glassdoor',
    description: 'Anonymized company salaries, culture scores, and active vacancy boards.',
    url: 'https://glassdoor.com',
    iconName: 'MessageSquareText',
    category: 'job',
    tags: ['glassdoor', 'salary', 'reviews']
  },
  {
    id: 'cutshort',
    name: 'Cutshort',
    description: 'Recruiter-direct messaging platform matching India\'s top developers.',
    url: 'https://cutshort.io',
    iconName: 'UserCheck',
    category: 'job',
    tags: ['cutshort', 'india', 'tech', 'recruiting']
  },
  {
    id: 'hirect',
    name: 'Hirect',
    description: 'Chat directly with verified startup founders and hiring managers instantly.',
    url: 'https://hirect.in',
    iconName: 'Smartphone',
    category: 'job',
    tags: ['hirect', 'founders', 'chat', 'direct']
  },
  {
    id: 'hirist',
    name: 'Hirist',
    description: 'Highly customized recruitment listings cataloging premium tech-only roles.',
    url: 'https://hirist.tech',
    iconName: 'Terminal',
    category: 'job',
    tags: ['hirist', 'engineering', 'roles']
  },
  {
    id: 'instahyre',
    name: 'Instahyre',
    description: 'AI-driven recruiter matching targeting top Indian product engineering firms.',
    url: 'https://instahyre.com',
    iconName: 'Zap',
    category: 'job',
    tags: ['instahyre', 'ai', 'recruiting']
  },
  {
    id: 'remoteok',
    name: 'RemoteOK',
    description: 'Global remote job directory mapping telecommuting engineer and designer roles.',
    url: 'https://remoteok.com',
    iconName: 'Globe',
    category: 'job',
    tags: ['remoteok', 'remote', 'global', 'usd']
  },
  {
    id: 'weworkremotely',
    name: 'We Work Remotely',
    description: 'The world\'s most active board for high-paying remote computer engineering jobs.',
    url: 'https://weworkremotely.com',
    iconName: 'Laptop2',
    category: 'job',
    tags: ['weworkremotely', 'remote', 'tech', 'engineering']
  },
  {
    id: 'angellist-jobs',
    name: 'AngelList Talent',
    description: 'High-quality venture capital backed startups recruitment gateway.',
    url: 'https://angel.co',
    iconName: 'Network',
    category: 'job',
    tags: ['angellist', 'talent', 'startups']
  },
  {
    id: 'google-careers',
    name: 'Google Careers',
    description: 'Join Google to build products that solve massive global-scale problems.',
    url: 'https://careers.google.com',
    iconName: 'Chrome',
    category: 'job',
    tags: ['google', 'careers', 'faang', 'tech']
  },
  {
    id: 'microsoft-careers',
    name: 'Microsoft Careers',
    description: 'Help empower every person and organization on the planet to achieve more.',
    url: 'https://careers.microsoft.com',
    iconName: 'Window',
    category: 'job',
    tags: ['microsoft', 'careers', 'azure', 'tech']
  },
  {
    id: 'amazon-jobs',
    name: 'Amazon Jobs',
    description: 'Explore opportunities to build, invent, and pioneer inside AWS and retail.',
    url: 'https://amazon.jobs',
    iconName: 'ShoppingCart',
    category: 'job',
    tags: ['amazon', 'careers', 'aws', 'faang']
  },
  {
    id: 'infosys-careers',
    name: 'Infosys Careers',
    description: 'Global IT consultancy opportunities driving digital enterprise transformation.',
    url: 'https://careers.infosys.com',
    iconName: 'Building',
    category: 'job',
    tags: ['infosys', 'consulting', 'it', 'india']
  },
  {
    id: 'tcs-careers',
    name: 'TCS Careers',
    description: 'Tata Consultancy Services pathways for junior and enterprise engineers.',
    url: 'https://careers.tcs.com',
    iconName: 'Building2',
    category: 'job',
    tags: ['tcs', 'tata', 'it', 'consulting']
  },
  {
    id: 'accenture-careers',
    name: 'Accenture Careers',
    description: 'Work at the intersection of industry expertise and next-gen cloud engineering.',
    url: 'https://accenture.com/careers',
    iconName: 'Network',
    category: 'job',
    tags: ['accenture', 'consulting', 'roles']
  },
  {
    id: 'deloitte-careers',
    name: 'Deloitte Careers',
    description: 'Join Deloitte to consult and implement enterprise security and analytics.',
    url: 'https://deloitte.com/careers',
    iconName: 'Briefcase',
    category: 'job',
    tags: ['deloitte', 'consulting', 'advisory']
  },
  {
    id: 'capgemini-careers',
    name: 'Capgemini Careers',
    description: 'Unleash human energy through tech-driven enterprise strategies.',
    url: 'https://capgemini.com/careers',
    iconName: 'Layers',
    category: 'job',
    tags: ['capgemini', 'it', 'consulting']
  },
  {
    id: 'cognizant-careers',
    name: 'Cognizant Careers',
    description: 'Help modern businesses modernize tech, reimagine processes, and transform.',
    url: 'https://cognizant.com/careers',
    iconName: 'Shuffle',
    category: 'job',
    tags: ['cognizant', 'it', 'engineering']
  },
  {
    id: 'ibm-careers',
    name: 'IBM Careers',
    description: 'Be part of the legendary research lab pushing mainframe, hybrid cloud, and AI.',
    url: 'https://ibm.com/jobs',
    iconName: 'Server',
    category: 'job',
    tags: ['ibm', 'careers', 'redhat']
  },
  {
    id: 'oracle-careers',
    name: 'Oracle Careers',
    description: 'Build enterprise cloud architectures and relational database ecosystems.',
    url: 'https://oracle.com/careers',
    iconName: 'Database',
    category: 'job',
    tags: ['oracle', 'careers', 'java']
  },
  {
    id: 'adobe-careers',
    name: 'Adobe Careers',
    description: 'Create tools that empower the creative community and shape the web.',
    url: 'https://adobe.com/careers',
    iconName: 'PenTool',
    category: 'job',
    tags: ['adobe', 'careers', 'creative']
  },
  {
    id: 'meta-careers',
    name: 'Meta Careers',
    description: 'Connect the world and pioneer immersive social technology architectures.',
    url: 'https://metacareers.com',
    iconName: 'Users',
    category: 'job',
    tags: ['meta', 'facebook', 'careers', 'faang']
  },

  // ==================== LEARNING ====================
  {
    id: 'youtube',
    name: 'YouTube',
    description: 'World\'s largest platform for coding video channels, tutorials, and deep-dives.',
    url: 'https://youtube.com',
    iconName: 'Youtube',
    category: 'learning',
    tags: ['youtube', 'videos', 'tutorials', 'social']
  },
  {
    id: 'freecodecamp',
    name: 'freeCodeCamp',
    description: 'Elite interactive sandbox mapping structured web development pathways.',
    url: 'https://freecodecamp.org',
    iconName: 'Code2',
    category: 'learning',
    tags: ['freecodecamp', 'web', 'tutorials', 'free']
  },
  {
    id: 'geeksforgeeks',
    name: 'GeeksforGeeks',
    description: 'Massive library of algorithm breakdowns, DSA topics, and system design rules.',
    url: 'https://geeksforgeeks.org',
    iconName: 'GraduationCap',
    category: 'learning',
    tags: ['gfg', 'dsa', 'interview', 'algorithms']
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    description: 'The gold standard for interactive DSA interview problem-solving practice.',
    url: 'https://leetcode.com',
    iconName: 'Trophy',
    category: 'learning',
    tags: ['leetcode', 'dsa', 'interview', 'challenges']
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    description: 'Competitive programming contest hub with an active rank and forum system.',
    url: 'https://codeforces.com',
    iconName: 'Award',
    category: 'learning',
    tags: ['codeforces', 'competitive', 'programming', 'dsa']
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    description: 'Practice competitive challenges and test code algorithms in monthly contests.',
    url: 'https://codechef.com',
    iconName: 'ChefHat',
    category: 'learning',
    tags: ['codechef', 'challenges', 'competitive']
  },
  {
    id: 'hackerrank',
    name: 'HackerRank',
    description: 'Skill assessments, coding practices, and recruiter hiring screens.',
    url: 'https://hackerrank.com',
    iconName: 'Hash',
    category: 'learning',
    tags: ['hackerrank', 'assess', 'practice', 'interview']
  },
  {
    id: 'hackerearth',
    name: 'HackerEarth',
    description: 'Developer assessment challenges, competitive hackathons, and practices.',
    url: 'https://hackerearth.com',
    iconName: 'Globe2',
    category: 'learning',
    tags: ['hackerearth', 'hiring', 'contests']
  },
  {
    id: 'exercism',
    name: 'Exercism',
    description: 'Code mentoring and practice in 60+ programming languages for free.',
    url: 'https://exercism.org',
    iconName: 'Lightbulb',
    category: 'learning',
    tags: ['exercism', 'languages', 'mentoring']
  },
  {
    id: 'frontend-mentor',
    name: 'Frontend Mentor',
    description: 'Build real-world layouts with professional Figma design briefs and assets.',
    url: 'https://frontendmentor.io',
    iconName: 'LayoutGrid',
    category: 'learning',
    tags: ['frontend', 'mentor', 'css', 'html', 'figma']
  },
  {
    id: 'roadmap-sh',
    name: 'Roadmap.sh',
    description: 'Comprehensive, interactive pathways and tech selections for careers.',
    url: 'https://roadmap.sh',
    iconName: 'Map',
    category: 'learning',
    tags: ['roadmap', 'guides', 'curriculum', 'career']
  },
  {
    id: 'coursera',
    name: 'Coursera',
    description: 'University-accredited certificates and specialization modules online.',
    url: 'https://coursera.org',
    iconName: 'Bookmark',
    category: 'learning',
    tags: ['coursera', 'degree', 'certify', 'college']
  },
  {
    id: 'udemy',
    name: 'Udemy',
    description: 'Huge library of developer-guided courses covering niche technologies.',
    url: 'https://udemy.com',
    iconName: 'Layers3',
    category: 'learning',
    tags: ['udemy', 'courses', 'skills']
  },
  {
    id: 'edx',
    name: 'edX',
    description: 'Access academic programs from MIT, Harvard, and leading global institutes.',
    url: 'https://edx.org',
    iconName: 'BookMarked',
    category: 'learning',
    tags: ['edx', 'university', 'research']
  },
  {
    id: 'mit-ocw',
    name: 'MIT OpenCourseWare',
    description: 'Complete syllabus and materials of real MIT courses published for free.',
    url: 'https://ocw.mit.edu',
    iconName: 'Milestone',
    category: 'learning',
    tags: ['mit', 'ocw', 'free', 'math', 'cs']
  },
  {
    id: 'harvard-cs50',
    name: 'Harvard CS50',
    description: 'The legendary introduction to computer science, taught by David J. Malan.',
    url: 'https://cs50.harvard.edu',
    iconName: 'Target',
    category: 'learning',
    tags: ['cs50', 'harvard', 'david malan', 'scratch', 'c', 'python']
  },
  {
    id: 'w3schools',
    name: 'W3Schools',
    description: 'Simplest quick-reference tutorials covering standard HTML and code tags.',
    url: 'https://w3schools.com',
    iconName: 'FileQuestion',
    category: 'learning',
    tags: ['w3schools', 'reference', 'html', 'css']
  },
  {
    id: 'javatpoint',
    name: 'JavaTPoint',
    description: 'Detailed textbooks explaining core programming languages and system logs.',
    url: 'https://javatpoint.com',
    iconName: 'FileSpreadsheet',
    category: 'learning',
    tags: ['javatpoint', 'tutorials', 'java', 'sql']
  },
  {
    id: 'mdn-learning',
    name: 'MDN Web Guides',
    description: 'Mozilla developer tutorials teaching frontend principles step-by-step.',
    url: 'https://developer.mozilla.org',
    iconName: 'BookOpen',
    category: 'learning',
    tags: ['mdn', 'mozilla', 'guides']
  },
  {
    id: 'devdocs-learning',
    name: 'DevDocs',
    description: 'Clean, offline-capable API documentation aggregator for every library.',
    url: 'https://devdocs.io',
    iconName: 'SearchCode',
    category: 'learning',
    tags: ['devdocs', 'api', 'reference', 'fast']
  },

  // ==================== PRODUCTIVITY ====================
  {
    id: 'notion',
    name: 'Notion',
    description: 'The ultimate customizable wiki, note-taker, and task organizer.',
    url: 'https://notion.so',
    iconName: 'Book',
    category: 'productivity',
    tags: ['notion', 'notes', 'wiki', 'docs']
  },
  {
    id: 'gdrive',
    name: 'Google Drive',
    description: 'Cloud file repository with team permissions and desktop backups.',
    url: 'https://drive.google.com',
    iconName: 'HardDrive',
    category: 'productivity',
    tags: ['google', 'drive', 'backup', 'files']
  },
  {
    id: 'gdocs',
    name: 'Google Docs',
    description: 'Real-time collaborative word processing drafts and reviews.',
    url: 'https://docs.google.com',
    iconName: 'FileSignature',
    category: 'productivity',
    tags: ['google', 'docs', 'write']
  },
  {
    id: 'gsheets',
    name: 'Google Sheets',
    description: 'Powerful cloud-native spreadsheets equipped with advanced equations.',
    url: 'https://sheets.google.com',
    iconName: 'Grid',
    category: 'productivity',
    tags: ['google', 'sheets', 'excel', 'finance']
  },
  {
    id: 'gcal',
    name: 'Google Calendar',
    description: 'Personal and professional scheduling hub synced with Google Meet.',
    url: 'https://calendar.google.com',
    iconName: 'Calendar',
    category: 'productivity',
    tags: ['google', 'calendar', 'time', 'meetings']
  },
  {
    id: 'gkeep',
    name: 'Google Keep',
    description: 'Lightweight post-it style note keeper for immediate conceptual lists.',
    url: 'https://keep.google.com',
    iconName: 'StickyNote',
    category: 'productivity',
    tags: ['google', 'keep', 'notes', 'fast']
  },
  {
    id: 'todoist',
    name: 'Todoist',
    description: 'The gold standard for custom structured natural-language task lists.',
    url: 'https://todoist.com',
    iconName: 'CheckSquare',
    category: 'productivity',
    tags: ['todoist', 'todo', 'tasks', 'gtd']
  },
  {
    id: 'clickup',
    name: 'ClickUp',
    description: 'All-in-one suite tracking goals, boards, gantt charts, and custom tickets.',
    url: 'https://clickup.com',
    iconName: 'Layers',
    category: 'productivity',
    tags: ['clickup', 'tasks', 'agile', 'kanban']
  },
  {
    id: 'trello',
    name: 'Trello',
    description: 'Simple, fluid drag-and-drop card boards matching basic visual columns.',
    url: 'https://trello.com',
    iconName: 'Trello',
    category: 'productivity',
    tags: ['trello', 'kanban', 'boards']
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Team messaging channels packed with integrations and audio huddles.',
    url: 'https://slack.com',
    iconName: 'Slack',
    category: 'productivity',
    tags: ['slack', 'chat', 'team', 'corp']
  },
  {
    id: 'discord',
    name: 'Discord',
    description: 'Community audio, chat servers, and community group boards.',
    url: 'https://discord.com',
    iconName: 'MessageCircle',
    category: 'productivity',
    tags: ['discord', 'chat', 'voice', 'social']
  },
  {
    id: 'zoom',
    name: 'Zoom',
    description: 'Broadcast-quality HD web calls, room syncs, and transcripts.',
    url: 'https://zoom.us',
    iconName: 'Video',
    category: 'productivity',
    tags: ['zoom', 'call', 'meetings', 'video']
  },
  {
    id: 'canva-prod',
    name: 'Canva',
    description: 'Intuitive graphic assets, slides, and banner creator online.',
    url: 'https://canva.com',
    iconName: 'Palette',
    category: 'productivity',
    tags: ['canva', 'design', 'socials']
  },
  {
    id: 'excalidraw-prod',
    name: 'Excalidraw Whiteboard',
    description: 'Collaborative sketch pad useful for engineering and layout wireframes.',
    url: 'https://excalidraw.com',
    iconName: 'PenTool',
    category: 'productivity',
    tags: ['excalidraw', 'whiteboard', 'diagram']
  },
  {
    id: 'whimsical',
    name: 'Whimsical',
    description: 'Speedy system architecture mapper, mindmaps, and sticky notes.',
    url: 'https://whimsical.com',
    iconName: 'GitFork',
    category: 'productivity',
    tags: ['whimsical', 'diagram', 'mindmap']
  },
  {
    id: 'figjam',
    name: 'FigJam',
    description: 'Figma\'s virtual whiteboard engineered for quick brainstorming loops.',
    url: 'https://figma.com/figjam',
    iconName: 'Smile',
    category: 'productivity',
    tags: ['figjam', 'figma', 'whiteboard', 'brainstorm']
  },

  // ==================== SOCIALS ====================
  {
    id: 'github-social',
    name: 'GitHub Social',
    description: 'Keep track of developer code patterns and trending repository histories.',
    url: 'https://github.com',
    iconName: 'Github',
    category: 'social',
    tags: ['github', 'social', 'dev']
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    description: 'The world\'s leading professional community to network and publish achievements.',
    url: 'https://linkedin.com',
    iconName: 'Linkedin',
    category: 'social',
    tags: ['linkedin', 'corporate', 'network']
  },
  {
    id: 'twitter',
    name: 'Twitter / X',
    description: 'Real-time social discussions and developer feeds regarding tech and design.',
    url: 'https://twitter.com',
    iconName: 'Twitter',
    category: 'social',
    tags: ['twitter', 'x', 'social', 'news']
  },
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'Visual storytelling platform matching photography and everyday experiences.',
    url: 'https://instagram.com',
    iconName: 'Instagram',
    category: 'social',
    tags: ['instagram', 'photos', 'stories']
  },
  {
    id: 'youtube-social',
    name: 'YouTube Feed',
    description: 'Stream global tech conferences, reviews, and community podcasts.',
    url: 'https://youtube.com',
    iconName: 'Youtube',
    category: 'social',
    tags: ['youtube', 'video', 'feed']
  },
  {
    id: 'reddit',
    name: 'Reddit',
    description: 'Subreddit communities cataloging design patterns, queries, and breaking news.',
    url: 'https://reddit.com',
    iconName: 'MessageSquareDashed',
    category: 'social',
    tags: ['reddit', 'subreddits', 'forums']
  },
  {
    id: 'medium',
    name: 'Medium',
    description: 'In-depth, user-written tech logs, diaries, and tutorial publications.',
    url: 'https://medium.com',
    iconName: 'BookOpen',
    category: 'social',
    tags: ['medium', 'blog', 'writing']
  },
  {
    id: 'hashnode',
    name: 'Hashnode',
    description: 'Premium personal developer blog publisher, built for the community.',
    url: 'https://hashnode.com',
    iconName: 'Hash',
    category: 'social',
    tags: ['hashnode', 'blog', 'dev']
  },
  {
    id: 'devto',
    name: 'Dev.to',
    description: 'Warm developer social network sharing helpful notes and system breakdowns.',
    url: 'https://dev.to',
    iconName: 'Code',
    category: 'social',
    tags: ['devto', 'blog', 'dev', 'social']
  }
];

export const QUOTES: Quote[] = [
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "Design is not just what it looks like and feels like. Design is how it works.", author: "Steve Jobs" },
  { text: "Make it simple, but significant.", author: "Don Draper" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Excellence is not a skill. It is an attitude.", author: "Ralph Marston" },
  { text: "The details are not the details. They make the design.", author: "Charles Eames" },
  { text: "Before software can be reusable it first has to be usable.", author: "Ralph Johnson" }
];

export const WEATHER_MOCKS = [
  { temp: 24, condition: "Mostly Sunny", icon: "Sun", location: "New Delhi, IN" },
  { temp: 21, condition: "Clear Sky", icon: "Moon", location: "Bangalore, IN" },
  { temp: 28, condition: "Partly Cloudy", icon: "CloudSun", location: "Mumbai, IN" },
  { temp: 18, condition: "Cool Breeze", icon: "CloudRain", location: "San Francisco, US" },
  { temp: 15, condition: "Light Rain", icon: "CloudDrizzle", location: "London, UK" },
  { temp: 26, condition: "Haze", icon: "CloudFog", location: "Gurugram, IN" }
];
