# COBOL2Now

AI-powered COBOL modernization consulting firm. Modernize legacy COBOL mainframe systems for mid-size banks, insurers, and enterprises.

## Quick Start

```bash
cd cobol2now
pnpm install
pnpm dev        # Start website dev server
pnpm build      # Build all packages
pnpm lint       # Lint all packages
pnpm test       # Run all tests
```

## Directory Structure

```
cobol2now/
├── website/          # Landing page (React + Tailwind + Vite)
├── services/         # Internal service delivery tooling
│   ├── health-check/     # Free COBOL Health Check analyzer
│   ├── migration-engine/ # Migration scaffolding and templates
│   └── doc-generator/    # Auto-documentation from COBOL analysis
├── outbound/         # Sales and outreach automation
├── content/          # Marketing content (blog, case studies, social)
├── decks/            # Pitch decks, proposals, one-pagers
├── contracts/        # SOW templates, MSAs, NDAs
├── skills/           # Paperclip agent skills
└── docs/             # Internal company documentation
```

## Tech Stack

- **Runtime**: Node.js 20+, pnpm
- **Frontend**: React, Tailwind CSS v4, Vite
- **Language**: TypeScript (strict mode)
- **Linting**: ESLint 9+ (flat config) + Prettier

## Environment Variables

Copy `.env.example` to `.env` and fill in the required values. See the file for details.
