# Patch — AI-Powered IT Support

Patch is an IT support platform with AI-driven chat, incident management, and document-based knowledge retrieval.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**, **Tailwind CSS v4**
- **MongoDB** via Mongoose
- **iron-session** for server-side sessions
- **pdf-parse** + **mammoth** for document text extraction
- **react-hot-toast** for notifications

## Features

- **Authentication** — Email/password login with auto-account creation for new users
- **Chat Interface** — Category tiles (VDI, Printer, Scanner) + AI chat with escalation/resolution
- **Incident Management** — Automatic incident creation on first message, full lifecycle tracking
- **Document Upload** — PDF, DOC, DOCX upload with text extraction for AI context
- **Incident Detail Page** — Timeline, conversation history, metadata, feedback form
- **Escalation & Resolution** — AI-driven status transitions with feedback collection

## Setup

1. Copy `.env.example` to `.env` and fill in values:
   ```
   MONGODB_URI=mongodb://localhost:27017/patch
   SESSION_SECRET=<32+ char secret>
   SESSION_COOKIE_NAME=patch_session
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Routes

| Route | Description |
|-------|-------------|
| `/login` | Login / auto-register |
| `/` | Home — chat + category tiles |
| `/incidents` | List of user incidents |
| `/incidents/[id]` | Incident detail page |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/login` | Login / auto-create user |
| POST | `/api/auth/logout` | Clear session |
| GET | `/api/auth/me` | Current session user |
| POST | `/api/chat` | Send message, get AI reply, create/update incident |
| POST | `/api/documents` | Upload and extract text from file |
| GET | `/api/incidents` | List user incidents |
| POST | `/api/incidents` | Create incident |
| GET/PATCH | `/api/incidents/[id]` | Get or update incident |
| PATCH | `/api/incidents/[id]/status` | Update incident status |
| POST | `/api/incidents/[id]/feedback` | Submit feedback |
