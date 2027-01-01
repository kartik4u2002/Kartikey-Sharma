export const PROJECTS = [
  {
    id: 'incidentiq-assistant',
    title: 'IncidentIQ — Enterprise Incident Investigation Assistant',
    description:
      'AI-powered enterprise incident investigation assistant integrating Jira tickets, application logs, and runbooks using Hybrid RAG, a 15-node LangGraph workflow, three MCP servers, and evidence-backed citations.',
    technologies: [
      'Python',
      'FastAPI',
      'LangGraph',
      'MCP',
      'PostgreSQL (pgvector)',
      'React',
    ],
    image: '/assets/projects/incidentiq.svg',
    imageAlt:
      'Architecture diagram for IncidentIQ showing Jira, logs, and runbook MCP servers feeding a 15-node LangGraph workflow and cited RCA report',
    iconKey: 'layers',
    githubUrl: 'https://github.com/kartik4u2002/Incidence-Lab',
    liveUrl: null,
  },
  {
    id: 'embedded-device-middleware',
    title: 'Embedded Device Abstraction & Management Middleware',
    description:
      'Multi-threaded Embedded Linux user-space middleware daemon in C11 featuring libudev/epoll device discovery, IIO/V4L2/TTY adapters, SQLite WAL persistence, a FastAPI gateway, and a React dashboard.',
    technologies: [
      'C (C11)',
      'Embedded Linux',
      'FastAPI',
      'SQLite',
      'React',
      'Linux Kernel',
    ],
    image: '/assets/projects/embedded-middleware.svg',
    imageAlt:
      'Architecture diagram for Embedded Device Abstraction Middleware showing Linux drivers, C11 edm-daemon, UDS IPC, FastAPI gateway, and React dashboard',
    iconKey: 'cpu',
    githubUrl: 'https://github.com/kartik4u2002/Embedded-Device-Abstraction-Middleware',
    liveUrl: null,
  },
  {
    id: 'nlp-quiz-generation',
    title: 'Real-Time NLP Quiz Generation Platform',
    description:
      'Microservices platform that ingests live news articles and generates multiple-choice quizzes via an asynchronous NLP pipeline (spaCy, BERT, T5), FastAPI, Celery/Redis, Django auth, and Next.js.',
    technologies: [
      'Python',
      'FastAPI',
      'Django',
      'Next.js',
      'Celery & Redis',
      'MongoDB',
    ],
    image: '/assets/projects/nlp-quiz.svg',
    imageAlt:
      'Architecture diagram for Real-Time NLP Quiz Generation Platform showing FastAPI news ingestion, Celery NLP pipeline, MongoDB, Django, and Next.js',
    iconKey: 'brain',
    githubUrl: 'https://github.com/kartik4u2002/QuizApp',
    liveUrl: null,
  },
  {
    id: 'wedora-digital-invitation',
    title: 'Wedora — Digital Wedding Invitation Platform',
    description:
      'Web-based digital wedding invitation platform enabling users to create, customize, and publish personalized invitations with shareable slug-based public URLs and RSVP management.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Backend APIs', 'AWS Amplify'],
    image: '/assets/projects/wedding-platform.svg',
    imageAlt:
      'Architecture diagram for Wedora Digital Wedding Invitation Platform featuring custom shareable URLs, RSVP tracker, and backend APIs',
    iconKey: 'calendar',
    githubUrl: null,
    liveUrl: 'https://digital-invitation.amplify.app/',
  },
];
