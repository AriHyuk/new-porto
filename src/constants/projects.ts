import { Project } from '@/types';

export const projectsData: Project[] = [
  {
    id: 'project-3',
    slug: 'diklat-bsn',
    title: 'Portal Diklat BSN',
    description:
      'Independently revamped and launched the official National Standardization Agency (BSN) Training Service Portal (Pusbang SDM SPK)—a national platform that had been stalled for 2 years—taking ownership in October 2026 through Public Go-Live on December 15, 2026.',
    summary:
      'Solo revamp and public go-live of the National Standardization Agency (BSN) training portal—cutting initial bundle by 97% (4.64 MB → 108 KB), hardening OWASP security, and delivering 380+ automated tests.',
    challenge:
      'Reviving a 2-year stalled national government training platform solo under tight go-live deadlines while resolving a 4.64 MB frontend bundle bottleneck, slow database queries, and strict penetration testing / OWASP security findings.',
    contribution:
      'Led end-to-end engineering solo from October to Public Go-Live on December 15, 2026: slashed initial frontend bundle by 97% (4.64 MB → 108 KB) via Vite/Rollup code-splitting and optimized database queries to <15 ms with MySQL & Redis caching; hardened production security against OWASP & pentest findings (RBAC/IDOR isolation, HTML sanitization, SSRF protection, private storage for sensitive records/signatures, and rate limiting); built 380+ PHPUnit tests, Playwright E2E coverage, Google Sheets test case tracking, Postman API collections, PRD, ADRs, deployment runbooks, and user guides.',
    key_features: [
      '97% Bundle Reduction (4.64 MB → 108 KB via Vite/Rollup)',
      'Sub-15 ms Database Queries & Redis Caching',
      'OWASP & Pentest Hardening (RBAC/IDOR, SSRF, Rate Limiting)',
      'Private Storage for Sensitive Data & Digital Signatures',
      '380+ PHPUnit Tests and Playwright E2E Coverage',
      'Full Engineering Docs (Postman, PRD, ADR, Runbook, QA Sheets)',
    ],
    category: 'Fullstack',
    image_url: '/projects/diklat-bsn.webp',
    tech_stack: ['Laravel', 'React', 'MySQL', 'Redis', 'Vite', 'TailwindCSS', 'PHPUnit', 'Playwright'],
    demo_url: 'https://diklat.bsn.go.id/',
    repo_url: null,
    sort_order: 1,
    engineering_artifacts: {
      summary_note:
        'Representative excerpts below are anonymized to protect institutional privacy and internal infrastructure. Full redacted walkthroughs are available during technical interviews.',
      artifact_badges: [
        '380+ PHPUnit Tests',
        'Playwright E2E',
        'UAT Test Matrix',
        'PRDs & ADRs',
        'Postman Collection',
        'Deployment Runbook',
      ],
      adrs: [
        {
          code: 'ADR-01',
          title: 'Route-Level Code Splitting & Manual Vendor Chunking',
          context:
            'Initial SPA bundle reached 4.64 MB, causing slow initial loads on public mobile connections.',
          decision:
            'Split heavy admin editors, charting, and PDF modules behind lazy route boundaries with Rollup manualChunks.',
          tradeoff:
            'Slightly more chunk requests on first admin navigation, in exchange for a 97% smaller initial bundle (108 KB).',
        },
        {
          code: 'ADR-02',
          title: 'Private Storage Proxy for Sensitive Records & Signatures',
          context:
            'Participant documents and instructor signatures needed strict access boundaries rather than direct web-accessible URLs.',
          decision:
            'Moved sensitive files to private disk storage served only through authenticated, role-verified streaming controllers.',
          tradeoff:
            'Adds minor application-layer streaming overhead per download, offset by strict RBAC isolation and zero direct URL exposure.',
        },
      ],
      test_cases: [
        {
          id: 'TC-AUTH-01',
          area: 'RBAC & Isolation',
          scenario:
            "Non-admin account attempts to access restricted management endpoints or another participant's record",
          expected: 'Request blocked with HTTP 403 and no private payload exposed',
          layer: 'PHPUnit',
        },
        {
          id: 'TC-FILE-01',
          area: 'Private Storage',
          scenario:
            'Unauthenticated client requests sensitive participant document or digital signature asset',
          expected: 'Direct public access denied; served only via authorized protected route',
          layer: 'PHPUnit',
        },
        {
          id: 'TC-EXAM-01',
          area: 'Assessment Engine',
          scenario:
            'Participant submits objective & essay exam within configured schedule window and weight total',
          expected:
            'Score computed accurately, attempt locked, and instructor review queue updated',
          layer: 'PHPUnit',
        },
        {
          id: 'TC-CERT-01',
          area: 'Survey Gate',
          scenario:
            'Participant attempts to download completion certificate before completing mandatory evaluation survey',
          expected:
            'Download blocked until survey is submitted, then unlocked automatically',
          layer: 'Playwright',
        },
        {
          id: 'TC-PERF-01',
          area: 'Bundle & Load',
          scenario:
            'Cold page load on public training catalog after Vite/Rollup chunk splitting',
          expected:
            'Initial JS payload stays near ~108 KB while heavy admin modules load on demand',
          layer: 'UAT',
        },
      ],
    },
    created_at: '2026-12-15T00:00:00.000Z',
  },
  {
    id: 'project-4',
    slug: 'sijafung-bsn',
    title: 'SiJafung BSN',
    description:
      'Official National Standardization Agency (BSN) Functional Position Information System (Sistem Informasi Jabatan Fungsional Bidang Standardisasi & Penilaian Kesesuaian) for managing Analis Standardisasi and Metrolog data, dissemination, activities, and public satisfaction ratings.',
    summary:
      'National Functional Position Information System (BSN)—contributed backend MinIO/S3 media streaming proxy, PHPUnit feature tests, admin view fixes, Pusdatin deployment guide, and supporting technical documentation.',
    challenge:
      'Serving private documents and media from internal MinIO/S3 object storage safely through the application layer without exposing internal storage endpoints, while keeping production deployments and handovers reproducible for Pusdatin infrastructure.',
    contribution:
      'Contributed to core SIJAFUNG modules before handover: built the backend MinIO/S3 media and document streaming proxy with storage health diagnostics, wrote PHPUnit feature tests for stream and download endpoints, fixed admin section view components, and authored the Pusdatin deployment guide alongside supporting technical documentation.',
    key_features: [
      'Backend Media & Document Streaming Proxy (MinIO / S3)',
      'PHPUnit Feature Tests for Stream & Download Endpoints',
      'Storage Health Diagnostics & Production Endpoint Hardening',
      'Admin Section View Fixes & Functional Position Portal',
      'Pusdatin Deployment Guide & Technical Documentation',
    ],
    category: 'Fullstack',
    image_url: '/projects/sijafung-bsn.webp',
    tech_stack: ['Laravel', 'PHP', 'MySQL', 'TailwindCSS', 'Vite', 'PHPUnit'],
    demo_url: 'https://sijafung.bsn.go.id/',
    repo_url: null,
    sort_order: 2,
    engineering_artifacts: {
      summary_note:
        'Excerpts are anonymized to protect institutional infrastructure and storage configuration. Redacted technical documentation samples are available during interviews.',
      artifact_badges: [
        'PHPUnit Feature Tests',
        'MinIO/S3 Stream Proxy',
        'Pusdatin Deployment Guide',
        'Technical Docs',
      ],
      adrs: [
        {
          code: 'ADR-01',
          title: 'Application-Layer Media & Document Streaming Proxy',
          context:
            'Internal MinIO/S3 object storage could not be exposed directly to public browsers under institutional network boundaries.',
          decision:
            'Implemented dedicated Laravel stream and download proxy endpoints backed by Flysystem S3 with PHPUnit feature coverage.',
          tradeoff:
            'Application tier handles media streaming I/O, while internal storage stays isolated behind the firewall with consistent headers.',
        },
      ],
      test_cases: [
        {
          id: 'TC-STRM-01',
          area: 'Media Proxy',
          scenario:
            'Browser requests published document or image stored in internal object storage',
          expected:
            'Backend streams asset with valid Content-Type headers without exposing internal bucket host',
          layer: 'PHPUnit',
        },
        {
          id: 'TC-STRM-02',
          area: 'Download Safety',
          scenario:
            'Client requests missing object key or malformed path segment on media endpoint',
          expected:
            'Sanitized HTTP 404/400 response returned with zero internal storage error trace',
          layer: 'PHPUnit',
        },
        {
          id: 'TC-HLTH-01',
          area: 'Production Readiness',
          scenario:
            'Temporary diagnostic views and probe routes audited prior to production handover',
          expected:
            'Only hardened production stream and download routes remain active',
          layer: 'UAT',
        },
        {
          id: 'TC-OPS-01',
          area: 'Deployment Handover',
          scenario:
            'Infrastructure team provisions Laravel app and S3/MinIO environment following deployment guide',
          expected:
            'Fresh environment boots with verified storage connectivity and clean admin section views',
          layer: 'UAT',
        },
      ],
    },
    created_at: '2026-11-13T00:00:00.000Z',
  },
  {
    id: 'project-1',
    slug: 'labshare-unpam',
    title: 'LabShare UNPAM',
    description: 'My undergraduate thesis at Universitas Pamulang, built in collaboration with the Islamic Economics study program. Each vendor can manage their own catalog, and buyers can pay in installments.',
    summary: 'A Laravel and React multi-vendor campus marketplace with installment payments.',
    challenge: 'Giving each vendor independent control of their products while supporting installment purchases in one marketplace.',
    contribution: 'Designed and built robust backend REST APIs using Laravel, and integrated them seamlessly with a React frontend.',
    key_features: ['REST API Integration', 'Vendor Inventory', 'Installment Payments', 'Responsive Design'],
    category: 'Fullstack',
    image_url: '/projects/labshare.webp',
    tech_stack: ['Laravel', 'React', 'MySQL', 'TailwindCSS'],
    demo_url: 'https://labshare.unpam.ac.id/',
    repo_url: null,
    sort_order: 3,
    created_at: '2025-06-15T00:00:00.000Z',
  },
  {
    id: 'project-2',
    slug: 'fajar-putra-cikande',
    title: 'Fajar Putra Cikande',
    description: 'A custom CMS-driven corporate website and recruitment portal for PT Fajar Putra Cikande, a trusted business outsourcing partner since 2019.',
    summary: 'Developed a high-performance corporate website and outsourcing portal for PT Fajar Putra Cikande.',
    challenge: 'Creating a highly responsive design with seamless asset loading and premium animations while maintaining fast performance.',
    contribution: 'Worked in a three-person internship team. Delivered and tested my assigned modules from database schema and backend logic through to the user interface.',
    key_features: ['Headless CMS', 'Next.js SSR', 'Responsive Design', 'Interactive Gallery', 'Partner Showcase'],
    category: 'Fullstack',
    image_url: '/projects/fpc.webp',
    tech_stack: ['Next.js', 'TypeScript', 'Framer Motion', 'TailwindCSS'],
    demo_url: 'https://www.fajarputracikande.co.id/',
    repo_url: null,
    sort_order: 4,
    created_at: '2025-08-01T00:00:00.000Z',
  },
];

export interface PersonalProject {
  title: string;
  category: string;
  accentColor: string;
  description: string;
  tags: string[];
  url?: string;
  demoUrl?: string;
}

export const personalProjects: PersonalProject[] = [
  {
    title: 'Researcher AI',
    category: 'AI & Cloud',
    accentColor: '#2B5CE6',
    description: 'A research assistant that extracts new keywords from papers. Reviewer, writer and validator agents run on Vertex AI. I migrated the Streamlit interface to React and FastAPI and deployed it with Docker.',
    tags: ['Vertex AI', 'React', 'FastAPI', 'Docker'],
  },
  {
    title: 'go-finance',
    category: 'Backend',
    accentColor: '#00ADD8',
    description: 'A personal finance app built with Go and Gin for tracking balances, top-ups and transfers.',
    tags: ['Go', 'Gin', 'REST API'],
    url: 'https://github.com/AriHyuk/go-finance',
  },
  {
    title: 'Smart Tourism App',
    category: 'Mobile',
    accentColor: '#8B5CF6',
    description: 'A Kotlin app that lets international visitors explore destinations through photos and maps.',
    tags: ['Kotlin', 'Android', 'Maps'],
    url: 'https://github.com/AriHyuk/Smart-TourismAPP',
  },
  {
    title: 'CronPay',
    category: 'Mobile',
    accentColor: '#10B981',
    description: 'A Kotlin bill and subscription tracker for students living away from home.',
    tags: ['Kotlin', 'Android'],
  },
  {
    title: 'Speaksy',
    category: 'Accessibility',
    accentColor: '#FF4D00',
    description: 'Speech practice for children with special needs. Built with React and the Web Speech API, it uses Levenshtein distance to compare a spoken response with a target word.',
    tags: ['React', 'Web Speech API', 'Levenshtein'],
    demoUrl: 'https://gotalk-app.vercel.app/',
  },
];
