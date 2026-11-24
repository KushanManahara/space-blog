# Writing article titles

A title has one job: earn the reader's curiosity honestly. It should sound like a sharp human editor wrote it for a magazine or engineering publication, not like a table-of-contents label or an AI summary of the whole piece.

## Core principles

1. **Short and memorable beats long and descriptive.** Aim for roughly 3 to 8 words. On Space, titles under 52 characters keep `" · Space"` cleanly in browser tabs and search snippets; lead with the strongest words either way.
2. **Create curiosity without clickbait.** Open a real question, tension, or surprise that the article genuinely answers. Never tease a mystery the post doesn't resolve, and never exaggerate to sound dramatic.
3. **Focus on one sharp angle.** Build the title around the article's single most interesting insight, story, trade-off, or observation. Don't try to summarize the entire piece in the headline; let the `dek` carry the scope and payoff.
4. **Skip predictable AI patterns.** Avoid `Topic: Subtitle` constructions, unnecessary colons, key-value-style labels, and generic filler such as `"A Complete Guide"`, `"Everything You Need to Know"`, `"Deep Dive Into"`, `"Understanding X"`, or `"Lessons Learned"`.
5. **Vary structures naturally.** Don't repeat the same headline template across consecutive posts. Let each article's own story pick the shape.
6. **Keep every fact accurate.** When a title uses a number, statistic, date, benchmark, or claim, it must match the verified evidence in the article. Never round misleadingly or stretch a claim for punch.
7. **Leave published titles alone unless asked.** Existing posts on Space keep their titles (and always keep their slugs) unless the user explicitly asks to retitle them.

## Patterns that work (vary them)

Use these as inspiration, not as a fixed template list:

- **The sharpest framing:** `GTA VI's $3.79 Billion Gamble`
- **A concrete surprise or failure:** `rclone Said 100% Transferred. Nothing Had Moved.`
- **A crisp "why" or mechanism:** `Why ReLU Replaced Sigmoid`
- **A specific phenomenon or edge case:** `When Softmax Overflows`
- **A direct observation or trade-off:** `The Hidden Cost of Small Batches`
- **A plain, vivid subject:** `Inside a B-Tree Page Split`

## Before and after

| Avoid                                                  | Prefer                                             | Why it works better                                                                                           |
| ------------------------------------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `GTA VI at $3.79B: Records, Trade-Offs, and Lessons`   | `GTA VI's $3.79 Billion Gamble`                    | Drops the colon and list-of-sections; leads with the central tension while keeping the verified figure exact. |
| `Docker Networking: A Complete Guide`                  | `Why Two Containers Can't See Each Other`          | Cuts generic "complete guide" filler and opens on the real problem the reader cares about.                    |
| `Activation Functions: Everything You Need to Know`    | `Why ReLU Replaced Sigmoid`                        | Names the concrete turning point instead of promising an impossible encyclopedia.                             |
| `Understanding Transformer Attention Mechanisms`       | `What Attention Actually Computes`                 | Shorter, sharper, and promises real mechanics instead of a vague overview.                                    |
| `RAG vs CAG: Key Differences, Benefits, and Use Cases` | `When to Skip RAG and Load the Whole Context`      | Focuses on the actual engineering decision instead of a key-value outline.                                    |
| `rclone: Lessons Learned From a Failed Sync`           | `rclone Said 100% Transferred. Nothing Had Moved.` | Leads with the memorable incident instead of hiding it behind a colon.                                        |

## How the title and dek split the work

- **Title:** Hooks with the sharpest insight, tension, or question. Short, punchy, memorable.
- **Dek:** Explains the concrete scope and payoff in one or two direct sentences.

> **Title:** `GTA VI's $3.79 Billion Gamble`
>
> **Dek:** How Rockstar's record budget shaped RAGE 9's streaming architecture, console trade-offs, and the engineering bets behind open-world scale.

Because the `dek` sits right beneath the title on cards and article pages, the title never has to carry every subtopic.

## When a colon is still acceptable

A colon is rare, not forbidden forever. Use one only when quoting an official title that contains a colon, or when two short halves genuinely cannot be written more cleanly without it. Even then, test a colon-free version first.

## Quick 5-question check before finalizing

Draft 3 to 5 candidates **after** writing the article (when you know the real sharpest point), then check your favorite:

1. Could a reader remember and repeat this title after hearing it once?
2. Does it avoid `Topic: Subtitle`, unnecessary colons, and generic "guide / everything you need to know" phrasing?
3. Does it focus on one compelling angle instead of listing everything in the post?
4. Is every figure, name, and claim 100% factually accurate?
5. Does its structure feel fresh compared with the last few published posts?
