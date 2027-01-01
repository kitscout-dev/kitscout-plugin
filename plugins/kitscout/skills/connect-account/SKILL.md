---
name: connect-account
description: Connect this computer's Claude Code to the user's KitScout account, so the tools installed here (MCP servers and plugins) show up on their My tools page at kitscout.dev and stay in step by themselves. Use when the user asks to connect, link or sign in KitScout to their account ("connect KitScout to my account", "show my installed tools on KitScout", "link my KitScout account"), or to disconnect it.
---

# Connect Claude Code to a KitScout account

The KitScout plugin already reads which MCP servers and plugins are installed here (the stack guard, once a day). Connecting an account sends that same list of public names, and the installed skills that are in KitScout's index, to the user's account, so their My tools page shows what is really installed.

## Connect

1. Run: `node ~/.kitscout/guard.mjs --link`
   (if that file is missing, start a new Claude Code session once: the plugin writes it at session start)
   If the answer is that `node` is not found or not recognized, this computer has no Node.js, which the link runs on. Stop there: do not look for it, try other commands or install it yourself. Tell the user, in their language: "This computer has no Node.js, so I can't link it yet. Install it (free) from https://nodejs.org/en/download (pick the installer for your system), quit the app fully and open it again (in a terminal: open a new terminal), then ask me again in a new session." Finding and checking tools works without it.
2. Show the user the page address it prints, as a link, and say: open it, sign in, and press "Connect this computer". Do not open it for them and do not ask for a password or a code: the approval happens on that page, in their own browser.
   If the page says sign-in is not open yet, tell the user that KitScout accounts open soon and stop here; nothing was sent.
3. When the user says they pressed it, run: `node ~/.kitscout/guard.mjs --refresh` (it takes up to a minute), then tell them their tools are on https://auth.kitscout.dev/account.

## What is sent, if the user asks

- Once a day and when they press Sync my tools: the public names of installed MCP servers and plugins (package names, server addresses without query strings, plugin names), the version of each plugin, and the public ids of installed skills that are in KitScout's index. Skills are compared with the index on this computer: one that is not in it (self-made, private) is only counted, never named.
- Only if the user turns on "Count tool use" in their account settings: how many times each of those tools was called per day. Names and counts only.
- Never: keys, environment variables, arguments, results, file contents or conversation text.

## Disconnect

Run `node ~/.kitscout/guard.mjs --unlink`, and tell the user they can also remove the computer at https://auth.kitscout.dev/account/settings.
