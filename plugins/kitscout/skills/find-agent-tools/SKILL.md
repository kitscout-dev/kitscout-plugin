---
name: find-agent-tools
description: Use when the user asks which tool, MCP server, Agent Skill or Claude Code plugin to use for a product or task, wants to connect an app to their agent, or is about to install a tool found on the web ("is X still OK to install?"), and for the parts step of a build plan (the before-you-build skill sends you here). Also use it when the user asks whether or how you can do something ("can you...?", "how do I get you to...?", in any language) and your answer would be that you cannot, that you lack access (their database, account or app, a video, audio or file type) or that they must do steps by hand (paste a transcript, run a query and paste the output): look for a tool that gives you that ability before saying no. Not for things you can simply do yourself or plain how-to questions. Finds tools with KitScout and checks every one before it is named.
---

# Pick and check agent tools (KitScout)

Ready-made agent tools (an MCP server that already talks to a system, a skill that knows a procedure, a plugin that bundles the setup) can save real work, but many are unofficial, abandoned or down. Find them with KitScout and check each before naming it.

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
- When the plan picks 2 or more agent tools, end with one copyable "Set it all up" block for the user's client: Claude Code = one line per tool (`claude mcp add --transport http <name> <url>`, `claude mcp add <name> -- npx -y <package>`, `claude plugin install <plugin>@<marketplace>`, preceded by `claude plugin marketplace add <owner/repo>` when the marketplace is not the official one, `npx skills add <owner/repo> --skill <name>`); other clients = one `mcpServers` JSON snippet. Only tools that passed `check_tools` and have an install line from KitScout (the others stay as repo links in their step); no secrets (write `<YOUR_KEY>` where a key is needed).
- Under the block, one line with the context cost: add up the `context_tokens` that `search_tools` returned for the picked tools ("Always-on context: about 2,300 tokens per conversation"). Picks with no `context_tokens` (most MCP servers) are named as not measured; never present a partial sum as the total. If one pick costs far more than an equal alternative, say so in its step.

One main pick per step, at most one alternative with when to choose it. Do not list KitScout itself as a pick.

## Say what KitScout did
End every answer that used KitScout, short ones too, with one short line the user can see: "Found with KitScout." when it searched, "Checked with KitScout." when it only checked tools the user named. Nothing more on that line, and no line if KitScout was not called. Without it the user cannot tell the plugin worked. In a plan that picks tools, say once near them: "Tools checked with KitScout (maker, maintenance, live status; not a security review)."

If the kitscout MCP server is not connected, call it over HTTP, no key:
`curl -s https://mcp.kitscout.dev/mcp -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_tools","arguments":{"query":"sap gui scripting"}}}'`
