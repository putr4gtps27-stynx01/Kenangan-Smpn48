# SMPN 48 Makassar — Website Kenang-Kenangan

## Overview

Website memorial/kelulusan untuk SMPN 48 Makassar Angkatan 2025. pnpm monorepo workspace.

## Architecture

- **Frontend**: React + Vite (artifacts/smpn48) — served at `/smpn48/`
- **Backend**: Express 5 API server (artifacts/api-server) — served at `/api`
- **Database**: PostgreSQL via Replit (Drizzle ORM)
- **API Contract**: OpenAPI spec → Orval codegen → React Query hooks

## Stack

- **Monorepo**: pnpm workspaces
- **Node.js**: v24
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (zod/v4), drizzle-zod
- **API codegen**: Orval (OpenAPI spec → React Query hooks + Zod schemas)
- **Build**: esbuild (CJS bundle for api-server)
- **UI**: shadcn/ui + Tailwind CSS v4

## Admin Panel

- URL: `/smpn48/admin`
- Password: `adminstynx27#`
- Auth stored in localStorage as `admin_authed=true`
- 6 tabs: Info Sekolah, Galeri, Jadwal Acara, Daftar Siswa, Pesan & Kesan, Pengumuman

## Database Tables

1. `school_info` — profile sekolah (singleton)
2. `gallery` — foto kenangan
3. `events` — jadwal acara kelulusan
4. `students` — daftar siswa
5. `testimonials` — pesan & kesan
6. `announcements` — pengumuman

## Services & Workflows

- `artifacts/smpn48: web` — Vite dev server on PORT 22613
- `artifacts/smpn48: api` — Express API server on PORT 8008

## Key Files

- `artifacts/smpn48/src/pages/home.tsx` — halaman utama publik
- `artifacts/smpn48/src/pages/admin-login.tsx` — login admin
- `artifacts/smpn48/src/pages/admin-dashboard.tsx` — dashboard admin (CRUD)
- `artifacts/api-server/src/app.ts` — Express app
- `artifacts/api-server/src/routes/` — semua route API
- `artifacts/api-server/start.sh` — self-healing server script
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth)
- `lib/api-client-react/src/generated/api.ts` — generated React Query hooks
- `lib/db/src/schema/index.ts` — Drizzle schema semua tabel

## Key Commands

- `pnpm run typecheck` — full typecheck
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks from OpenAPI spec
- `pnpm --filter @workspace/api-server run build` — build API server
- `pnpm --filter @workspace/db run push` — push DB schema (dev only)

## Credit

Developed by Stynx
