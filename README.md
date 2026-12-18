# CollabCode

CollabCode is a browser-based code editor / mini-IDE being developed toward real-time collaborative editing of a shared codebase. The project is intended as a technically substantial computer science and software engineering portfolio project, with an emphasis on persistence, networking, distributed collaboration, and secure code execution.

**Current status:** Phase 1 (Basic Editor) is complete. Phase 2 (Backend & Persistence) is in progress. The PostgreSQL-backed REST API has been implemented and verified; frontend persistence integration is working for loading files, creating files, changing file languages, and autosaving editor content. Frontend rename/delete interactions and final end-to-end regression verification remain outstanding.

> **Not yet a real-time collaborative editor.** Authentication, permissions, WebSockets, Yjs/CRDT synchronisation, and code execution are planned, not implemented.

## Features

### Implemented

**Editor and frontend**

- Next.js / React frontend written in TypeScript, with a Navbar, Menubar, and File Explorer.
- Monaco Editor with a controlled editor value and per-file language selection.
- File creation and switching, selected-file highlighting, and preservation of each file's content and language.
- Filename-entry popup for creating files.
- Frontend API client in `apps/web/app/lib/fileApi.ts`.
- Persisted file loading on page load, frontend file creation through the API, persisted language changes, and debounced content autosave.
- React `files` and `selectedFileId` state in `page.tsx`; editor edits update local state immediately.

**Backend and database**

- Node.js / TypeScript backend using Express and ES modules.
- REST API organised as routes → controllers → services → repositories.
- Local PostgreSQL persistence accessed through Kysely and the `pg` driver.
- Initial database migration, workspace and file tables, defaults, constraints, and `updated_at` triggers.
- Persisted workspace listing and creation, workspace retrieval, and full file CRUD endpoints.
- Workspace-scoped file operations, UUID validation, appropriate validation/404 responses, and `409 Conflict` responses for duplicate filenames within a workspace.
- Development CORS for calls from the Next.js frontend.
- Postman regression coverage for the REST API, with backend CRUD and persistence across backend restarts verified.

### In progress / not yet implemented

- **In progress:** connect frontend file rename to PATCH and file deletion to DELETE; improve duplicate-filename error handling in the UI; complete page-refresh/backend-restart end-to-end checks.
- **Not yet implemented:** real frontend workspace selection (the frontend currently uses a temporary development workspace ID).
- **Later phases:** authentication, workspace membership and permissions, WebSocket communication, collaborative editing with Yjs/CRDTs, remote cursors, presence, reconnection, sandboxed code execution, and advanced IDE features.

## Technology

| Area | Implemented | Planned / optional |
| --- | --- | --- |
| Frontend | TypeScript, React, Next.js, Monaco Editor | — |
| Backend | Node.js, TypeScript, Express, REST | WebSocket server |
| Persistence | PostgreSQL, Kysely, `pg`, migrations | Further schema for users/membership |
| Collaboration | — | Yjs / CRDTs over WebSockets |
| Infrastructure | Local development | Docker, GitHub Actions CI/CD; Redis if needed |

## Getting started (local development)

### Prerequisites

- Node.js and npm.
- PostgreSQL running locally, with a database and application user configured for CollabCode.

The current repository places the web app under `apps/web/` and the backend under `server/`. Install dependencies in each project as required by its own `package.json`.

```bash
git clone <repository-url>
cd collab-code

cd server
npm install

cd ../apps/web
npm install
```

### Database and environment configuration

1. Configure a local PostgreSQL database named `collabcode` and a backend application user (the development setup documented in the project state uses `collabcode_app`).
2. Configure the backend's database connection with its local environment configuration. **The exact backend environment variable names are not documented in the current project state**; consult the backend configuration before creating an `.env` file.
3. Run the backend's database migration runner so the initial `workspaces` and `files` schema is applied. Check `server/package.json` and `server/src/db/migrate.ts` for the applicable invocation; the script name is not confirmed here.
4. Create a development workspace using `POST /api/workspaces` (see the API section), and note its UUID.
5. Configure the frontend environment values:

```dotenv
NEXT_PUBLIC_API_URL=<local Express API base URL>
NEXT_PUBLIC_DEV_WORKSPACE_ID=<UUID of your development workspace>
```

These frontend variables are part of the current temporary development setup, **not** a production workspace-selection solution. The precise local Express port and any backend `.env` keys should be checked in the repository configuration rather than assumed.

### Start the application

Run the backend and frontend in separate terminals:

```bash
# Terminal 1: from server/
npm run dev
```

```bash
# Terminal 2: from apps/web/
npm run dev
```

Open the Next.js frontend at `http://localhost:3000` (assuming the default Next.js port). The backend exposes `GET /health` for a health check. The frontend requires the backend, database, and development workspace to be configured to load persisted files.

## Current architecture

```text
Browser
  |
  v
Next.js / React frontend (apps/web)
  ├── Navbar / Menubar
  ├── File Explorer
  ├── Monaco Editor
  └── page.tsx (files, selectedFileId)
       └── lib/fileApi.ts
            |
            | HTTP REST
            v
Express API (server)
  └── routes → controllers → services → repositories
                                      |
                                      v
                                PostgreSQL
```

The frontend immediately reflects editor changes in React state and uses debounced PATCH requests to persist content. File creation and language changes also call the REST API. The backend already supports rename and deletion through PATCH/DELETE, but the frontend interactions for those actions are still pending.

The **target architecture** adds authenticated WebSocket collaboration with Yjs/CRDT synchronisation and, later, an isolated code runner. Redis may be added if scaling warrants it. Those components are not present in the current implementation.

## REST API

The backend exposes these implemented routes:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Health check |
| `GET` | `/api/workspaces` | List persisted workspaces |
| `POST` | `/api/workspaces` | Create workspace |
| `GET` | `/api/workspaces/:workspaceId` | Get workspace by ID |
| `GET` | `/api/workspaces/:workspaceId/files` | List files in a workspace |
| `POST` | `/api/workspaces/:workspaceId/files` | Create file |
| `GET` | `/api/workspaces/:workspaceId/files/:fileId` | Get file in workspace |
| `PATCH` | `/api/workspaces/:workspaceId/files/:fileId` | Update file name, language and/or content |
| `DELETE` | `/api/workspaces/:workspaceId/files/:fileId` | Delete file |

Workspace creation requires a non-empty `name`; workspace IDs are application-generated UUIDs. File creation requires a non-empty `name`, while omitted `language` and `content` default to `text` and an empty string. PATCH supports partial updates, including empty-string content. Successful file deletion returns `204 No Content`. Invalid UUIDs or request bodies receive controlled `400` responses; missing resources return `404`. A duplicate filename within the same workspace returns `409 Conflict` on creation or rename, while the same name is allowed in different workspaces.

## Persistence model

The initial PostgreSQL schema has two tables:

- **`workspaces`**: UUID `id`, `name`, `created_at`, `updated_at`.
- **`files`**: UUID `id`, `workspace_id` (references `workspaces.id` with `ON DELETE CASCADE`), `name`, `language`, `content`, `created_at`, `updated_at`.

Both tables have timestamp defaults and update triggers. Files have a `UNIQUE(workspace_id, name)` constraint. The schema's defaults, uniqueness, timestamp updates, and cascading deletion have been manually verified. A future authentication/membership schema is not finalised.

## Project structure

Current known source layout (generated/configuration files omitted):

```text
collab-code/
├── apps/
│   └── web/
│       └── app/
│           ├── page.tsx
│           ├── layout.tsx
│           ├── globals.css
│           ├── favicon.ico
│           ├── Components/
│           │   ├── CodeEditor/codeEditor.tsx
│           │   ├── FileExplorer/
│           │   │   ├── addFileFilenameAsker.tsx
│           │   │   ├── fileExplorer.tsx
│           │   │   └── fileItem.tsx
│           │   ├── Menubar/menubar.tsx
│           │   └── Navbar/navbar.tsx
│           ├── lib/fileApi.ts
│           └── types/codeEditor.ts
├── server/
│   ├── src/
│   │   ├── app.ts
│   │   ├── index.ts
│   │   ├── routes/workspaceRoutes.ts
│   │   ├── controllers/
│   │   │   ├── workspaceController.ts
│   │   │   └── fileController.ts
│   │   ├── services/
│   │   │   ├── workspaceService.ts
│   │   │   └── fileService.ts
│   │   ├── repositories/
│   │   │   ├── workspaceRepository.ts
│   │   │   └── fileRepository.ts
│   │   └── db/
│   │       ├── database.ts
│   │       ├── types.ts
│   │       ├── migrate.ts
│   │       └── migrations/001_initial_schema.ts
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

This reflects the known current layout, not the proposed future monorepo structure.

## Development roadmap

### Phase 1 — Basic editor — complete

- [x] Monaco Editor and language selection.
- [x] File Explorer, file creation and switching.
- [x] Per-file language and content state.

### Phase 2 — Backend and persistence — in progress

- [x] Express / TypeScript API and health endpoint.
- [x] PostgreSQL schema, Kysely, migrations, repository layer.
- [x] Persisted workspace API and complete file CRUD API.
- [x] REST regression checks and backend restart persistence verification.
- [x] Frontend persisted file loading and creation.
- [x] Frontend language persistence and debounced content autosave.
- [ ] Frontend file rename/delete actions and friendly `409` handling.
- [ ] Final frontend page-refresh/backend-restart regression verification.
- [ ] Real frontend workspace handling (temporary development ID currently used).

### Phase 3 — Authentication and permissions — planned

- [ ] User authentication and secure password handling.
- [ ] Workspace membership, permissions, and server-side authorisation.

### Phase 4 — Real-time collaboration — planned

- [ ] WebSocket infrastructure and authenticated document access.
- [ ] Yjs / CRDT-based synchronisation and conflict-safe concurrent edits.
- [ ] Remote cursors, presence, and reconnection handling.

### Phase 5 — Code execution and advanced features — planned

- [ ] Sandboxed code execution.
- [ ] Browser terminal, version history, and offline editing.
- [ ] Advanced project structure, observability, optional AI assistant.
- [ ] Docker / CI/CD and optional Redis-based scaling as needed.

## Testing

The implemented REST API has a Postman development/regression collection covering workspace and file operations, input validation, duplicate-name conflicts, deletion, and persistence. The full backend REST regression collection has passed, and database-backed CRUD data has been verified across backend restarts.

Formal automated unit and integration tests have **not** yet begun. Future tests should cover authentication, permissions, API/database integration, protocol validation, and real-time collaboration under concurrent edits, late joins, disconnect/reconnect, delayed messages, and malformed or unauthorised requests. Collaborative replicas must converge to the same document state after synchronisation.

## Security considerations

Code execution is a **future feature**. Arbitrary user code must not run inside the main backend process; any runner should be isolated and use CPU/memory limits, timeouts, restricted filesystem access, and restricted or disabled networking.

Authentication and workspace permissions must be enforced server-side when introduced. Future WebSocket connections and messages must be authenticated, authorised, and validated. Development CORS is configured for the local frontend; production origins should be restricted appropriately.

## Known issues and limitations

- Frontend rename and deletion controls are pending, despite backend support.
- Frontend duplicate-filename `409 Conflict` handling needs improvement.
- Workspace selection is not implemented; the frontend uses `NEXT_PUBLIC_DEV_WORKSPACE_ID` for now.
- An intermittent Next.js/Turbopack development chunk-loading error has been observed; its cause has not been determined.
- WebSockets, Yjs collaboration, user authentication, code execution, deployment, and automated tests are not yet implemented.

## Project goals

CollabCode aims to demonstrate meaningful full-stack software engineering through UI state management, REST design, relational persistence, concurrency, secure authentication/authorisation, distributed collaboration, testing, and deployment infrastructure. The priority is technical depth rather than superficial feature breadth.

## License

License information has not yet been decided.
