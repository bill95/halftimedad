/**
 * Public answer pages at /answers/<slug>.
 *
 * Each one is shaped around a question a dad actually types into Google or
 * asks ChatGPT, answered plainly in the first few sentences so search engines
 * and AI assistants can quote it, then pointed at a free tool.
 *
 * Rules for these pages:
 *   - General, practical guidance in the "we" voice. No first-person stories
 *     unless they come from Bill (library content comes from his experience).
 *   - Never legal advice. Every page ends with the legal notice, and any part
 *     that depends on the law points to an attorney instead of answering.
 *   - published: false renders a noindex draft for review at its URL, and
 *     keeps it out of the sitemap and the /answers index. Flip to true once
 *     Bill has read and approved it.
 */

export type Answer = {
  slug: string;
  question: string;
  /** Two or three sentences. The part an assistant quotes. */
  short: string;
  /** Markdown: ## headings, paragraphs, lists. */
  body: string;
  /** Where the page sends him next. */
  tool: { href: string; label: string; pitch: string };
  /** Shown above the legal notice: the part of this topic that is a legal question. */
  legalEdge: string;
  published: boolean;
  updated: string;
};

export const ANSWERS: Answer[] = [
  {
    slug: "how-to-respond-to-a-hostile-text-from-your-ex",
    question: "How do I respond to a hostile text from my ex?",
    short:
      "Wait before you answer, then reply only to the part that needs a reply: the facts, the logistics, the kids. Leave the accusations and the tone alone. Two to four calm sentences that a judge, your kids, or your future self could read without wincing is almost always the right length.",
    body: `## Wait first

Unless the message is about a child's safety or a pickup in the next hour, it can wait. An hour is good. Overnight is often better. The first reply you want to send is usually the one that keeps the argument going.

## Find the one part that needs an answer

Most hostile messages are a small question wrapped in a lot of heat. Read it once and pull out the part that actually needs a response: a time, a place, a yes or no, a fact about the kids. That is the whole job.

## Leave the rest alone

You do not have to correct every characterization or defend yourself against every line. Answering the accusations tells the other person those lines work. Not answering them is not agreeing with them.

## Keep it short, factual, and unremarkable

- Two to four sentences.
- Facts, times, and specifics only.
- No sarcasm, no "you always" or "you never", no history.
- No threats, and no mention of lawyers or court in a logistics message.
- Friendly enough to be boring. Not warm, not cold.

## Assume it will be read by someone else

Co-parenting messages get screenshotted, forwarded, and sometimes printed. Write every reply as if a stranger who cares about your kids will read it someday. If you would be fine with that, send it.

## When not to reply at all

If a message is purely venting, has no question in it, and nothing is changing for the kids, it may not need a reply. If it does need an acknowledgment, "Got it." is a complete sentence.`,
    tool: {
      href: "/#script",
      label: "Try The Script",
      pitch: "Paste the message you got, or the one you are about to send, and get back a calm version you can send as is. Free, and nothing you type is saved.",
    },
    legalEdge:
      "If the message mentions changing the custody schedule, child support, moving away with the kids, or going back to court, the wording of your reply can matter legally. Talk to a family law attorney before you answer that part.",
    published: false,
    updated: "2026-11-09",
  },
  {
    slug: "what-to-tell-your-kids-about-divorce",
    question: "What should I tell my kids about the divorce?",
    short:
      "Tell them together if you can, keep it short, and keep it true: both parents love them, this is a grown-up decision, it is not their fault, and here is what will stay the same. Leave out the reasons, the blame, and the adult details. Then let them ask questions, today and for weeks after.",
    body: `## What every kid needs to hear

- Both parents love them, and that is not changing.
- This is a grown-up decision. They did not cause it and they cannot fix it.
- What stays the same: their school, their friends, their stuff, whatever is true.
- What is changing, in concrete terms they can picture.
- They can feel however they feel about it, and they can ask anything.

## What to leave out

The reasons, who decided, money, the legal process, and anything that makes one parent the villain. Kids hear criticism of their other parent as criticism of half of themselves.

## Match it to their age

Younger kids need the routine more than the reasons: where they will sleep, who picks them up. School-age kids often worry it is their fault, so say plainly that it is not. Teenagers will notice if they are being handled. Be honest in a few words, ask for their input where it is genuinely their choice, and be clear about what is not.

## Tell them together if you can

If you and their other parent can manage one calm conversation together, it tells the kids you are both still their parents. If that is not possible, use the same basic words so the story matches.

## It is a conversation, not a speech

Expect the questions to come later, at bedtime or in the car. Short, true answers, repeated as often as needed, do more than one perfect talk.`,
    tool: {
      href: "/tell-the-kids",
      label: "Find the words",
      pitch: "Pick the moment and their ages and get words you can say out loud, the questions they are likely to ask, and what to leave out. Free and private.",
    },
    legalEdge:
      "If you are not sure yet what the schedule will be, do not promise one. What the custody arrangement will look like is a legal question, and it is worth an answer from a family law attorney or mediator before you tell the kids.",
    published: false,
    updated: "2026-11-09",
  },
  {
    slug: "how-to-tell-kids-you-are-moving-out",
    question: "How do I tell my kids I'm moving out?",
    short:
      "Tell them before the move, not on moving day, and tell them where you are going and when they will be with you. Say it is a grown-up decision, that it is not their fault, and that you are still their dad every day of the week. Then show them, by keeping the first visits and calls exactly when you said you would.",
    body: `## Timing

A few days to a couple of weeks before the move is usually right. Long enough to ask questions and get used to it, short enough that it does not hang over them for months. Avoid right before school or bedtime if you can.

## Make it concrete

Kids handle change better when they can picture it. Tell them:

- Where you are going, and whether they will have a room or a bed there.
- When they will be with you next.
- How they can reach you when they are not.

If they can see the new place before they stay there, that helps.

## What to say about why

Keep it to one true sentence: something like "Mom and I have decided we will be better parents living in two homes." Do not explain who decided or what went wrong.

## What not to do

- Do not ask them to choose where they want to live.
- Do not ask them to keep anything from their other parent.
- Do not promise a schedule that is not settled yet.
- Do not let them feel responsible for how you are doing.

## The first few weeks matter most

The talk sets expectations. Keeping them is what builds trust. Show up exactly when you said you would, call when you said you would, and keep the new place boring and predictable for a while.`,
    tool: {
      href: "/tell-the-kids",
      label: "Find the words",
      pitch: "Pick \"One of us is moving out\" and their ages, and get words written for that conversation. Free and private.",
    },
    legalEdge:
      "Moving out of the family home can affect custody and property in some states, and the timing can matter. Talk to a family law attorney before you move, not after.",
    published: false,
    updated: "2026-11-09",
  },
  {
    slug: "why-divorced-dads-dont-talk-about-it",
    question: "Why don't divorced dads talk about it?",
    short:
      "Most do the hard part alone. Men lean on their wife as their main confidant more than women lean on their husband, so divorce often takes away the one person they talked to, and fewer men have close friends than a generation ago. The research also shows men do real work after a breakup, reading, searching and leaning on a few people, just where nobody sees it. The fix is small: say it out loud to one or two people who can hold it.",
    body: `Scroll for five minutes and you will find her side of divorce. The kitchen-counter videos. The healing arcs. It is a whole genre, and plenty of it is honest. Now try to find his side. You will mostly get silence. Or anger.

That is not because men are not going through it. They are going through it quietly. We call it the quiet half, and it usually runs in four stages: silence, anger, acceptance and moving on. A lot of dads go through all four without saying a word out loud, publicly or privately.

## Silence: the person he talked to is gone

When married people hit a personal problem, most turn to their spouse first, but men lean on that one person more. In a 2021 national survey, 85% of married men said their spouse was the first person they would go to, compared with 72% of married women. Divorce takes that person away, often at the exact moment he needs one most.

The backup network is thinner than it used to be. In 1990, 3% of American men said they had no close friends. By 2021 it was 15%. Among single men, it was 1 in 5. So the silence is not always a choice. Sometimes there is just nobody left on the list.

## Different clocks

Women start about two thirds of divorces. A Stanford study put it at 69%, which matches research going back to the 1940s. That is not an accusation, and nobody is the villain here. But it often means two people are on different clocks. One may have been working through the ending for a long time. The other may be starting from zero on the day it becomes real.

If that is you, you are not behind. You are just starting later.

## Not talking, even in private

In a 2025 UK survey, fewer than half of men (49%) said they were comfortable talking to friends about their mental health, and 29% of men had ever been to therapy, compared with 41% of women. The men who did go found it just as helpful as the women did. The hard part is not the help. It is the first step.

In the US the gap looks similar: 16% of men say they would be likely to turn to a mental health professional, versus 22% of women.

## Anger: the loud part of the quiet half

Anger is the stage people actually see. The late-night text. The comment section. In our view, a lot of that anger is grief with nowhere to go. In co-parenting it is expensive: the angry message gets screenshotted, and the calm one gets forgotten, which is exactly what you want.

You do not have to stop feeling it. You just have to stop sending it at 10pm. Write the first draft, sleep on it, and send the second one.

## The part nobody posts about

A large US study found that divorced and separated men had more than twice the suicide risk of married men, with no significant difference among women. A follow-up analysis put divorced men at roughly nine times the rate of divorced women. Some researchers, including the VA, note that the evidence on the gender gap is mixed. Either way, the risk after divorce is real.

If you are in a dark place right now, call or text 988 in the US, any time. You do not need a reason that sounds big enough. If someone you know has gone quiet after a split, check on him. A text counts.

## The good news: men do the work

The stereotype says men avoid help. A 2022 University of British Columbia study of 47 men after a breakup found something better. Most did a lot of solitary work: reading, searching online, thinking it through, leaning on a few trusted people. Some joined men's groups or new activities. Many eventually went to therapy, though often only once things hit a crisis.

The work is real. It just happens at 1am, where nobody sees it. That counts, and it is also the reason not to wait for the crisis.

## A third option

Between silence and anger there is a third option: say it out loud, to the right people. Not online, not to the whole group chat. To one or two people who can actually hold it.

1. **Tell one person.** One friend, one brother, one guy from work. 'Rough stretch, can we grab a beer' is enough.
2. **Write it before you send it.** Draft the hard message somewhere else first. The Script turns the first draft into one you will not regret.
3. **Count the good days.** Most dads can list every bad exchange from the last year. Almost nobody tracks the calm ones. The Peace Monitor does, privately, and it is not a scoreboard against anyone.
4. **Find your village.** Other dads a few steps ahead of you, and a few behind.

Her side of divorce has a genre. His side has the data. You do not have to post about it. You just need somewhere to put it.

HalfTimeDad offers support tools and community, not therapy or medical advice. If you are in crisis, call or text 988 (US).

## Sources

- Survey Center on American Life, The State of American Friendship (2021) and Men's Social Circles are Shrinking (2021).
- Rosenfeld, M. (2015). Who Wants the Breakup? Gender and Breakup in Heterosexual Couples. American Sociological Association.
- BACP and YouGov (2025). Men's attitudes to therapy.
- Pew Research Center (2025). Where men and women turn for emotional support.
- Kposowa, A. J. (2000). Marital status and suicide in the National Longitudinal Mortality Study. Journal of Epidemiology and Community Health, 54, 254 to 261. Kposowa, A. J. (2003). Divorce and suicide risk. Journal of Epidemiology and Community Health, 57, 993.
- VA Suicide Prevention. Divorce, Separation and Suicide Risk.
- Oliffe, J. L. et al. (2022). Mapping men's mental health help-seeking after an intimate partner relationship break-up. Qualitative Health Research, 32(10).`,
    tool: {
      href: "/peace-monitor",
      label: "Start the Peace Monitor",
      pitch: "Count the calm days, privately. Free to start, and it is not a scoreboard against anyone.",
    },
    legalEdge:
      "If you are in the middle of a custody case, ask your attorney before you talk about the divorce online or in writing. What you post or send can come up in court.",
    published: false,
    updated: "2026-12-30",
  },
];

export const PUBLISHED_ANSWERS = ANSWERS.filter((answer) => answer.published);

export function getAnswer(slug: string) {
  return ANSWERS.find((answer) => answer.slug === slug) ?? null;
}
