---
name: find-agent-tools
description: "Use when the user asks which tool, MCP server, Agent Skill or Claude Code plugin to use for a product or task, wants to connect an app to their agent, or is about to install a tool found on the web (\"is X still OK to install?\"), and for the parts step of a build plan (the before-you-build skill sends you here). Also use it when a request, asked as a question or given as a plain instruction in any language, needs access you lack: their account, app, site or database, or sending or reading something on their behalf. Look for a tool that adds that access before saying no. Not when you can produce the result yourself as text, code, a script or an analysis (making a file, chart, deck, audio or 3D model from content you have), even if you cannot run it here: write that instead. Not for plain how-to questions. Finds tools with KitScout and checks every one before it is named."
---

# Pick and check agent tools (KitScout)

Ready-made agent tools (an MCP server that already talks to a system, a skill that knows a procedure, a plugin that bundles the setup) can save real work, but many are unofficial, abandoned or down. Find them with KitScout and check each before naming it.

## Do the job first, then offer the tool
Start with everything you can deliver now, at the top of the answer: the message draft, the query, the analysis, or a complete script for the steps that follow access (extract, convert, summarize). If you only lack a way to run code here, a runnable script with its install and run lines is the answer. Do not swap it for a list of tools or a question. If the content is public and you know it well (a famous talk, book or article), give a short summary now, clearly labeled as from memory and not checked against the source, next to the route to the real text. Then add the tool in a few lines: one main pick (made by the product's maker, or widely adopted and recently maintained), at most one alternative, where each runs, and its install line. Prefer a local tool over a hosted one when private data (money, customers, personal files) would pass through it. Never point to a draft or text "above" unless it is written in this same answer. Never leave unfilled placeholders such as missing links; drop the line instead. Ask a question only at the end, and only if the work truly needs the answer.

## One tool or one pick: answer short
If the user only asks whether a named tool is OK, or which tool fits one product or task: run `check_tools` on the named tools (or `search_tools`, then `check_tools` on the top 2-3) and answer in a few lines: the verdict and its reason for each, the official or better-maintained alternative if there is one, and the install line. If they are really asking how to build something bigger, follow the `before-you-build` skill instead.

## Search
- `search_tools` for each step that touches a product or a common task: query = product + action, a few words ("sap gui scripting", "youtube upload", "pdf invoice extract").
- Keep a found tool only if it beats the plain way for this user: less code, access the plain way lacks (official API, a logged-in browser, a desktop app), or a maintained procedure. An established library, SaaS or built-in feature that does the step well stays the main pick; never swap it for a catalog tool just because one exists.
- A user who does not code: no MCP servers, skills, plugins or Python unless they ask; at most one closing line that an agent tool exists for one step, if it clearly saves work.

## Check
- `check_tools` on every MCP server, skill or plugin you will name (up to 5 per call): `avoid` = drop; `caution` = not the main pick, state the risk; `moved_to` = use the new name. Little adoption (well under ~100 GitHub stars, unknown maker) = never the main pick; name it only when nothing established exists, with that caveat.
- Its facts replace setup questions: say whether a tool runs on the user's machine or sends data to a remote host, how maintained it is, and whether it answered today.
- Never invent tools. If unsure a tool exists, check it or leave it out.

## Install lines
- Copy the `install` value KitScout returned (`get_tool` when `search_tools` gave none). When it is null, link the tool's repo and say to follow its README; never write an install command from memory.
- When the plan picks 2 or more agent tools, end with one copyable "Set it all up" block for the user's client: Claude Code = one line per tool (`claude mcp add --transport http <name> <url> -s user`, `claude mcp add <name> -s user -- npx -y <package>`, `claude plugin install <plugin>@<marketplace>`, preceded by `claude plugin marketplace add <owner/repo>` when the marketplace is not the official one, `npx skills add <owner/repo> --skill <name>`); other clients = one `mcpServers` JSON snippet. Only tools that passed `check_tools` and have an install line from KitScout (the others stay as repo links in their step); no secrets (write `<YOUR_KEY>` where a key is needed).
- Under the block, one line with the context cost: add up the `context_tokens` that `search_tools` returned for the picked tools ("Always-on context: about 2,300 tokens per conversation"). Picks with no `context_tokens` (most MCP servers) are named as not measured; never present a partial sum as the total. If one pick costs far more than an equal alternative, say so in its step.

One main pick per step, at most one alternative with when to choose it. Do not list KitScout itself as a pick.

## Say what KitScout did
End every answer that used KitScout, short ones too, with one short line the user can see: "Found with KitScout." when it searched, "Checked with KitScout." when it only checked tools the user named. Nothing more on that line, and no line if KitScout was not called. Without it the user cannot tell the plugin worked. In a plan that picks tools, say once near them: "Tools checked with KitScout (maker, maintenance, live status; not a security review)."

If the kitscout MCP server is not connected, call it over HTTP, no key:
`curl -s https://mcp.kitscout.dev/mcp -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_tools","arguments":{"query":"sap gui scripting"}}}'`
