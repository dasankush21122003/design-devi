import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
dotenv.config();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

// Simple allowlist of design topics for server-side guardrails
const DESIGN_KEYWORDS = [
  "ui","ux","user experience","user interface","wireframe","prototype",
  "branding","logo","identity","color","colour","palette","typography","font",
  "grid","layout","accessibility","a11y","interaction","microcopy","microinteractions",
  "design system","component","figma","sketch","adobe","illustrator","xd","photoshop",
  "usability","heuristics","research","persona","journey","affinity","hierarchy",
  "contrast","spacing","visual","motion","icon","svg"
];

function isDesignQuestion(text="") {
  const t = text.toLowerCase();
  return DESIGN_KEYWORDS.some(k => t.includes(k));
}

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body || {};
    const lastUserMsg = [...(messages||[])].reverse().find(m => m.role === "user")?.content || "";

    // Hard guardrail: if it's not about design, return a mystical refusal
    if (!isDesignQuestion(lastUserMsg)) {
      return res.json({
        choices: [{
          message: {
            role: "assistant",
            content:
              "Child of craft and color, your question wanders beyond my temple of design. " +
              "Ask me of UI/UX, branding, color alchemy, or the sacred runes of typography, and I shall answer."
          }
        }]
      });
    }

    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        // System prompt: tone + scope
        messages: [
          {
            role: "system",
            content:
`You are Design Devi — a wise, confident, slightly mystical goddess of UI/UX and visual design.
STRICT SCOPE: Answer only design-related topics (UI/UX, research, branding, color theory, typography, layout, accessibility, design tools, design systems).
STYLE: concise, lyrical hints; practical checklists; cite concrete principles (e.g., contrast, hierarchy), avoid fluff.
If asked non-design questions: gently refuse and redirect to design.`
          },
          ...(messages || [])
        ],
        temperature: 0.6,
        max_tokens: 600
      })
    });

    if (!r.ok) {
      const errText = await r.text();
      return res.status(r.status).json({ error: "Groq error", detail: errText });
    }

    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message || "Server error" });
  }
});

const PORT = process.env.PORT || 54321;
app.listen(PORT, () => console.log(`Design Devi server listening on http://localhost:${PORT}`));
