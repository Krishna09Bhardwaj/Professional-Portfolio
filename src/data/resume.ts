/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const resumeData = {
  name: "Krishna Bhardwaj",
  title: "AI Engineer & Full-Stack Developer",
  email: "krishna09bhardwaj@gmail.com",
  phone: "+91 70730-70311",
  github: "Krishna09Bhardwaj",
  linkedin: "krishna-bhardwaj-16306824a",
  summary: `A first-generation engineer who decided
that pressure isn't a problem —
it's a feature.

Someone who doesn't wait to be ready.
Someone who built a data pipeline, got published in IEEE,
landed an internship, and is still finishing a degree —
all at the same time.

Not the loudest person in the room.
But the one who ships.

The kind of person who opens a terminal
instead of a Netflix tab at 11PM.

Coffee-dependent. Deadline-driven.
Obsessed with data that moves fast and breaks nothing.

That's who's running this shell.`,
  
  skills: {
    languages: ["Python", "JavaScript", "TypeScript", "SQL", "Bash"],
    backend: ["LLM Engineering", "RAG", "Vector Search", "FastAPI", "Next.js", "Node.js", "Express.js", "React"],
    infra: ["PostgreSQL", "Supabase", "ChromaDB", "Docker", "Vercel", "Railway", "Linux"],
    methodologies: ["Real-Time Stream Processing", "Batch ETL/ELT", "Pipeline Orchestration", "Schema Validation", "EDA"]
  },

  experience: [
    {
      role: "Software Developer Intern",
      company: "JineeGreenCard",
      period: "Feb 2026 – Present",
      highlights: [
        "Architected and deployed enterprise-grade AI production systems, including a high-concurrency WebSocket monitoring engine managing real-time data streams across 500+ scale-out group clusters.",
        "Engineered the meritmap.ai client onboarding platform from conception to production launch, ensuring rigorous quality assurance and high-performance delivery.",
        "Integrated a sophisticated full-funnel Google Analytics tracking framework to establish data-driven behavioral insights and conversion optimization."
      ]
    }
  ],

  projects: [
    {
      id: "conceptual-engine",
      name: "Conceptual Engine",
      subtitle: "Client 360 Intelligence Engine",
      date: "April 2026",
      tech: ["FastAPI", "Python", "Groq", "Llama 3.3", "Gemini", "ChromaDB"],
      highlights: [
        "Architected a mission-critical Enterprise RAG infrastructure ensuring 100% operational uptime via a robust dual-LLM failover mechanism.",
        "Designed a sophisticated hybrid retrieval architecture synchronizing high-dimensional semantic vectors in ChromaDB with an optimized SQLite relational fallback.",
        "Engineered a secure, low-latency API capable of processing heterogeneous client data sources to deliver real-time, context-aware business intelligence."
      ],
      github: "https://github.com/Krishna09Bhardwaj/conceptual-engine",
      demo: "https://conceptual-engine.notion.site"
    },
    {
      id: "whatsapp-tracker",
      name: "WhatsApp Tag Tracker",
      date: "March 2026",
      tech: ["Node.js", "Baileys", "Express.js", "Google Sheets API", "Railway"],
      highlights: [
        "Engineered a high-throughput, event-driven monitoring system auditing real-time @mentions across 500+ concurrent WhatsApp group clusters.",
        "Developed an asynchronous WebSocket architecture using the Baileys library for direct network communication, bypassing browser overhead.",
        "Orchestrated complex temporal logic with 5 synchronized timer loops and a stateless persistence layer via Google Sheets API, achieving automated escalation."
      ],
      github: "https://github.com/Krishna09Bhardwaj/whatsapp-tag-tracker"
    },
    {
      id: "smartdeck",
      name: "SmartDeck",
      subtitle: "AI Flashcard Engine",
      date: "May 2026",
      tech: ["Next.js 14", "TypeScript", "Supabase", "Groq", "Tailwind", "Framer Motion"],
      highlights: [
        "Developed a high-performance AI educational platform integrating the SM-2 spaced-repetition algorithm to optimize long-term cognitive retention.",
        "Engineered an autonomous PDF-to-LLM ingestion pipeline parsing complex document structures to synthesize 15-25 validated flashcards in under 15 seconds.",
        "Leveraged Next.js 14 serverless architecture and Supabase RLS to deliver a secure, low-latency user experience with real-time progress tracking."
      ],
      github: "https://github.com/Krishna09Bhardwaj/SmartDeck",
      demo: "https://smartdeck-ai.vercel.app"
    }
  ],

  socials: [
    { name: "GitHub", url: "https://github.com/Krishna09Bhardwaj", icon: "github" },
    { name: "LinkedIn", url: "https://linkedin.com/in/krishna-bhardwaj-16306824a", icon: "linkedin" },
    { name: "Email", url: "mailto:krishna09bhardwaj@gmail.com", icon: "mail" }
  ]
};
