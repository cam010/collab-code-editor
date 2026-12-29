# CollabCode — Current Project State

> **Purpose:** Compact, frequently updated context for AI.
> Useful for when I want to come back to the project after a period of time, and for generating READMEs automatically
> This file records the current implementation state only.
> The full project specification contains the broader goals and roadmap.

---

## Project

**Name:** CollabCode

**Description:**  
A browser-based collaborative code editor/mini-IDE intended to let multiple users edit the same codebase simultaneously in real time.

**Primary goal:**  
Build a technically substantial CS portfolio project suitable for software engineering internship/placement applications.

**Current status:**  
Phase 2 persistence foundation is implemented and verified. Frontend REST integration has been implemented for persisted file loading, creation, language updates, and debounced content autosave; rename/delete UI and final end-to-end regression remain. Authentication credential endpoints are now implemented and manually tested: registration and login validate credentials and use bcrypt password hashing. Persistent session/JWT handling, authentication middleware, logout, protected routes, workspace ownership/permissions, and frontend auth integration remain to be implemented.

---

## Current Phase

**Phase:** 3 — Authentication Foundation  
**Status:** In progress.

### Current milestone

Implement and verify authentication endpoints and then establish a secure persistent session flow.

### Authentication implemented

- [x] PostgreSQL `users` migration added (`002_create_users.ts`)
- [x] `UserTable` included in Kysely database typing
- [x] User repository functions for username lookup, email lookup, and creation
- [x] Registration service with input validation
- [x] Email normalization (trim and lowercase)
- [x] Password hashing with `bcryptjs` (cost factor 12)
- [x] Bcrypt password length limit validated in UTF-8 bytes (maximum 72 bytes)
- [x] Login service verifies password hashes
- [x] Registration and login controllers implemented with controlled HTTP responses
- [x] Auth routes registered under `/api/auth`
- [x] `POST /api/auth/register` tested
- [x] `POST /api/auth/login` tested

### Authentication remaining

- [ ] Decide and implement session strategy (JWT in HttpOnly cookie is a proposed approach, not yet implemented)
- [ ] Implement session/token issuance and validation
- [ ] Implement authentication middleware
- [ ] Implement logout/session invalidation as appropriate to chosen strategy
- [ ] Protect workspace/file routes
- [ ] Associate workspaces with users and enforce server-side access permissions
- [ ] Connect login/register frontend pages to backend
- [ ] Verify authentication flows end-to-end

### Persistence milestone status

Backend workspace/file persistence is complete and verified. Frontend integration currently includes GET/POST/PATCH autosave paths; frontend rename/delete integration and final end-to-end checks remain.

---

## Technology Decisions

These are currently agreed unless explicitly changed.

### Frontend
- TypeScript
- React
- Next.js
- Monaco Editor

### Backend
- Node.js
- TypeScript
- Express
- REST API
- Routes → controllers → services → repositories architecture

### Database
- PostgreSQL
- Kysely query builder
- Repository layer isolates database access from application logic

### Authentication
- `bcryptjs` for password hashing
- JWT/cookie session approach is not yet implemented or finalized

### Real-time collaboration
- Yjs / CRDT
- WebSocket transport

### Infrastructure
- Docker
- GitHub Actions / CI/CD

### Optional later infrastructure
- Redis

---

## Target Architecture

```text
Browser
  |
  | HTTP / WebSocket
  v
Next.js / React frontend
  |
  v
Express API + WebSocket Server (planned)
  |
  +--> PostgreSQL
  |
  +--> Redis (later, if required)
  |
  +--> Sandboxed Code Runner (planned)
```

Current frontend routes and structure:
- `/` redirects to `/login`
- `/login` contains the login UI
- `/workspaces` is the workspace/dashboard UI
- `/editorPage` contains the editor UI
- Editor-exclusive components are colocated in `app/editorPage/Components/`

The editor currently maintains file collection and selected-file state, uses Monaco for editing, and calls the REST API through a frontend API client.

---

## Implemented Features

### Phase 1 — Basic Editor
- [x] Next.js / React frontend
- [x] TypeScript
- [x] Basic application layout
- [x] Navbar and Menubar
- [x] Monaco Editor integration
- [x] Controlled Monaco editor value
- [x] Language selector and per-file language state
- [x] Shared `Language` type and `EditorFile` type
- [x] File Explorer UI
- [x] File selection/switching and selected-file highlighting
- [x] File creation
- [x] File content preservation when switching files
- [x] Language selector updates selected file
- [x] Login and workspace/dashboard UI created (backend integration pending)

### Phase 2 — Backend and Persistence
- [x] Node.js + TypeScript backend
- [x] Express configured with ES modules
- [x] `GET /health`
- [x] Route/controller/service separation
- [x] PostgreSQL and Kysely configured
- [x] Migration runner implemented
- [x] `workspaces` and `files` schema migrated
- [x] Workspace/file repository layers implemented
- [x] Workspace REST endpoints implemented
- [x] File CRUD REST endpoints implemented
- [x] UUID validation and controlled `400`/`404` responses
- [x] Per-workspace filename uniqueness; duplicate create/rename collisions return `409 Conflict`
- [x] Cascade deletion and `updated_at` triggers verified
- [x] Postman REST regression collection passed
- [x] Persistence verified across backend restarts
- [x] Frontend API client added (`apps/web/app/lib/fileApi.ts`)
- [x] Frontend loads persisted files through GET
- [x] Frontend creation persists through POST
- [x] Language changes persist through PATCH
- [x] Debounced editor content autosave persists through PATCH
- [ ] Frontend rename and delete integration
- [ ] Final frontend/backend restart regression verification

### Phase 3 — Authentication
- [x] Users migration and Kysely type
- [x] Auth repository/service/controller/routes
- [x] Registration and login credential API endpoints
- [x] Password hashing and verification with bcryptjs
- [x] Registration/login manually tested
- [ ] Persistent sessions/JWT and cookies
- [ ] Auth middleware and protected routes
- [ ] Workspace ownership and authorization
- [ ] Frontend auth API integration

---

## Planned Features

### MVP
- [x] Monaco code editor
- [x] File creation/editing
- [x] Backend file persistence
- [ ] Complete frontend file rename/delete integration
- [ ] Persistent authentication/session handling
- [ ] Workspace ownership and members/permissions
- [ ] WebSocket communication
- [ ] Real-time collaborative editing
- [ ] CRDT-based synchronisation
- [ ] Remote cursors
- [ ] User presence
- [ ] Reconnection handling
- [ ] Basic code execution

### Advanced
- [ ] Version history
- [ ] Offline editing
- [ ] Multi-file project structure
- [ ] Browser terminal
- [ ] Redis Pub/Sub
- [ ] Horizontal WebSocket scaling
- [ ] AI coding assistant
- [ ] Advanced monitoring/observability

---

## Current Repository Structure

Known structure (some generated/config files omitted):

```text
apps/web/
└── app/
    ├── page.tsx                 # Redirects to /login
    ├── login/
    │   └── page.tsx
    ├── workspaces/
    │   └── page.tsx
    ├── editorPage/
    │   ├── page.tsx
    │   └── Components/          # Editor-only components
    ├── lib/
    │   └── fileApi.ts
    ├── types/
    │   └── codeEditor.ts
    ├── globals.css
    └── layout.tsx

server/
└── src/
    ├── app.ts
    ├── index.ts
    ├── routes/
    │   ├── workspaceRoutes.ts
    │   └── authRoutes.ts
    ├── controllers/
    │   ├── workspaceController.ts
    │   ├── fileController.ts
    │   └── authController.ts
    ├── services/
    │   ├── workspaceService.ts
    │   ├── fileService.ts
    │   └── authService.ts
    ├── repositories/
    │   ├── workspaceRepository.ts
    │   ├── fileRepository.ts
    │   └── authRepository.ts
    └── db/
        ├── database.ts
        ├── types.ts
        ├── migrate.ts
        └── migrations/
            ├── 001_initial_schema.ts
            └── 002_create_users.ts
```

---

## Current Database

PostgreSQL is connected through Kysely. Migrations `001_initial_schema` and `002_create_users` are implemented.

Implemented tables:

```text
workspaces
- id UUID PRIMARY KEY (generated by application)
- name VARCHAR(255) NOT NULL
- created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
- updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()

files
- id UUID PRIMARY KEY (generated by application)
- workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE
- name VARCHAR(255) NOT NULL
- language VARCHAR(50) NOT NULL DEFAULT 'text'
- content TEXT NOT NULL DEFAULT ''
- created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
- updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
- UNIQUE(workspace_id, name)

users
- id UUID PRIMARY KEY
- username (unique)
- email (unique)
- password_hash VARCHAR
- created_at / updated_at timestamps
```

The precise users column lengths/types should be checked against migration `002_create_users.ts` if needed. A reusable PostgreSQL `set_updated_at()` trigger function maintains timestamps on the workspace/file tables; the users migration relies on that existing function.

**Not implemented yet:** workspace-user association, workspace members table, sessions table.

---

## Authentication API

Mounted under `/api/auth`:

- `POST /api/auth/register` — creates a user after validation and password hashing; returns safe user fields.
- `POST /api/auth/login` — validates email/password and returns safe user fields.

Credentials endpoints have been manually tested. These endpoints currently verify credentials but do not establish a persistent authenticated session. Do not assume JWTs, cookies, logout, auth middleware, or protected routes exist yet.

---

## Current WebSocket Design

Not implemented.

The planned system will use WebSockets for real-time communication. Conceptual message types may include `join_document`, `edit`, `cursor_update`, `document_state`, `remote_edit`, and `presence_update`. Exact protocol is not final; do not assume message fields/types have been implemented.

---

## Collaboration Design

### Planned approach
Use **Yjs/CRDT** for the main implementation.

### Important principle
Do not implement collaboration by repeatedly sending the entire document and replacing the local copy. Concurrent edits must not silently overwrite one another.

An independently implemented simplified CRDT/OT algorithm may be considered later for learning/interview discussion.

---

## Security Requirements

### Passwords and authentication
- Passwords must be securely hashed; bcryptjs hashing/verification is implemented for the credential endpoints.
- Protected resources must require authentication once session handling and middleware are implemented.
- Workspace permissions must be checked server-side.
- Never trust client-provided user IDs or roles.
- Do not expose password hashes in API responses.

### Code execution
Never execute arbitrary user code directly inside the main backend process. Future execution should use an isolated sandbox/container with CPU/memory limits, timeout, restricted filesystem, and restricted/no network access.

### WebSockets
Validate incoming messages, authenticate connections, authorise document/workspace access, and handle malformed/malicious messages safely.

---

## Testing Goals

A Postman development/regression collection has been used for the implemented workspace/file REST API. Authentication registration and login endpoints have been manually tested. Formal automated unit/integration tests have not started.

Eventually include:
- Unit tests: authentication, permissions, file operations, collaboration logic, protocol validation
- Integration tests: API + database, WebSocket communication, persistence
- Collaboration tests: concurrent inserts/deletes, late joins, reconnects, delayed/duplicate/malformed messages, unauthorised access

Important synchronisation invariant:

```text
final_state(client_A) == final_state(client_B) == final_state(client_C)
```

after synchronisation.

---

## Deployment

Not implemented. Planned components include frontend, backend/API/WebSocket server, PostgreSQL, optional Redis, and isolated code execution infrastructure. Docker and CI/CD should be introduced when useful.

---

## Known Unresolved Decisions

These are intentionally NOT final:
- Authentication/session strategy (JWT in HttpOnly cookie is a proposal only)
- Workspace ownership/membership and permissions schema
- Exact WebSocket protocol
- Exact Yjs persistence strategy
- Deployment provider
- Redis architecture
- Code execution implementation
- Whether to use a monorepo
- Exact UI design

Do not present these as settled decisions.

---

## Recent Changes

### Authentication credential endpoints — current update
- Added users migration `002_create_users.ts` with UUID user ID, unique username/email, password hash, and timestamps.
- Added `UserTable` to Kysely `Database` typing.
- Added auth repository operations for user lookup and creation.
- Implemented registration/login service logic: input validation, email normalization, bcryptjs password hashing (cost factor 12), password verification, and safe user return values.
- Added `authController.ts` with controlled status handling for validation, duplicate registration, invalid credentials, and generic server errors.
- Added `authRoutes.ts` with `/register` and `/login`.
- Mounted auth routes in `app.ts` under `/api/auth`.
- Registration and login credential endpoints were manually tested.
- Session/token issuance, cookie handling, logout, auth middleware, route protection, workspace authorization, and frontend API integration remain outstanding.

### Frontend route/layout reorganisation — current update
- Root `app/page.tsx` redirects to `/login`.
- Login page is under `app/login/page.tsx`.
- Workspace/dashboard page is under `app/workspaces/page.tsx`.
- Editor page is under `app/editorPage/page.tsx`.
- Editor-specific components are colocated in `app/editorPage/Components/`.

### Persistence integration — previous update
- Backend PostgreSQL workspace/file persistence and REST regression verification completed.
- Frontend GET loading, POST creation, PATCH language updates, and debounced PATCH content autosave are integrated.
- Rename/delete UI and final end-to-end persistence verification remain.

---

## Current Task

**Continue authentication implementation after credential endpoint testing.**

Suggested immediate sequence:
1. Implement persistent authentication/session strategy (JWT in HttpOnly cookie is a candidate; confirm before treating as settled).
2. Add authentication middleware and logout/session handling appropriate to the strategy.
3. Protect workspace/file routes and enforce access checks.
4. Add user ownership/association to workspaces and define permission checks.
5. Connect the login and registration UI to the backend API.
6. Verify the full authentication flow end-to-end.

Persistence follow-up tasks still outstanding:
- Add frontend rename/delete interactions and connect them to PATCH/DELETE.
- Handle duplicate filename `409 Conflict` responses gracefully in the frontend.
- Verify persistence across page refreshes and backend restarts.
- Replace the temporary development workspace ID approach when real workspace handling is introduced.

---

## Known Bugs

- An intermittent Next.js/Turbopack development chunk-loading error has been observed. Root cause has not been established; core functionality has continued to work.

---

## Implementation Notes

- Do not mutate `file.content` directly; update the React `files` state immutably.
- `files` and `selectedFileId` in the editor page remain the current editor state source of truth.
- Frontend REST calls are separated into `apps/web/app/lib/fileApi.ts`; File Explorer is a UI component rather than owning persistence.
- Frontend workspace selection is not implemented yet; a temporary `NEXT_PUBLIC_DEV_WORKSPACE_ID` is used for development API calls.
- Frontend uses `NEXT_PUBLIC_API_URL` for backend base URL.
- Development CORS is configured for the frontend; production should restrict allowed origins.
- Duplicate filename handling is implemented server-side for create and rename collisions and returns `409 Conflict`.
- Do not introduce WebSockets/Yjs/global state management yet; those belong to later phases.
- Keep database-specific calls behind repositories.
- Preserve route → controller → service → repository separation.
- Do not assume auth endpoints establish a session; they currently validate credentials and return safe user data.

---

## Important Context Rules for ChatGPT

1. Treat **Implemented Features** as authoritative.
2. Treat **Current Task** as the immediate priority.
3. Treat **Unresolved Decisions** as unresolved.
4. Do not assume planned features have been implemented.
5. Do not invent files, APIs, database tables, code, test results, or deployment details.
6. If implementation details are missing, ask for relevant code/files rather than guessing.
7. Prefer incremental changes over unnecessary rewrites.
8. Preserve existing architectural decisions unless there is a concrete reason to change them.
9. Clearly label architectural changes as proposals.
10. Consider security for authentication, WebSockets, and arbitrary code execution.
11. Specify intended file paths in code examples where relevant.
12. Prioritise technically meaningful features for a CS/software-engineering portfolio.

---

## Update Protocol

After a meaningful task, update this file. At minimum update:
- Current Phase
- Current Task
- Implemented Features
- Repository Structure
- Technology Decisions if changed
- Known Bugs
- Recent Changes
- Next Tasks

Do not remove historical decisions without recording why they changed. When a planned feature becomes implemented, mark it clearly as implemented.

---

## Context Reset Template

When starting a new ChatGPT conversation, use:

> Use `PROJECT_STATE.md` as the authoritative current state for my CollabCode project.
>
> Do not assume anything is implemented unless it appears under "Implemented Features".
> Do not treat unresolved decisions as final.
> If information is missing, ask me for the relevant code or details rather than guessing.
>
> My current task is:
>
> **[INSERT TASK HERE]**
>
> Here is the current project state:
>
> [PASTE PROJECT_STATE.md]
>
> Then provide only the relevant code/files/errors needed for the task.
