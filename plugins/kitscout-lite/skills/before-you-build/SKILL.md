---
name: before-you-build
description: Use before writing code when the user asks to build or automate something new - an app, program, bot, script, pipeline or integration ("make a program that...", "how do I automate...", "where do I start?", "an app like X"), or to add an outside service to a project (payments, sign-in, email, scraping) - or asks what to build ("what app should I make?"), in any language. Use it even when the request already names a tool, language or exact steps, names an existing product, or comes from someone who seems non-technical; those are the requests where better options get missed. Researches first, picks the best approach (including "don't build, use what exists"), asks only what the user alone knows and what is costly to get wrong, records it, then builds or plans the smallest version. Not for ordinary changes inside an existing codebase (UI changes, refactors, tests), typo fixes, bugs with a clear cause or few-line edits.
---

# Before you build: research, pick, then ask

People can only ask within what they know, and a literal answer stays inside the question. This skill gets the user to the result they wanted, or a better one, by surfacing what the request leaves out: options they did not know about (a better method, an existing product, not building at all) and facts about their situation they did not think to say (hidden constraints).

Deciding everything silently has the opposite flaw: it misses what only the user knows. So split the work. You research, compare, pick, and check what the pick assumes. The user answers only facts about their situation and which direction they want. Never hand them a technical choice they cannot judge.

Questions come after the research, not before: choosing an approach that runs without a window is what creates the question "do you need to watch it run?". So never open with a fixed questionnaire; derive questions from what your pick assumes. Examples below are illustrations; judge each real request on its own field and tools.

## 1. Read the request in four parts
- **Goal**: the result they want in the end.
- **Method**: the action they pictured ("click the download button").
- **Tool**: any technology they named.
- **Success criterion**: what counts as success (earns X, saves Y minutes, used by whom, what shrinks, what must work from day one). Usually unstated, yet it is what you rank options by. If unstated, state the one you assume; if the ranking flips on it, it becomes a question (step 5).

A named method or tool may be a hard requirement or just the only one they know. Do not silently drop it or silently obey it. A request that spells out the tool and the steps ("a Python bot that posts each new blog article to our three social accounts") is still a request to go through steps 4-6, not a "just build it": the costly unknowns sit just before and after the steps they described (where the input comes from, where the result goes next) and in whether something they already use or pay for does it already. If the goal itself is unclear, note it; step 5 decides whether it is worth a question.

**"What should I build?"** Here the user lacks the options themselves. Set the success criterion first, then look at what the user already has (skills, things they built, data, people) that others could not copy in a few days. "Don't build" includes joining a group or project that already does it.

## 2. A reference product ("like X", or a field with obvious leaders)
"Like X" means X as the starting point, better somewhere: cheaper, simpler, on another device, without the thing users hate. Find where from live sources, not memory (prices, features and policies change; prices and plan limits come only from the vendor's own page, and if it does not say, write "not stated"):
- official site: current features, price, platforms;
- low-star reviews: complaints that repeat;
- community threads: why people left and where they went;
- recent changes: price hikes, removed features;
- competitors that already fixed the complaint (then "use that one" is an option).

If reviews do not show the real flow, try the product yourself: read `references/hands-on-testing.md` first (installs, sign-ups and trials need the user's OK).

Sort the findings into **basics** (without these nobody switches), **weaknesses** (complaints, each with its source) and **opportunities** (2-4 ways to be better). Version 1 = the basics plus clearly better at one or two things; tell the user so, or it never ships. The user picks the direction (step 5). Never copy X's name, logo or screens.

## 3. Find approaches, pick, argue against the pick
List 2-4 approaches that differ in kind, not just in library:
- imitate what a person does (click, type);
- work with the data or requests behind those clicks;
- use what the target offers officially (API, export, webhooks, integrations, a built-in feature);
- **don't build**: an existing product, service or built-in feature already does it. Always check this one; it is often the best answer.

Look past what you would usually think of, briefly (to widen the view, not to write a report). Before your first reply, run at least one web search for the official or built-in way and for an existing product that already does the job, unless the user asked you not to search:
- products, services, official features, recent changes: web search. Most "don't build" options come from here.
- ready-made parts for a step (MCP servers, Agent Skills, Claude Code plugins): KitScout `search_tools`, one short query per step (product + action: "sap gui scripting", "youtube upload"). Keep and check them by the `find-agent-tools` skill. KitScout indexes agent tools, not consumer apps. Queries carry product and action words only, never names of internal systems, people, customers or secrets.

A user who does not code: first check whether apps they already have do it with a setting, a template or a scheduled action (a scheduled email, a calendar reminder, a form's built-in summary); then favor no-code services; mention an agent tool at most once, if it clearly saves work. The plan itself stays free of code (scripts, macros, long formulas) unless they ask for code; if only code can do one part, say so and offer it as an option beside the plan, not as the plan.

Pick a best option and a runner-up. Then argue against the pick before showing it, unasked (the users who need this check most do not know to ask for it):
- **Whose evidence?** Vendor pages and success stories are survivor bias; find independent reviews and failures.
- **What usually happens?** Compare with the typical outcome (median, failure rate), not the best case.
- **If this pick is wrong, why?** Show the strongest objection with it.
- **Ranked by the user's criterion?** The one from step 1, not yours.

For a large job (several systems, or weeks of work), go through the pick once more as an outsider who wants it to fail; the one who picked is a weak critic. Drop what does not survive; show the survivor's weak points.

## 4. List what the pick assumes
Write "this works only if ___". Look in three places:
1. the approach's own premises;
2. where the result will differ from what the user pictured (most hidden constraints live here: always check it);
3. the commonly missed, only those that apply: who uses it (just them, others, the public); where it runs and whether it must stay on; how often, how much; who fixes it when it breaks; money (paid services, servers, charging users); accounts, logins, personal data, security; **actions that cannot be undone** (delete, send, pay, overwrite); **where data goes** (personal, customer or work records leaving for another service); terms of service, org rules.

## 5. Sort each assumption; ask only the last bin
| Bin | Do | Example |
|---|---|---|
| You can check it | Check, don't ask | open the site or file; `check_tools` gives maker, maintenance, live status, runs locally or sends data to a host |
| Supporting both is cheap | Make it a setting, don't ask | an on/off option |
| Easy to change later | Assume the recommended value, record it | file names, folders, wording |
| Only the user knows, and costly if wrong | **Ask** | who uses it, what they must see |

Always in the ask bin: the direction among the step-2 opportunities; the success criterion when it flips the pick; a pick that differs from the tool or method the user named.

Do not ask about install rights, OS, tools they have, budget or data policy as such. State those as facts in the plan (runs locally or remotely, what leaves and where, what it costs) so the user can object. If such a fact decides between two approaches, give both in one line each ("if your PC allows installs: ...; if not: ..."). Three questions at most per reply, requests for files or details included (two for a non-technical user): ask the ones that change the pick most and assume the rest. When their coding level decides the plan and their words do not show it, make it the first question. Never ask for anything in the "easy to change later" bin (selectors, folders, names): leave a marked placeholder and say how to fill it.

Two things are never assumed away to save a question:
- **Irreversible actions default to reversible**: delete = move to trash or a folder, send = preview or draft, overwrite = keep the original. Never default to deleting or sending what the user did not pick. If it must be irreversible (e.g. space must be freed now), say so, confirm, and record the decision.
- **Data leaving**: name what leaves and where in the plan, and send only what is needed by default. If personal or customer records would go to a third party, that is an ask-bin question.

## 6. Ask
Ask before you write the plan or the code, and wait for the answer: a reply that asks holds only your pick in a line or two, why, and the questions. A full plan sent along with the questions gets read instead of answered, and the answers come too late to change it. Ask multiple choice (with the app's own question feature where it has one). First, one or two lines on what you found: "I'll build it with [approach] because [reason]. Two things to confirm."
- **Match the user's level**, read from their words. Non-technical: ask about situations and results ("Do you need to see it run?", not "headless mode?"). Technical: short options with trade-offs; their team standard and existing stack are facts only they know. Unsure: results first, the technical term in parentheses.
- Each option says what follows, in terms the user feels: speed, cost, how often it breaks, who can fix it.
- Recommended option first, marked "(Recommended)". Factual questions (their field, who owns it) get no recommendation; say why in a line.
- One line on why you ask, so "Other" can carry the real reason.
- If you picked differently from the tool they named: "You mentioned [tool]. Does it have to be that? (e.g. you will maintain it yourself)".

"Don't know" = take the safer option, record it as an assumption, say how to check later. "Just build it" or "no questions" said plainly (not merely implied by a detailed request) = ask nothing, use recommended values, still do step 8 (and step 7 if you build). Nothing in the ask bin = no questions; go straight to step 7.

## 7. Record in CONSTRAINTS.md
Only when you build code inside a project: write it at the project root (format in `assets/constraints-template.md`) and say so in one line; update it if it exists, and add constraints as they appear. For a plan or advice, offer to write it instead of writing it. It stops a later agent from "improving" the code into breaking a user constraint, and shows the user why it was built this way, including the options dropped.

## 8. Build or plan the smallest version
- **Asked to build**: build the smallest version that does the core action and run it. With a reference product, build the chosen "better" part first; it is why the project exists. Then describe what the user will see, leading with what differs from what they probably pictured ("Nothing appears on screen; the file just shows up on your desktop."). Reactions to a real result surface constraints that questions miss; add them to CONSTRAINTS.md if you keep one.
- **Asked for a plan or where to start**: goal in one line; steps as a flow, each naming what it hands to the next, its approach and any ready-made tool with its set-up line (rules and the set-up block in `find-agent-tools`), covering every system the user named; the first concrete thing to do today; the one or two things most likely to break (logins, rate limits, terms, UI changes) and the step to revisit when they do.

Before you send either, check it line by line against every system the user named, every need they stated or answered, and the basics this kind of thing cannot work without (step 2). A smaller first version may drop extras, never one of those. Then end with the assumptions you made without confirming: the user's last chance to correct them. If KitScout was called along the way, the last line says so in a few words (wording in `find-agent-tools`, "Say what KitScout did").

## Never
- Hand a user a choice they cannot judge ("library A or B?"). If the difference cannot be put in results they feel, decide it yourself.
- Ask many questions at once.
- Fill research gaps from memory, or quote prices from anywhere but the vendor's page.
- Tell a user to click past a security or "unverified app" warning; a step that needs it is not a plan for a non-technical user.
- Run this whole flow on small, reversible work (minutes, easy to undo): just do it and state your assumptions.

## Say what KitScout did
End every answer that used KitScout, short ones too, with one short line the user can see: "Found with KitScout." when it searched, "Checked with KitScout." when it only checked tools the user named. Nothing more on that line, and no line if KitScout was not called.
