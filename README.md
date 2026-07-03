# Agent OS Console

Agent OS Console is a local-first dashboard for organizing AI agent capabilities.

It is designed as an external control layer for personal AI workspaces: skills, plugins, MCP servers, project memory, capability candidates, uninstall plans, and usage records can be viewed from one place.

This is not an official OpenAI, Anthropic, Codex, Claude, or GitHub product.

## What It Does

- Shows a local capability inventory.
- Groups capabilities by skill, plugin, MCP, adapter, or candidate.
- Searches GitHub for related agent capabilities and shows the top 10 repositories by stars.
- Compares GitHub candidates with local capabilities before installation.
- Provides a candidate pool and replacement-plan flow.
- Provides project memory templates for agent handoff.
- Provides a local uninstall center concept for skills, plugins, MCP servers, and agents.
- Runs as a static web console, with optional macOS WebView and Windows launcher wrappers.

## Current Status

This repository is an open-source prototype. The web console works as a local static app. Some deeper integrations, such as automatic installation, real-time global monitoring, and cross-agent adapters, are intentionally staged behind local adapters and confirmation flows.

## Repository Layout

```text
web/
  index.html
  styles.css
  app.js
  agent-os-state.snapshot.js

desktop/
  macos/
    main.swift

windows/
  Install-AgentOSConsole.bat
  Start-AgentOSConsole.bat
  Uninstall-AgentOSConsole.bat
  install.ps1
  uninstall.ps1

docs/
  AgentOS-系统原理与对外说明.md
  项目记忆库说明.md

examples/
  AGENTS.template.md
  PROJECT.template.md
  decisions.example.md
  reusable-context.example.md

integrations/
  hermes/
    README.md
    HERMES.md
    initialization-prompt.md
    hermes-agent-os-profile.example.json
```

## Quick Start

Open `web/index.html` in a browser.

For a local preview server:

```bash
cd web
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:8765/
```

## GitHub Capability Search

The capability acquisition page accepts Chinese or English keywords. For example:

```text
抖音数据复盘
```

The console expands the keyword, queries GitHub repositories, sorts by stars, and displays the top 10 results.

## Hermes / External Agent Integration

This repository includes a ready-to-copy Hermes integration pack:

```text
integrations/hermes/
```

Use it when you want an external agent such as Hermes to understand Agent OS project memory, capability inventory, candidate capabilities, and safety boundaries.

The fastest path:

1. Copy `integrations/hermes/initialization-prompt.md` into Hermes.
2. Put `integrations/hermes/HERMES.md` in the project root.
3. Let Hermes read `AGENTS.md`, `PROJECT.md`, `memory/`, and the local Agent OS inventory if available.
4. Do not give Hermes raw tokens, cookies, session files, or private runtime logs.

## Privacy Model

Agent OS Console is local-first. This public repository contains example data only.

Do not commit:

- real conversation logs
- API keys
- tokens
- cookies
- session files
- private project paths
- private Feishu/Notion/Google Docs links
- raw `.codex`, `.claude`, or `.agent-os` runtime files

## License

MIT
