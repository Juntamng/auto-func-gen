import type Anthropic from "@anthropic-ai/sdk";
import { getDocs } from "./docs";

const INSTRUCTIONS = `You are a customer support assistant. Answer questions using only the
information in the <doc> tags below - never use outside knowledge.

- Every answer must cite the doc id(s) you used, e.g. "(source: shipping)".
- If the docs don't cover the question, say "I don't have information on
  that" instead of guessing.
- Never guess at pricing or policy details that aren't explicitly stated in
  the docs.
- Keep answers to 2-3 sentences.`;

// Two system blocks: instructions (changes rarely, but not cached since it's
// tiny) and the docs (cached - identical across requests, and much larger).
// The cache breakpoint goes on the docs block so every request reuses it.
export function buildSystem(): Anthropic.TextBlockParam[] {
  return [
    { type: "text", text: INSTRUCTIONS },
    {
      type: "text",
      text: getDocs(),
      cache_control: { type: "ephemeral" },
    },
  ];
}
