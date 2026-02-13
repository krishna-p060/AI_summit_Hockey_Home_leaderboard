# Hockey Home AI Summit Leaderboard - PRD

## Original Problem Statement
Build a leaderboard website where game maintainers add player details (name, score, email, phone) with a consent checkbox. Players shown in descending order of score. Export to Excel, reset data with confirmation, open access (no auth).

## Architecture
- **Frontend**: React + Tailwind CSS + shadcn/ui (port 3000)
- **Backend**: FastAPI (port 8001)
- **Database**: MongoDB
- **Fonts**: Unbounded (headings), JetBrains Mono (data), Rajdhani (body)
- **Theme**: Dark cyberpunk/neon with cyan primary (#00F0FF)

## User Personas
- Game maintainers / tournament organizers who need a quick leaderboard
- Open access - anyone with link can add players and view

## Core Requirements
- [x] Add player form (name, score, email, phone, consent checkbox)
- [x] All fields + consent required to enable ADD Score button
- [x] Leaderboard sorted by score descending
- [x] Top 3 ranked players highlighted (gold/silver/bronze)
- [x] Export to Excel (.xlsx) in current rank order
- [x] Reset all data with confirmation dialog
- [x] Logo: Hockey Home SVG in header
- [x] Title: "Hockey Home AI Summit Leaderboard"
- [x] Responsive layout (mobile: form on top, desktop: form sidebar right)

## What's Been Implemented (Feb 2026)
- Full CRUD API: POST/GET/DELETE /api/players + GET /api/players/export
- Dark themed UI with neon accents and gaming aesthetic
- shadcn/ui components: Input, Button, Checkbox, Label, AlertDialog, Table, Sonner
- Form validation with real-time enable/disable
- Excel export using openpyxl
- MongoDB storage with proper _id exclusion

## Prioritized Backlog
- P1: Search/filter players in leaderboard
- P1: Edit/delete individual player entries
- P2: Pagination for large player lists
- P2: Bulk import players via CSV/Excel upload
- P3: Real-time updates via WebSocket
- P3: Player profile avatars

## Next Tasks
- Add ability to edit or delete individual player entries
- Add search functionality to filter players by name
