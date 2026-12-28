import { buildReplyPrompt, buildSystemPrompt, CHANNELS, OUTCOMES, type Channel, type Outcome } from "@/lib/script/prompt";
import type { ScriptMode } from "@/lib/script/options";

/**
 * The Script's rewrite, shared by the member route (/api/script) and the
 * homepage try-it route (/api/script/try). One prompt, one parser, one model.
 * Message text is never stored by either caller.
 */

export const MAX_INPUT_CHARS = 4000;
export const MAX_ANSWER_CHARS = 1000;
const MODEL = "claude-sonnet-5";

export type RewriteInput = {
  mode: ScriptMode;
  /** His draft, or the message he received. */
  draft: string;
  channel: Channel;
  outcome: Outcome;
  /** Received mode only: what he wants to say back. May be empty. */
  answer: string;
};
export type RewriteResult = { rewritten: string; changes: string[]; warning: string | null; legal: boolean; blocked: boolean };

/** Validates a request body. Returns the input, or a message to show the user. */
export function parseRewriteInput(body: unknown): RewriteInput | { error: string } {
  const b = (body ?? {}) as { draft?: unknown; channel?: unknown; outcome?: unknown; mode?: unknown; answer?: unknown };
  const mode: ScriptMode = b.mode === "received" ? "received" : "draft";
  const answer = mode === "received" && typeof b.answer === "string" ? b.answer.trim() : "";
  const draft = typeof b.draft === "string" ? b.draft.trim() : "";
  const channel = b.channel as Channel;
  const outcome = b.outcome as Outcome;

  if (!draft) return { error: mode === "received" ? "Paste the message you got." : "Paste the message you want to send." };
  if (draft.length > MAX_INPUT_CHARS) {
    return {
      error:
        mode === "received"
          ? "That message is too long to paste whole. Paste the part you need to answer."
          : "That message is long enough that it needs cutting before it needs rewriting.",
    };
  }
  if (answer.length > MAX_ANSWER_CHARS) return { error: "Keep your answer to a few sentences." };
  if (!CHANNELS.some((c) => c.value === channel) || !OUTCOMES.some((o) => o.value === outcome)) {
    return { error: "That did not send. Try again." };
  }
  return { mode, draft, channel, outcome, answer };
}

/** What we log as the outcome. Replies have no outcome of their own. */
export function outcomeForLog(input: RewriteInput): string {
  return input.mode === "received" ? "reply" : input.outcome;
}

/** Keeps pasted text from closing its own tag. */
function untag(text: string) {
  return text.replace(/<\/?\s*(received|his_answer)\s*>/gi, "");
}

/** Calls the model and returns the parsed rewrite. Throws on any failure. */
export async function rewrite(input: RewriteInput, firstName: string | null): Promise<RewriteResult> {
  const received = input.mode === "received";
  const system = received
    ? buildReplyPrompt(input.channel, firstName)
    : buildSystemPrompt(input.channel, input.outcome, firstName);
  const content = received
    ? `<received>\n${untag(input.draft)}\n</received>\n<his_answer>\n${untag(input.answer)}\n</his_answer>`
    : input.draft;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY as string,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1000,
      system,
      messages: [{ role: "user", content }],
    }),
  });

  if (!response.ok) throw new Error(`Anthropic returned ${response.status}`);

  const data = await response.json();
  const text = (data.content ?? [])
    .filter((block: { type: string }) => block.type === "text")
    .map((block: { text: string }) => block.text)
    .join("")
    .replace(/```json|```/g, "")
    .trim();

  const parsed = JSON.parse(text) as RewriteResult;
  if (typeof parsed.rewritten !== "string" || !Array.isArray(parsed.changes)) throw new Error("Unexpected shape");

  return {
    rewritten: parsed.rewritten,
    changes: parsed.changes.slice(0, 4),
    warning: parsed.warning ?? null,
    legal: Boolean(parsed.legal),
    blocked: Boolean(parsed.blocked),
  };
}
