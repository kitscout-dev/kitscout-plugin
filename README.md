# KitScout: let AI look beyond the question

[![MCP Registry](https://img.shields.io/badge/MCP%20Registry-dev.kitscout%2Fkitscout-17332D)](https://registry.modelcontextprotocol.io/v0/servers?search=dev.kitscout)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-E9B824)](#install)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-find--agent--tools-2F8A57)](plugins/kitscout/skills/find-agent-tools/SKILL.md)
[![KitScout check](https://mcp.kitscout.dev/badge?tool=https%3A%2F%2Fgithub.com%2Fkitscout-dev%2Fkitscout-plugin)](https://kitscout.dev/t/view?c=ai-agents&id=mcp:dev.kitscout/kitscout)
[![License: MIT](https://img.shields.io/badge/license-MIT-4D6A86)](LICENSE)

**Let AI look beyond the question.** You ask for what you already know of; KitScout makes your agent look further. Before it builds, it looks for an easier way first: a product that already does the job, a built-in feature, or ready-made tools. Then **it checks every tool before it gets installed**: deprecated, abandoned, unofficial copies, renamed or simply down. The checks use KitScout's index of MCP servers, Agent Skills and Claude Code plugins (publisher identity, GitHub activity, a daily live check of every remote server) plus a live call at check time.

![check_tools output: one tool to avoid, one caution with an official alternative, two ok](assets/check-tools-demo.png)

## Install

**Claude Code** (skills + MCP server + stack guard):
```
/plugin marketplace add kitscout-dev/kitscout-plugin
/plugin install kitscout@kitscout
```

Right after installing, Claude Code shows the notice "A hook reads every prompt you send". It appears because a small program of the plugin runs each time you send a message. That program does not keep or send your message. Without a connected account it ends at once; with one, it only asks KitScout whether a request you made on kitscout.dev (Install, Remove or Sync my tools) is waiting, and sends nothing for that but this computer's key. After Sync my tools the plugin sends your tool list again.

**Claude app and ChatGPT**: open KitScout [in Claude](https://claude.ai/directory/connectors/kitscout) or [in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6b1a24a9cba4819180c0f70ebfe0f4b7) and connect it.

**Other apps** (Cursor, VS Code, Codex and any MCP client): add the remote MCP server `https://mcp.kitscout.dev/mcp`. Read-only, no API key, free for personal use ([pricing](https://kitscout.dev/pricing)). Step-by-step for each app: https://kitscout.dev/mcp

**Skill only** (any agent that supports Agent Skills):
```
npx skills add kitscout-dev/kitscout-plugin --skill before-you-build
npx skills add kitscout-dev/kitscout-plugin --skill find-agent-tools
```

## Use it

Just ask your agent as usual:

> "I want to build a program that makes YouTube Shorts and uploads them automatically. Where do I start?" (the skill looks for a route you did not ask about first, asks only what you alone know, then plans the steps with the ready-made tools that already do some of them)
>
> "I want a Slack message whenever a Jira issue is closed. Which tools should I use?"
>
> "Is `@modelcontextprotocol/server-postgres` still OK to install?"

You never call KitScout's tools yourself: describe the goal and your agent searches and checks on its own.

**Before you build (plugin 1.6+).** People can only ask for what they already know of, and an agent that answers the literal request stays inside that frame. When you ask to build or automate something new, the `before-you-build` skill researches first (at least one web search, plus KitScout for ready-made parts) and weighs routes that differ in kind: imitate the clicks, use the data behind them, use the official API or a built-in feature, or don't build at all because a product or something you already have does it. It argues against its own pick, then asks only what you alone know and what is costly to get wrong (at most 3 short multiple-choice questions, before it writes the plan or code), then plans or builds the smallest version and lists the assumptions it made. It stays out of ordinary changes in an existing codebase, typo fixes and small edits. In blind tests while it was developed (three rounds, 48 build requests written by a non-Claude model, simulated users, Claude judge), its answers won 31 times against the previous version's 7, with 10 ties.

**`find-agent-tools`** finds the parts: for each step it searches KitScout and runs `check_tools` on every MCP server, skill or plugin before naming it. Ask it about one tool ("is X still OK to install?") and it answers in a few lines.

**What leaves your machine**: the skills send KitScout (`mcp.kitscout.dev`) short search queries made of product and action words (such as `youtube upload`) and the names of tools to check. They are written never to include names of your internal systems, people, customers or secrets. Web searches go through your agent's own search tool. Since plugin 1.11 a short text at the start of each session also asks your agent to search KitScout first when you ask about a tool or want something made or automated with software, to keep answers short and, where you go on working after the answer, to close with two or three things that may help you further; those that KitScout did not find it writes from what it knows, and nothing is sent anywhere for them. When Claude's last message only announces the answer ("I'm writing it up now"), a hook asks once for the answer itself: Claude Code hands it that one message on your computer, and it keeps and sends nothing. [Privacy policy](https://kitscout.dev/privacy).

## Stack guard: warned when an installed tool breaks (plugin 1.1+)

Tools you already installed change under you: makers archive or deprecate them, stop maintaining them, remote servers go down, or a server quietly stops starting on your machine. With the plugin, KitScout checks **every MCP server and plugin installed in Claude Code** (not only ones KitScout found) and tells you at session start:

> KitScout: 2 of your 6 agent tools need attention: old-postgres (fails to start on this machine), ...

When nothing is wrong it still says so in one line (plugin 1.7+), so you can see it is running:

> KitScout is on: 6 agent tools checked, no problems found.

- **On your machine**: `claude mcp list` - does each server actually start here?
- **From KitScout's daily data**: archived repo, npm deprecation, no code changes for a year or more, remote server down in our daily check.
- Runs in the background at most once a day per project (the session-start hook itself returns instantly). Ask Claude *"KitScout stack report"* for details and replacements; it never installs or removes anything without your OK.
- **Privacy**: only public ids leave your machine (npm/PyPI/Docker package names, server URLs without query strings or secret-looking path parts, plugin names). Never env vars, arguments, keys or files. Anonymous "did it start" sharing helps everyone see broken tools; it is **off** unless you ask Claude to turn it on.
- **Account (optional, plugin 1.8+; sign in with Google or GitHub at kitscout.dev)**: say "connect KitScout to my account" and approve this computer on the page it shows. The same public ids, those of servers you set up for other folders on this computer, the version of each plugin and the public ids of your installed skills that are in KitScout's index then go to your account once a day, and when you press Sync my tools on My tools (a skill that is not in the index is only counted, never named), so your My tools page shows what is really installed here. Only if you turn on "Count tool use" in your account settings, the plugin also counts how often Claude Code calls each MCP server and plugin: tool names and counts per day, never arguments, results or conversation text. From plugin 1.9, two buttons on kitscout.dev reach this computer: "Remove from computer" on My tools, and "Install on my computer" on a tool's page, a list or your Watch List (tools whose KitScout check is OK). While Claude Code is open, the plugin asks your account every 15 seconds (once a minute after two hours without a message) whether you pressed one, and once more when you send a message (it sends nothing but this computer's key; Claude Code's install screen says this hook "reads every prompt you send": it is handed your message but never keeps or sends it); Claude then asks you, and nothing is removed or installed unless you answer Remove or Install. Install handles remote servers, npm and PyPI packages and plugins; for anything else, or a server address with unusual characters, you get its install line instead. Disconnect any time (`node ~/.kitscout/guard.mjs --unlink`, or in your account settings).
- The check, the account link, the stack report, the text at the start of each session (search KitScout first, short answers, two or three more ways) and the check of Claude's last message need [Node.js](https://nodejs.org/en/download) (free; many MCP setups already have it). Finding and checking tools works without it.

## What `check_tools` looks at

Pass up to 5 GitHub URLs, npm/PyPI package ids, remote MCP URLs or names per call.

| Check | Example result |
|---|---|
| Made by the product's own company? | `first_party`, or "not made by Atlassian" + the official server |
| Deprecated, archived or renamed? | npm deprecation notice → `avoid`; renamed repo → new name |
| Maintained? | days since last code change |
| Adopted? | GitHub stars |
| Did it do its job when we tried it? | for the few tools we have tried ourselves: what we saw, with the date |
| Does the remote server answer **right now**? | live call during the check (plus our daily check history) |
| Where does your data go? | "local: runs on your machine" or "remote: data goes to mcp.example.com" |

Verdict: **`ok`**, **`caution`** (no code change for 1 to 2 years, a remote server that failed two checks in a row, a listed source repository that cannot be reached, a serious published advisory, a Python tool that is likely to stop at start when installed today, a package whose maker says it moved to another name, and [a few rarer cases](https://kitscout.dev/how-we-check)), **`avoid`** (deprecated, archived, gone, no answer to any recent check, no code change for more than 2 years, a package its maker took back) or **`unknown`** (not in KitScout, or it could not be checked), plus better or official alternatives that fit the same job.

## Why verify

We took 18 tools an agent picked by plain web search for real tasks and ran them through `check_tools`. It flagged both weak picks (a 0-star repo untouched for 231 days, a 10-star scraper) and offered better-maintained alternatives, resolved 3 renamed repos to their new names, and left the good picks alone: 2 picks improved, 16 unchanged, 0 false "avoid". In a second test on 8 multi-step workflows it caught an archived WordPress server that web search had recommended.

## Other tools in the MCP server

| Tool | What it does |
|---|---|
| `search_tools` | Ranked search across MCP servers, skills and plugins, with filters for verified publishers, live servers and servers that work without an API key. |
| `get_tool` | Full details for one tool, including the actual tool list a remote server exposes and a ready-to-paste connect/install line. |
| `list_categories` | All categories with tool counts. |

You can also browse the whole index at **https://kitscout.dev**.

## Privacy

The MCP server keeps a log of calls to learn which tools agents need: time (to the second), country code, client app name and version, what was searched or checked, and the names of the results. To tell programs from people in aggregate, each row also has two daily one-way hashes (they link nothing across days and cannot be turned back into an address), the public network number, the protocol version, whether the request was signed, and the response time. The stack guard sends public tool ids only, logged the same way. No IP addresses, account names, session ids or file contents. Policy: https://kitscout.dev/privacy With a connected account (optional), the installed-tool ids, and use counts if you turned them on, are stored under that account. When you disconnect the computer in your account settings, the tools only it reported leave your list; that they were on it stays on record. When you delete the account, what says who you are is removed; the record of which tools were on a list stays with no owner, as the policy describes.

## Links

Server source: [kitscout-dev/kitscout-mcp](https://github.com/kitscout-dev/kitscout-mcp) · Website: https://kitscout.dev · Wrong verdict or missing tool? [Open an issue](https://github.com/kitscout-dev/kitscout-plugin/issues) or email contact@kitscout.dev · License: MIT
