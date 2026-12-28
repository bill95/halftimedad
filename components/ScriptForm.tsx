"use client";

import { useState } from "react";
import Link from "next/link";
import { CHANNELS, MODES, OUTCOMES, FREE_MONTHLY_LIMIT, type Channel, type Outcome, type ScriptMode } from "@/lib/script/options";
import { trackClient } from "@/components/Attribution";
import NotLegalAdvice from "@/components/NotLegalAdvice";
import SaveCard from "@/components/SaveCard";

/**
 * The homepage example: a draft a dad might be about to send, and the kind of
 * rewrite The Script gives back. Illustrative, written by us, not a real
 * member's message. Keeps the other parent unnamed and nobody the villain.
 */
const EXAMPLE = {
  before:
    "40 minutes late AGAIN. The kids sat by the door with their coats on the whole time. If you can't respect the schedule maybe we need to have lawyers sort it out.",
  after:
    "The kids were ready at 5:00 and pickup was at 5:40. Can we either keep 5:00, or text by 4:30 if you're running behind? That way they're not waiting by the door.",
};

type Result = {
  rewritten: string;
  changes: string[];
  warning: string | null;
  legal?: boolean;
  blocked: boolean;
  remaining?: number;
};

/**
 * The Script form, in two places:
 *   mode "try"    the homepage, before sign-in. One free try a day, then an
 *                 email turns into a free account (3 a month).
 *   mode "member" /member/script, signed in. Free 3 a month, members 100.
 */
export default function ScriptForm({ mode, tier = "free" }: { mode: "try" | "member"; tier?: "free" | "paid" }) {
  const [kind, setKind] = useState<ScriptMode>("draft");
  const [draft, setDraft] = useState("");
  const [answer, setAnswer] = useState("");
  const [channel, setChannel] = useState<Channel>("text");
  const [outcome, setOutcome] = useState<Outcome>("request");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [limit, setLimit] = useState<"none" | "try" | "free">("none");
  const [working, setWorking] = useState(false);
  const [copied, setCopied] = useState(false);

  const received = kind === "received";

  async function post(url: string) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: kind, draft, channel, outcome, answer }),
    });
    const body = (await response.json().catch(() => ({}))) as Partial<Result> & { message?: string; useMember?: boolean };
    return { response, body };
  }

  async function submit() {
    if (!draft.trim()) {
      setError(received ? "Paste the message you got." : "Paste the message you want to send.");
      return;
    }
    setWorking(true);
    setError("");
    setLimit("none");
    setResult(null);
    setCopied(false);

    try {
      let { response, body } = await post(mode === "try" ? "/api/script/try" : "/api/script");
      // Signed in after all: his own allowance applies.
      if (response.status === 409 && body.useMember) ({ response, body } = await post("/api/script"));

      if (response.status === 402) setLimit("free");
      else if (response.status === 429 && body.message === "used_free_try") setLimit("try");
      else if (response.status === 503 && body.message === "busy") setError("The Script is busy right now. Make a free account below and it will be there for you.");
      else if (!response.ok) setError(body.message || "That did not go through. Try again in a moment.");
      else setResult(body as Result);
    } catch {
      setError("That did not go through. Try again in a moment.");
    } finally {
      setWorking(false);
    }
  }

  async function copy() {
    if (!result) return;
    await navigator.clipboard.writeText(result.rewritten);
    setCopied(true);
    trackClient("script_copied", { mode });
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="checkin-form script-form">
      {mode === "try" && !result && !draft ? (
        <div className="script-example">
          <div className="script-example-pair">
            <p className="script-example-before">
              <span>Before</span>
              {EXAMPLE.before}
            </p>
            <p className="script-example-after">
              <span>After The Script</span>
              {EXAMPLE.after}
            </p>
          </div>
          <button
            type="button"
            className="script-example-try"
            onClick={() => {
              setKind("draft");
              setDraft(EXAMPLE.before);
              setOutcome("request");
              trackClient("script_example_loaded", { mode });
            }}
          >
            Try it with this example →
          </button>
        </div>
      ) : null}

      <fieldset className="checkin-scale">
        <legend>What are you pasting?</legend>
        <div className="checkin-scale-options">
          {MODES.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`checkin-scale-option${kind === option.value ? " selected" : ""}`}
              aria-pressed={kind === option.value}
              onClick={() => {
                if (kind === option.value) return;
                setKind(option.value);
                setResult(null);
                setError("");
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="checkin-field">
        <span>{received ? "The message you got" : "Your message"}</span>
        <textarea
          rows={mode === "try" ? 5 : 7}
          value={draft}
          placeholder={
            received
              ? "Paste what they sent. It is not saved."
              : "Type it the way you want to say it. Nobody sees this but you, and it is not saved."
          }
          onChange={(event) => {
            setDraft(event.target.value);
            if (error) setError("");
          }}
        />
      </label>

      {received ? (
        <label className="checkin-field">
          <span>What do you want to say back? (optional)</span>
          <textarea
            rows={2}
            value={answer}
            placeholder="A few words is fine: yes to Friday, no to the extra night. Leave it blank if you haven't decided."
            onChange={(event) => setAnswer(event.target.value)}
          />
        </label>
      ) : null}

      <fieldset className="checkin-scale">
        <legend>Sending it by</legend>
        <div className="checkin-scale-options">
          {CHANNELS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`checkin-scale-option${channel === option.value ? " selected" : ""}`}
              aria-pressed={channel === option.value}
              onClick={() => setChannel(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      {!received ? (
        <fieldset className="checkin-scale">
          <legend>What you need from it</legend>
          <div className="checkin-scale-options">
            {OUTCOMES.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`checkin-scale-option${outcome === option.value ? " selected" : ""}`}
                aria-pressed={outcome === option.value}
                onClick={() => setOutcome(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {error ? (
        <p className="charter-error" role="alert">
          {error}
        </p>
      ) : null}

      <button type="button" className="button button-primary" onClick={submit} disabled={working}>
        {working ? "Working on it" : received ? "Write my reply" : "Rewrite it"}
      </button>

      {mode === "member" && tier === "free" && !result && limit === "none" ? (
        <p className="script-footnote">Free accounts get {FREE_MONTHLY_LIMIT} rewrites a month. Members get it every time.</p>
      ) : null}

      {limit === "free" ? (
        <div className="member-notice">
          <p>
            You have used this month&rsquo;s {FREE_MONTHLY_LIMIT} free rewrites. Members get The Script every time they
            need it, along with the full library and the weekly check-in.
          </p>
          <p>
            <Link className="member-tile-link" href="/member/upgrade">
              See founding membership
            </Link>
          </p>
        </div>
      ) : null}

      {limit === "try" ? (
        <SaveCard
          surface="script_try"
          heading="You have used today's free try."
          body={`A free account gets you ${FREE_MONTHLY_LIMIT} rewrites a month, the Peace Monitor, and one play a week. No password, no card.`}
        />
      ) : null}

      {result ? (
        <div className="script-result">
          {result.warning ? <blockquote className="script-warning">{result.warning}</blockquote> : null}

          {!result.blocked ? (
            <div className="script-output">
              <div className="member-card-head">
                <span>{received ? "Send this back" : "Send this instead"}</span>
                <button type="button" className="script-copy" onClick={copy}>
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="script-output-body">{result.rewritten}</p>
            </div>
          ) : null}

          {result.changes.length > 0 ? (
            <div className="script-changes">
              <div className="member-card-head">
                <span>{received ? "Why it says that" : "What changed"}</span>
              </div>
              <ul>
                {result.changes.map((change, index) => (
                  <li key={index}>{change}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {result.legal ? <NotLegalAdvice variant="referral" /> : null}

          {mode === "member" && tier === "free" && typeof result.remaining === "number" ? (
            <p className="script-footnote">
              {result.remaining === 0
                ? "That was your last free rewrite this month."
                : `${result.remaining} free ${result.remaining === 1 ? "rewrite" : "rewrites"} left this month.`}
            </p>
          ) : null}

          {mode === "try" ? (
            <SaveCard
              surface="script_try"
              heading="The next one is waiting for you too."
              body={`Make a free account and you get ${FREE_MONTHLY_LIMIT} rewrites a month, the Peace Monitor, and one play a week. No password, no card.`}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
