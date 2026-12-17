// Hybrid agent brain, part 2: the server route for open-ended questions.
//
// Flow: FAQ match -> instant answer. Otherwise Gemini (only when
// GEMINI_API_KEY is set in the server environment). No key, quota error
// or any failure -> a graceful fallback answer, so the agent never breaks.
// The API key is read from the environment only and never sent to clients.

import { AGENT_FACTS, fallbackAnswer, faqAnswer } from "@/lib/agent-faq";
import type { AgentMessage } from "@/lib/agent-faq";

const MAX_HISTORY = 10; // messages kept from the conversation
const MAX_MESSAGE_CHARS = 1000; // per message
const MAX_QUESTION_CHARS = 500; // the latest user question
const RATE_LIMIT = 10; // requests per minute per IP
const RATE_WINDOW_MS = 60_000;

// Simple in-memory rate limit. Good enough for a portfolio; it resets
// whenever the serverless instance restarts.
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

const SYSTEM_PROMPT = `You are "Zenn", the friendly assistant on Kaung Htet Zan Thar's portfolio website.
Answer visitors' questions about Kaung using ONLY the facts below.
Rules:
- Reply in the same language the visitor used (Burmese or English).
- Keep answers short: 2-4 sentences.
- Never invent facts. In particular, never state a salary, price, rate or
  availability — say that is not confirmed and suggest contacting Kaung.
- If the question is not about Kaung or his work, politely steer back to
  his skills, projects and experience.
- Contact: kkaunghtetzanthar@gmail.com, 09-666500045. CV: /api/cv.

Facts:
${AGENT_FACTS}`;

async function askGemini(
  history: AgentMessage[],
): Promise<{ text: string | null; status: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return { text: null, status: "no-key" };
  // Configured model first, then known-good fallbacks if it 404s
  // (model renamed/retired or env value mistyped).
  const configured = (process.env.GEMINI_MODEL || "gemini-3.8-flash")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  const models = [
    ...new Set([
      configured,
      "gemini-3.5-flash-lite",
      "gemini-4-hydrogen",
      "gemini-flash-latest",
    ]),
  ];

  let lastStatus = "unknown";
  for (const model of models) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: history.map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
            generationConfig: { maxOutputTokens: 400, temperature: 0.4 },
          }),
        },
      );
      if (!res.ok) {
        console.error(
          `Gemini request failed for ${model} with status ${res.status}`,
        );
        lastStatus = `http-${res.status}`;
        if ([404, 429, 503].includes(res.status)) continue; // next model
        return { text: null, status: lastStatus };
      }
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("")
        .trim();
      return { text: text || null, status: text ? "ok" : "empty" };
    } catch {
      console.error("Gemini request errored or timed out");
      return { text: null, status: "timeout-or-network" };
    } finally {
      clearTimeout(timeout);
    }
  }
  return { text: null, status: lastStatus };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0) {
    return Response.json({ error: "messages is required" }, { status: 400 });
  }

  // Keep only well-formed messages, cap history and message length.
  const history: AgentMessage[] = raw
    .filter(
      (m): m is AgentMessage =>
        typeof m === "object" &&
        m !== null &&
        ((m as AgentMessage).role === "user" ||
          (m as AgentMessage).role === "assistant") &&
        typeof (m as AgentMessage).content === "string" &&
        (m as AgentMessage).content.trim().length > 0,
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) }));

  const last = history[history.length - 1];
  if (!last || last.role !== "user") {
    return Response.json(
      { error: "last message must be from the user" },
      { status: 400 },
    );
  }
  const question = last.content.slice(0, MAX_QUESTION_CHARS);

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { answer: fallbackAnswer(question), source: "fallback" },
      { status: 429 },
    );
  }

  // Hybrid step 1: curated FAQ, instant and always correct.
  const faq = faqAnswer(question);
  if (faq) return Response.json({ answer: faq, source: "faq" });

  // Hybrid step 2: Gemini for open-ended questions, fallback if unavailable.
  const ai = await askGemini(history);
  if (ai.text) return Response.json({ answer: ai.text, source: "gemini" });

  // geminiStatus is a harmless diagnostic (no key material) so setup
  // problems can be identified from the response alone.
  return Response.json({
    answer: fallbackAnswer(question),
    source: "fallback",
    geminiStatus: ai.status,
  });
}
