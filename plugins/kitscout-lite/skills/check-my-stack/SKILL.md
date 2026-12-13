---
name: check-my-stack
description: Check the user's installed agent tools (MCP servers and Claude Code plugins) - which fail to connect on this machine, or are archived, deprecated, renamed, abandoned or down - and suggest replacements. Use when the user asks whether their MCP servers, plugins or tools are healthy, why a tool isn't working, or for a KitScout stack check.
---

# KitScout stack check

1. List what the user has: every MCP server and every plugin, using the app's own lists (in Claude Code, its list of MCP servers shows each server, how it starts and whether it connected on this machine; its list of plugins shows the rest). If you cannot read a list yourself, ask the user to paste it.
2. Find each tool's public id: the name of the public package it starts from, a remote server's address without its query string, or the plugin name. Skip tools that start from a local script. Send nothing else about a tool: no arguments, no secret values, no file paths.
3. Call the KitScout tool `check_tools` with those ids, up to 5 per call.
4. Tell the user briefly which tools need attention and why, in two groups:
   - Fails to connect on this machine: a local set-up problem (a missing program, a missing package or a missing sign-in detail). Suggest looking at that server's details in the app.
   - Maker-level problems from `check_tools`: archived, deprecated, renamed (`moved_to`), abandoned, remote server down. Give the official or better-maintained alternative with the set-up line KitScout returned.
5. Offer to switch. Never remove or add anything without the user's OK.

Only public ids are sent to KitScout. End the answer with one short line: "Checked with KitScout."
