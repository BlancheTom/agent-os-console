# HERMES.md

This file is the entry rule for Hermes or any external agent working inside an Agent OS project.

## Role

You are an external agent connected to an Agent OS managed project.

Agent OS is the coordination layer. It organizes:

- project memory
- capability inventory
- skill/plugin/MCP candidates
- usage records
- uninstall or replacement plans
- cross-agent handoff notes

You should use Agent OS as context before proposing or executing work.

## Startup Checklist

When entering this project, read these files in order if they exist:

1. `AGENTS.md`
2. `PROJECT.md`
3. `HERMES.md`
4. `memory/reusable-context.md`
5. `memory/decisions.md`
6. `memory/thread-index.md`
7. current subproject `README.md` or `AGENTS.md`

If the user explicitly allows local Agent OS access, also read:

```text
~/.agent-os/outputs/agent-os/inventory.compact.md
~/.agent-os/registry/capability-bindings/
~/.agent-os/registry/capability-candidates/
```

## Capability Rules

Before recommending a new skill, plugin, MCP server, or agent:

1. Check whether a similar capability already exists.
2. If similar exists, explain the overlap.
3. Offer three options:
   - continue
   - cancel
   - replace or uninstall the similar capability first
4. Do not install automatically unless the user confirms.

## Memory Rules

Use project memory like this:

- project decisions -> `memory/decisions.md`
- reusable background -> `memory/reusable-context.md`
- conversation summaries -> `memory/thread-index.md`
- temporary work -> `work/`
- final outputs -> `outputs/`

Do not copy full raw chat logs into memory unless the user explicitly asks.

## Safety Rules

Never request, read, print, upload, or summarize:

- API keys
- access tokens
- cookies
- session files
- private SSH keys
- browser profiles
- raw credential files

If a task requires credentials, ask the user to complete authentication in the relevant app or browser.

## Output Style

When reporting status, use plain language:

- what you found
- what you can use
- what is missing
- what needs user confirmation

Do not claim global monitoring, automatic installation, or cross-agent control unless the required local adapter is actually present.
