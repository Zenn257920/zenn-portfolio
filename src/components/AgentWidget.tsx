"use client";

// Bottom-right portfolio agent ("Ask Zenn").
//
// Hybrid flow: known topics are answered instantly from the curated FAQ
// (src/lib/agent-faq.ts); open-ended questions are sent to /api/chat,
// where Gemini answers if a key is configured, with a graceful fallback.
// The mascot is design #36 "Original Lime Robot" — lime body, cream face,
// wow mouth, yellow antenna light, blinking and bobbing (CSS in globals).
// Mounted once in the root layout, so it appears on every page.
// Hidden when printing so it never lands on a printed CV.

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SendHorizontal, X } from "lucide-react";
import { faqAnswer, fallbackAnswer } from "@/lib/agent-faq";
import type { AgentMessage } from "@/lib/agent-faq";

const GREETING: AgentMessage = {
  role: "assistant",
  content:
    "Hi, I'm Zenn — Kaung's portfolio assistant. Ask me about his skills, projects or experience. မြန်မာလိုလည်း မေးနိုင်ပါတယ်။",
};

const CHIPS = [
  { label: "Skills", question: "What are his skills?" },
  { label: "Projects", question: "Project တွေ ပြပါ" },
  { label: "Hire him", question: "How can I hire him?" },
  { label: "Ask AI", question: null }, // focus input, let visitor type
];

// Render plain URLs in answers as safe clickable links.
function MessageContent({ content }: { content: string }) {
  const parts = content.split(/(https?:\/\/[^\s]+)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (!/^https?:\/\//.test(part)) return <span key={i}>{part}</span>;
        const url = part.replace(/[).,]+$/, "");
        const trailing = part.slice(url.length);
        return (
          <span key={i}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-2 underline-offset-2 hover:opacity-80"
            >
              {url.replace(/^https?:\/\//, "")}
            </a>
            {trailing}
          </span>
        );
      })}
    </>
  );
}

function LimeRobot({ size = 52 }: { size?: number }) {
  return (
    <svg
      className="zenn-robot"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="32" y1="13" x2="32" y2="5" stroke="#65a30d" strokeWidth="4" strokeLinecap="round" />
      <circle className="zenn-robot-antenna" cx="32" cy="4.5" r="4.6" fill="#fde047" />
      <rect x="10" y="17" width="44" height="40" rx="14" fill="#65a30d" />
      <ellipse cx="23" cy="23" rx="9" ry="5" fill="#fff" opacity="0.28" transform="rotate(-18 23 23)" />
      <rect x="17" y="25" width="30" height="26" rx="11" fill="#fff7ed" />
      <g className="zenn-robot-eyes">
        <circle cx="26" cy="36" r="3.5" fill="#1a1a1a" />
        <circle cx="38" cy="36" r="3.5" fill="#1a1a1a" />
      </g>
      <circle cx="32" cy="45" r="3.4" fill="#1a1a1a" />
      <circle cx="20" cy="43" r="3.4" fill="#fda4af" opacity="0.75" />
      <circle cx="44" cy="43" r="3.4" fill="#fda4af" opacity="0.75" />
      <rect x="5" y="32" width="6" height="13" rx="3" fill="#65a30d" />
      <rect x="53" y="32" width="6" height="13" rx="3" fill="#65a30d" />
    </svg>
  );
}

export default function AgentWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<AgentMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const reduceMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Subtle one-time "Hi! Ask me" bubble, a few seconds after page load.
  useEffect(() => {
    if (sessionStorage.getItem("zenn-agent-bubble")) return;
    const show = setTimeout(() => setShowBubble(true), 2500);
    const hide = setTimeout(() => {
      setShowBubble(false);
      sessionStorage.setItem("zenn-agent-bubble", "1");
    }, 9000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function submit(rawQuestion: string) {
    const question = rawQuestion.trim().slice(0, 500);
    if (!question || typing) return;
    setInput("");
    const history: AgentMessage[] = [
      ...messages,
      { role: "user", content: question },
    ];
    setMessages(history);
    setTyping(true);

    // Hybrid step 1: instant curated FAQ answer.
    const faq = faqAnswer(question);
    if (faq) {
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: "assistant", content: faq }]);
        setTyping(false);
      }, 300);
      return;
    }

    // Hybrid step 2: open-ended question -> /api/chat (Gemini or fallback).
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-10) }),
      });
      const data = (await res.json().catch(() => null)) as {
        answer?: string;
      } | null;
      const answer =
        typeof data?.answer === "string" && data.answer
          ? data.answer
          : fallbackAnswer(question);
      setMessages((prev) => [...prev, { role: "assistant", content: answer }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: fallbackAnswer(question) },
      ]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <div className="print:hidden">
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.section
            key="panel"
            role="dialog"
            aria-label="Ask Zenn, Kaung's portfolio assistant"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-24 right-4 z-50 flex h-[min(560px,calc(100dvh-9rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-line bg-white text-ink shadow-2xl shadow-black/20 lg:bottom-6 dark:border-night-line dark:bg-night-card dark:text-[#f0f0f0]"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3 dark:border-night-line">
              <LimeRobot size={42} />
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight">Ask Zenn</p>
                <p className="flex items-center gap-1.5 text-xs text-ink-faint dark:text-[#a3a3a3]">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#22c55e]" />
                  Online · မြန်မာ / English
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="ml-auto rounded-full p-2 text-ink-faint transition-colors hover:bg-cream-deep hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-[#a3a3a3] dark:hover:bg-night-line dark:hover:text-[#f0f0f0]"
              >
                <X size={18} />
              </button>
            </div>

            <div
              ref={scrollRef}
              aria-live="polite"
              className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-4 py-4"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.role === "user"
                      ? "max-w-[86%] self-end whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-accent px-3.5 py-2.5 text-sm leading-relaxed text-white"
                      : "max-w-[86%] self-start whitespace-pre-wrap break-words rounded-2xl rounded-bl-md bg-cream-deep px-3.5 py-2.5 text-sm leading-relaxed dark:bg-night-line"
                  }
                >
                  <MessageContent content={m.content} />
                </div>
              ))}
              {typing && (
                <div
                  aria-label="Zenn is typing"
                  className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-md bg-cream-deep px-3.5 py-3 dark:bg-night-line"
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="zenn-typing-dot h-2 w-2 rounded-full bg-ink-faint dark:bg-[#a3a3a3]"
                      style={{ animationDelay: `${i * 0.18}s` }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 px-4 pb-2.5">
              {CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() =>
                    chip.question
                      ? submit(chip.question)
                      : inputRef.current?.focus()
                  }
                  disabled={typing}
                  className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent-deep transition-colors hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 dark:text-[#ff8a50]"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <form
              className="flex items-center gap-2 border-t border-line px-3 py-3 dark:border-night-line"
              onSubmit={(e) => {
                e.preventDefault();
                submit(input);
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder="Ask about Kaung…"
                aria-label="Ask about Kaung"
                className="min-w-0 flex-1 rounded-2xl border border-line bg-cream px-3.5 py-2.5 text-sm outline-none placeholder:text-ink-faint focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40 dark:border-night-line dark:bg-night dark:placeholder:text-[#737373]"
              />
              <button
                type="submit"
                disabled={typing || !input.trim()}
                aria-label="Send message"
                className="rounded-2xl bg-accent p-2.5 text-white transition-colors hover:bg-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50"
              >
                <SendHorizontal size={18} />
              </button>
            </form>
            <p className="px-4 pb-3 text-center text-[11px] text-ink-faint dark:text-[#737373]">
              AI assistant · please confirm important details with Kaung directly
            </p>
          </motion.section>
        ) : (
          <motion.div
            key="pill"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-24 right-4 z-50 lg:bottom-6"
          >
            {showBubble && (
              <div className="absolute -top-11 right-3 whitespace-nowrap rounded-2xl rounded-br-md border border-line bg-white px-3 py-1.5 text-[13px] font-bold text-ink shadow-lg shadow-black/10 dark:border-night-line dark:bg-night-card dark:text-[#f0f0f0]">
                Hi! Ask me
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setShowBubble(false);
                setOpen(true);
              }}
              aria-label="Open assistant: Hi, I'm Zenn, ask me anything"
              aria-haspopup="dialog"
              className="flex items-center gap-2.5 rounded-[20px] bg-ink py-2 pl-2 pr-4 text-left text-white shadow-2xl shadow-black/30 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:bg-[#f0f0f0] dark:text-ink"
            >
              <LimeRobot size={50} />
              <span>
                <span className="block text-sm font-bold leading-tight">
                  Hi, I&apos;m Zenn
                </span>
                <span className="mt-0.5 block text-xs opacity-65">
                  Ask me anything
                </span>
              </span>
              <span className="relative ml-1 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
