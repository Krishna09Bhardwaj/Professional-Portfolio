import { GoogleGenAI } from "@google/genai";
import { resumeData } from "../data/resume";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const BASE_COMMANDS = [
  'help', 'whois', 'contact', 'contact-me', 'projects', 'ls projects', 'skills', 'experience', 
  'socials', 'scan', 'system', 'clear', 'ls', 'cat bio.md', 
  'cat skills.json', 'cat experience.log', 'resume', 'download resume', 'ping krishna', 'cat certifications'
];

export async function getCommandSuggestion(input: string): Promise<string | null> {
  if (!input || input.length < 1) return null;

  // Dynamically build commands list based on portfolio content
  const projectCmds = resumeData.projects.map(p => `cat projects/${p.id}`);
  const skillCmds = Object.values(resumeData.skills).flat().map(s => `whois ${s.toLowerCase().replace(/ /g, '_')}`);
  const ALL_COMMANDS = [...BASE_COMMANDS, ...projectCmds, ...skillCmds];

  // 1. Fast local prefix matching
  const localMatch = ALL_COMMANDS.find(cmd => 
    cmd.toLowerCase().startsWith(input.toLowerCase()) && 
    cmd.toLowerCase() !== input.toLowerCase()
  );
  
  if (localMatch) return localMatch;

  // 2. AI-powered suggestion for more complex cases
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is typing a command in a developer terminal portfolio for Krishna Bhardwaj. 
Available commands: ${ALL_COMMANDS.join(', ')}.
Partial input: "${input}".

Context: 
- "whois [skill]" provides details on a specific skill.
- "cat projects/[id]" opens specific project details.
- "ls projects" lists project IDs.

Suggest the most likely full command. 
If the user typed "cat p", suggest "cat projects/".
If the user typed "whois p", they might want "whois python".

Return ONLY the command name, no other text. If no clear match starts with the input, return empty string.`,
    });

    const suggestion = response.text?.trim() || "";
    
    // Validate that the suggestion starts with the input (case insensitive comparison for matching)
    if (suggestion.toLowerCase().startsWith(input.toLowerCase()) && suggestion !== input) {
      // Return the suggestion as provided by AI if it's reasonably close to a command
      return suggestion;
    }
    
    return null;
  } catch (error: any) {
    // Silently handle quota errors or other API issues
    if (error?.message?.includes('429') || error?.message?.includes('quota')) {
      return null;
    }
    console.error("AI Suggestion error:", error);
    return null;
  }
}
