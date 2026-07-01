window.AGENT_OS_SNAPSHOT = {
  ok: true,
  loaded_at: "2026-07-01T00:00:00Z",
  inventory: {
    codex: {
      skills: [
        {
          name: "content-workshop",
          description: "Draft and review short-form content workflows.",
          path: "~/.codex/skills/content-workshop/SKILL.md"
        },
        {
          name: "document-helper",
          description: "Create and inspect document artifacts.",
          path: "~/.codex/skills/document-helper/SKILL.md"
        }
      ],
      plugin_manifests: [
        {
          name: "browser-tools",
          description: "Local browser automation plugin.",
          path: "~/.codex/plugins/browser-tools/plugin.json"
        }
      ],
      mcp_servers: ["local-memory"]
    },
    claude: {
      commands: ["agent-inventory"],
      projects: []
    },
    local_projects: [
      {
        name: "Creator Workspace",
        path: "~/Projects/creator-workspace",
        status: "tracked"
      },
      {
        name: "Research Desk",
        path: "~/Projects/research-desk",
        status: "tracked"
      }
    ],
    capability_bindings: [
      {
        capability: "content-workshop",
        kind: "skill",
        project: "Creator Workspace",
        subproject: "Script Lab",
        surface: "Codex",
        scope: "project"
      }
    ],
    capability_candidates: [
      {
        name: "github-trend-monitor",
        status: "candidate",
        scope: "project/subproject only",
        reason: "Useful for GitHub capability discovery demos.",
        source: "https://github.com/example/github-trend-monitor",
        kind: "capability"
      }
    ]
  },
  usage_events: [
    {
      time: "2026-07-01 10:00",
      capability: "content-workshop",
      kind: "skill",
      project: "Creator Workspace",
      subproject: "Script Lab",
      action: "Generated a script outline from project memory."
    },
    {
      time: "2026-07-01 10:15",
      capability: "local-memory",
      kind: "mcp",
      project: "Research Desk",
      subproject: "Notes",
      action: "Read local project memory summary."
    }
  ],
  auto_register_events: [
    {
      time: "2026-07-01 10:20",
      partial_scan: false,
      counts: {
        added: 2,
        modified: 1,
        removed: 0,
        watched_files: 12
      }
    }
  ],
  auto_register_state: {
    mode: "example"
  }
};
