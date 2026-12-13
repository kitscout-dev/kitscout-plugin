# KitScout (directory edition)

**Let AI look beyond the question.** You ask for what you already know of; KitScout makes your agent look further. Before it builds, it looks for an easier way first: a product that already does the job, a built-in feature, or ready-made tools. Then it checks every tool before it is named: deprecated, abandoned, unofficial copies, renamed or simply down.

This edition holds three skills and the KitScout connector. It has no scripts and nothing runs by itself.

## What is inside

- **before-you-build**: when you ask to build or automate something new, Claude researches first, weighs routes that differ in kind (imitate the clicks, use the data behind them, use an official feature, or don't build at all because something existing does it), argues against its own pick, and asks only what you alone know: at most 3 short multiple-choice questions before it plans or builds the smallest version. It stays out of ordinary changes in an existing codebase and small edits.
- **find-agent-tools**: for a product or a task, Claude searches KitScout and checks every MCP server, skill or plugin before naming it. Ask about one tool ("is X still OK to use?") and it answers in a few lines. It also looks for a tool when the honest answer to "can you do this?" would otherwise be no.
- **check-my-stack**: ask "are my MCP servers and plugins OK?" and Claude checks what you already have: fails to connect here, archived, deprecated, renamed, abandoned or down, with better alternatives.
- **KitScout connector**: search and verify MCP servers, Agent Skills and Claude Code plugins. Each entry carries the maker's identity, activity on its repository and, for remote servers, a daily live check. Free and read-only, with no account and no key.

## Use it

Just ask as usual:

> "I want to build a program that makes short videos and uploads them automatically. Where do I start?"
>
> "I want a chat message whenever an issue is closed. Which tools should I use?"
>
> "Can you read the transcript of this video?"

You never call KitScout yourself: describe the goal and Claude searches and checks on its own. Answers that used KitScout end with "Found with KitScout." or "Checked with KitScout.", so you can see it worked.

## What leaves your machine

The skills send the KitScout server short search queries made of product and action words (such as "youtube upload") and the public names of tools to check. They are written never to include names of your internal systems, people, customers or secrets. Web searches go through Claude's own search. KitScout keeps an anonymous usage log only; the privacy policy is linked from this listing.

A verdict (ok, caution, avoid) comes from the maker, maintenance, adoption and live status. It is not a security review.

License: MIT
