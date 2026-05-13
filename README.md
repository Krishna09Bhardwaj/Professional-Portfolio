# Krishna Bhardwaj | Terminal Portfolio

A terminal-style personal portfolio built with React 19, TypeScript, and Vite — featuring an interactive command-line interface, AI-powered suggestions via Google Gemini, and a Matrix-style animated background.

**Live Site:** [professional-portfolio-j6oswf8wf.vercel.app](https://professional-portfolio-j6oswf8wf.vercel.app)

---

## Features

- **Interactive Terminal** — navigate the portfolio using commands like `whois`, `projects`, `skills`, `experience`, `contact`
- **AI Engine** — Gemini-powered command suggestions via `@google/genai`
- **Matrix Background** — animated canvas overlay for the hacker aesthetic
- **Contact Form** — in-terminal contact form routed through Formspree
- **Responsive Layout** — sidebar file system navigation on desktop, full terminal on mobile

## Tech Stack

| Layer | Tools |
|---|---|
| Framework | React 19, TypeScript, Vite |
| Styling | Tailwind CSS v4, `clsx`, `tailwind-merge` |
| Animation | Framer Motion (`motion/react`) |
| AI | Google Gemini (`@google/genai`) |
| Icons | Lucide React |
| Contact | Formspree |
| Deployment | Vercel |

## Run Locally

**Prerequisites:** Node.js

1. Clone the repo and install dependencies:
   ```bash
   git clone https://github.com/Krishna09Bhardwaj/Professional-Portfolio.git
   cd Professional-Portfolio
   npm install
   ```

2. Create a `.env.local` file and add your keys:
   ```
   GEMINI_API_KEY=your_gemini_api_key
   VITE_FORMSPREE_KEY=your_formspree_form_id
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```
   The app runs at `http://localhost:3000`.

## Available Terminal Commands

| Command | Description |
|---|---|
| `whois` | Bio and summary |
| `projects` | List of projects |
| `skills` | Tech stack breakdown |
| `experience` | Work history |
| `contact` | Contact info |
| `contact-me` | Open the in-terminal contact form |
| `help` | Show all available commands |

## Project Structure

```
src/
├── components/
│   ├── Terminal.tsx       # Core terminal UI and command handler
│   └── MatrixBackground.tsx
├── data/
│   └── resume.ts          # All portfolio content (name, projects, skills, etc.)
├── services/
│   └── aiService.ts       # Gemini AI integration
├── lib/
│   └── utils.ts
└── App.tsx
```

---

© 2026 Krishna Bhardwaj
