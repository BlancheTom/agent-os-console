# Hermes Integration

This folder explains how an external agent such as Hermes can use Agent OS Console.

Agent OS Console is not a cloud backend. It is a local-first control layer. Hermes can use it when the user gives Hermes access to project files, project memory, and optional Agent OS inventory files.

## What Hermes Can Use

Hermes should read these files first when they exist:

```text
AGENTS.md
PROJECT.md
HERMES.md
memory/reusable-context.md
memory/decisions.md
memory/thread-index.md
```

If the user has a local Agent OS runtime, Hermes may also read:

```text
~/.agent-os/outputs/agent-os/inventory.compact.md
~/.agent-os/outputs/agent-os/inventory.compact.json
~/.agent-os/registry/capability-bindings/
~/.agent-os/registry/capability-candidates/
~/.agent-os/registry/usage-events.jsonl
```

Only read these files when the user explicitly allows local file access.

## What Hermes Must Not Read

Hermes should not read or request:

```text
API keys
tokens
cookies
browser sessions
raw chat logs
private credentials
SSH keys
full browser profiles
unredacted `.codex`, `.claude`, or `.agent-os` runtime dumps
```

## Setup For Users

1. Add `HERMES.md` to the root of your project.
2. Add the project memory structure:

```text
memory/
  reusable-context.md
  decisions.md
  thread-index.md
```

3. Paste `initialization-prompt.md` into Hermes at the start of a project session.
4. Ask Hermes to summarize what it can access and what it refuses to access.

## Expected Hermes Behavior

Hermes should:

- treat Agent OS as the project coordination layer
- read project memory before proposing work
- check whether a requested capability already exists before recommending installation
- place new candidate capabilities into a candidate pool before installation
- ask for confirmation before installing, deleting, or changing local tools
- write summaries and decisions back to project memory when asked

Hermes should not:

- claim that it can globally monitor all agents unless a local adapter is installed
- install GitHub repositories blindly
- upload private local memory to third-party services without explicit permission
- treat example data in this repository as the user's real data
