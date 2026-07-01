const state = {
  schemaVersion: 2,
  selectedKind: "all",
  search: "",
  candidates: [],
  capabilities: [
    {
      name: "external-agent-os",
      kind: "adapter",
      owner: "Local",
      scope: "system",
      project: "全部项目",
      desc: "外置总控层，凌驾于 Codex、Claude Code 与项目之上，负责能力登记、路由、调用记录和卸载。"
    },
    {
      name: "codex-adapter",
      kind: "adapter",
      owner: "Agent OS",
      scope: "global",
      project: "Codex",
      desc: "把 Codex threads、skills、plugins、MCP 使用记录接入 Agent OS。"
    },
    {
      name: "claude-adapter",
      kind: "adapter",
      owner: "Agent OS",
      scope: "global",
      project: "Claude Code",
      desc: "把 Claude Code agents、commands、hooks、plugins、MCP 接入 Agent OS。"
    },
    {
      name: "cli-router",
      kind: "adapter",
      owner: "Agent OS",
      scope: "global",
      project: "CLI",
      desc: "统一登记和分配本地 CLI、脚本、接口命令与自动化任务。"
    },
    {
      name: "agent-os",
      kind: "skill",
      owner: "Codex",
      scope: "global",
      project: "全部项目",
      desc: "管理 agents、skills、plugins、MCP、项目隔离和晋升规则。"
    },
    {
      name: "skill-creator",
      kind: "skill",
      owner: "Codex",
      scope: "global",
      project: "Agent OS",
      desc: "创建或更新 Codex skill，适合稳定重复工作流。"
    },
    {
      name: "skill-installer",
      kind: "skill",
      owner: "Codex",
      scope: "global",
      project: "Agent OS",
      desc: "安装 curated skill 或 GitHub skill。"
    },
    {
      name: "documents",
      kind: "plugin",
      owner: "Codex",
      scope: "global",
      project: "文档类项目",
      desc: "创建、编辑、渲染和检查 Word / Google Docs 文档。"
    },
    {
      name: "spreadsheets",
      kind: "plugin",
      owner: "Codex",
      scope: "global",
      project: "数据复盘",
      desc: "创建、分析和可视化表格、CSV、排期表和数据看板。"
    },
    {
      name: "presentations",
      kind: "plugin",
      owner: "Codex",
      scope: "global",
      project: "提案展示",
      desc: "制作、渲染和导出 PPTX / Google Slides。"
    },
    {
      name: "browser",
      kind: "plugin",
      owner: "Codex",
      scope: "global",
      project: "网页验证",
      desc: "打开、检查和测试本地网页或 in-app browser 页面。"
    },
    {
      name: "chrome",
      kind: "plugin",
      owner: "Codex",
      scope: "explicit",
      project: "登录态任务",
      desc: "使用用户 Chrome 状态完成需要登录态的任务。"
    },
    {
      name: "node_repl",
      kind: "mcp",
      owner: "Codex",
      scope: "global",
      project: "脚本与调试",
      desc: "运行持久 Node REPL，适合 JS 探查、轻量脚本和数据处理。"
    }
  ],
  projects: [
    {
      name: "内容创作项目",
      status: "active",
      subprojects: [
        { name: "01-基础定位", skills: ["agent-os", "documents"] },
        { name: "02-选题与结构工作台", skills: ["agent-os", "skill-creator"] },
        { name: "03-文稿创作工作台", skills: ["documents"] },
        { name: "05-Skill插件MCP判断", skills: ["agent-os", "skill-installer"] }
      ]
    },
    {
      name: "内容数据仪表盘",
      status: "planned",
      subprojects: [
        { name: "数据采集", skills: ["spreadsheets", "node_repl"] },
        { name: "可视化面板", skills: ["browser", "node_repl"] }
      ]
    },
    {
      name: "视频动效工作流",
      status: "active",
      subprojects: [
        { name: "动效生成", skills: ["node_repl", "browser"] }
      ]
    }
  ],
  rules: [
    {
      trigger: "任何 agent 需要调用外部能力",
      route: "external-agent-os",
      target: "统一路由与调用记录",
      mode: "总控"
    },
    {
      trigger: "Codex / Claude 同时存在能力重叠",
      route: "external-agent-os",
      target: "按项目 skill-map 分配优先级",
      mode: "自动"
    },
    {
      trigger: "用户提到 CLI / CLL / shell / 本地接口",
      route: "cli-router",
      target: "本地命令与接口注册表",
      mode: "确认"
    },
    {
      trigger: "用户提到 agent / skill / plugin / MCP / 项目隔离",
      route: "agent-os",
      target: "全局能力管理",
      mode: "自动"
    },
    {
      trigger: "用户要求创建或更新 skill",
      route: "skill-creator",
      target: "Agent OS / skills",
      mode: "确认"
    },
    {
      trigger: "用户要求安装 skill",
      route: "skill-installer",
      target: "全局能力池",
      mode: "确认"
    },
    {
      trigger: "用户要求 Word / 报告 / 文档",
      route: "documents",
      target: "项目 outputs",
      mode: "自动"
    },
    {
      trigger: "用户要求表格 / 数据复盘 / 排期",
      route: "spreadsheets",
      target: "数据类子项目",
      mode: "自动"
    },
    {
      trigger: "用户要求本地网页检查",
      route: "browser",
      target: "前端或可视化子项目",
      mode: "自动"
    }
  ],
  pending: [
    {
      skill: "短视频选题诊断",
      project: "内容创作项目",
      subproject: "02-选题与结构工作台",
      reason: "重复出现的选题筛选流程"
    },
    {
      skill: "口播结构审稿",
      project: "内容创作项目",
      subproject: "03-文稿创作工作台",
      reason: "需要稳定检查留存、故事、结尾"
    }
  ],
  events: [
    {
      time: "2026-06-08 09:42",
      capability: "agent-os",
      kind: "skill",
      project: "内容创作项目",
      subproject: "05-Skill插件MCP判断",
      action: "判断 skill / plugin / MCP 应该绑定到哪一层"
    },
    {
      time: "2026-06-10 现在",
      capability: "external-agent-os",
      kind: "adapter",
      project: "Agent OS",
      subproject: "外置总控层",
      action: "升级为 Codex、Claude Code、skills、plugins、MCP、CLI 之上的统一控制系统"
    },
    {
      time: "2026-06-08 09:31",
      capability: "documents",
      kind: "plugin",
      project: "内容创作项目",
      subproject: "01-基础定位",
      action: "生成 Creator Demo 内容定位与项目报告"
    },
    {
      time: "2026-06-08 09:20",
      capability: "node_repl",
      kind: "mcp",
      project: "内容创作项目",
      subproject: "02-选题与结构工作台",
      action: "调用 外部模型协作并整理短视频框架"
    },
    {
      time: "2026-06-07 23:50",
      capability: "browser",
      kind: "plugin",
      project: "Agent OS",
      subproject: "可视化控制台",
      action: "检查本地 dashboard 页面布局"
    }
  ]
};

const savedState = localStorage.getItem("agentOS.dashboard.state");
if (savedState) {
  try {
    const parsed = JSON.parse(savedState);
    if (parsed.schemaVersion === state.schemaVersion) {
      Object.assign(state, parsed);
    } else {
      localStorage.removeItem("agentOS.dashboard.state");
    }
  } catch (_error) {
    localStorage.removeItem("agentOS.dashboard.state");
  }
}

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => Array.from(document.querySelectorAll(selector));

function compactPath(path = "") {
  return String(path).replace(/^\/Users\/[^/]+/, "~");
}

function statusText(item) {
  return item?.status || (item?.codex_trusted ? "trusted" : "tracked");
}

function applyLocalAgentOSPayload(payload) {
  if (!payload?.ok) {
    qs("#syncStatus").textContent = "同步失败";
    if (payload?.error) {
      state.events.unshift({
        time: new Date().toLocaleString("zh-CN", { hour12: false }).replaceAll("/", "-"),
        capability: "agent-os-console",
        kind: "adapter",
        project: "Agent OS",
        subproject: "桌面同步",
        action: `同步失败：${payload.error.slice(0, 160)}`
      });
      renderAll();
    }
    return;
  }

  const inventory = payload.inventory || {};
  const codex = inventory.codex || {};
  const claude = inventory.claude || {};
  const bindings = inventory.capability_bindings || [];

  const capabilities = [
    {
      name: "external-agent-os",
      kind: "adapter",
      owner: "Local",
      scope: "system",
      project: "全部项目",
      desc: "外置总控层，负责能力登记、路由、调用记录和卸载。"
    },
    ...(codex.skills || []).map((item) => ({
      name: item.name,
      kind: "skill",
      owner: "Codex",
      scope: bindings.some((binding) => binding.capability === item.name) ? "project/subproject" : "global",
      project: bindings.find((binding) => binding.capability === item.name)?.project || "全部项目",
      desc: item.description || compactPath(item.path),
      path: item.path
    })),
    ...(codex.plugin_manifests || []).map((item) => ({
      name: item.name,
      kind: "plugin",
      owner: "Codex",
      scope: "global",
      project: "全部项目",
      desc: item.description || compactPath(item.path),
      path: item.path
    })),
    ...(codex.mcp_servers || []).map((name) => ({
      name,
      kind: "mcp",
      owner: "Codex",
      scope: "global",
      project: "全部项目",
      desc: "Codex 配置中启用的 MCP server。"
    })),
    ...bindings
      .filter((binding) => ![...(codex.skills || [])].some((item) => item.name === binding.capability))
      .map((binding) => ({
        name: binding.capability,
        kind: binding.kind || "capability",
        owner: binding.surface || "Agent OS",
        scope: binding.scope || "project",
        project: binding.project || "项目绑定",
        desc: [binding.subproject, binding.binding_source, ...(binding.capability_files || [])].filter(Boolean).map(compactPath).join(" · ")
      }))
  ];

  const seen = new Set();
  state.capabilities = capabilities.filter((item) => {
    const key = `${item.kind}:${item.name}:${item.owner}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const projectMap = new Map();
  for (const project of inventory.local_projects || []) {
    projectMap.set(project.name, {
      name: project.name,
      status: statusText(project),
      subprojects: [
        {
          name: project.path || "项目根目录",
          skills: []
        }
      ]
    });
  }
  for (const binding of bindings) {
    const projectName = binding.project || "未命名项目";
    if (!projectMap.has(projectName)) {
      projectMap.set(projectName, { name: projectName, status: binding.status || "active", subprojects: [] });
    }
    const project = projectMap.get(projectName);
    const subName = binding.subproject || "项目根目录";
    let sub = project.subprojects.find((item) => item.name === subName);
    if (!sub) {
      sub = { name: subName, skills: [] };
      project.subprojects.push(sub);
    }
    if (!sub.skills.includes(binding.capability)) sub.skills.push(binding.capability);
  }
  state.projects = Array.from(projectMap.values());

  const usageEvents = (payload.usage_events || []).map((event) => ({
    time: event.time || event.timestamp || "",
    capability: event.capability || event.name || "unknown",
    kind: event.kind || "usage",
    project: event.project || "Agent OS",
    subproject: event.subproject || event.surface || "调用日志",
    action: event.action || event.message || "能力调用"
  }));
  const autoEvents = (payload.auto_register_events || []).slice(-40).reverse().map((event) => {
    const counts = event.counts || {};
    const pieces = [];
    if (counts.added) pieces.push(`新增 ${counts.added}`);
    if (counts.modified) pieces.push(`修改 ${counts.modified}`);
    if (counts.removed) pieces.push(`移除 ${counts.removed}`);
    if (!pieces.length) pieces.push(`监控 ${counts.watched_files || 0}`);
    return {
      time: event.time || "",
      capability: "auto-register",
      kind: "registry",
      project: "Agent OS",
      subproject: event.partial_scan ? "后台登记 partial scan" : "后台登记",
      action: pieces.join("，")
    };
  });
  state.events = [...usageEvents, ...autoEvents];
  if (!state.events.length) {
    state.events = [{
      time: payload.loaded_at || "",
      capability: "agent-os-console",
      kind: "adapter",
      project: "Agent OS",
      subproject: "桌面同步",
      action: "已同步真实 inventory，但还没有统一调用日志。"
    }];
  }

  state.candidates = (inventory.capability_candidates || []).map((item) => ({
    name: item.name,
    status: item.status || "candidate",
    scope: item.scope || "project/subproject only",
    path: item.path || "",
    updatedAt: item.updated_at || "",
    reason: item.reason || item.description || "",
    source: item.source || item.url || ""
    ,
    kind: item.kind || "",
    recommendedBinding: item.recommended_binding || ""
  }));
  state.pending = state.candidates.map((item) => ({
    skill: item.name,
    project: "Agent OS",
    subproject: "候选能力",
    reason: `${item.status || "candidate"} · ${item.scope || ""} · ${compactPath(item.path)}`
  }));

  qs("#syncStatus").textContent = `已同步 ${String(payload.loaded_at || "").slice(11, 19) || "最新"}`;
  persistState();
  renderAll();
}

window.agentOSReceiveLocalState = applyLocalAgentOSPayload;

function requestLocalAgentOSState(force = false) {
  if (window.webkit?.messageHandlers?.agentOS) {
    window.webkit.messageHandlers.agentOS.postMessage({
      action: force ? "refreshAgentOSState" : "loadAgentOSState"
    });
  } else if (window.AGENT_OS_SNAPSHOT) {
    if (force) localStorage.removeItem("agentOS.dashboard.state");
    applyLocalAgentOSPayload(window.AGENT_OS_SNAPSHOT);
    qs("#syncStatus").textContent = force ? "已加载快照" : qs("#syncStatus").textContent;
  } else {
    qs("#syncStatus").textContent = "离线演示";
  }
}

function persistState() {
  localStorage.setItem("agentOS.dashboard.state", JSON.stringify(state));
}

function includesTerm(value) {
  return String(value).toLowerCase().includes(state.search.toLowerCase());
}

function filteredCapabilities() {
  return state.capabilities.filter((item) => {
    const kindMatch = state.selectedKind === "all" || item.kind === state.selectedKind;
    const searchMatch = !state.search || [item.name, item.kind, item.owner, item.scope, item.project, item.desc].some(includesTerm);
    return kindMatch && searchMatch;
  });
}

function renderMetrics() {
  qs("#skillCount").textContent = state.capabilities.filter((item) => item.kind === "skill").length;
  qs("#pluginCount").textContent = state.capabilities.filter((item) => item.kind === "plugin").length;
  qs("#projectCount").textContent = state.projects.length;
  qs("#agentCount").textContent = state.capabilities.filter((item) => item.kind === "adapter").length;
  qs("#eventCount").textContent = state.events.length;
}

function renderProjectRoutes() {
  const routes = state.projects
    .filter((project) => !state.search || includesTerm(project.name) || project.subprojects.some((sub) => includesTerm(sub.name) || sub.skills.some(includesTerm)))
    .map((project) => {
      const subs = project.subprojects
        .map((sub) => `
          <div class="tag-row">
            <span class="tag">${sub.name}</span>
            ${sub.skills.map((skill) => `<span class="tag">${skill}</span>`).join("")}
          </div>
        `)
        .join("");
      return `
        <article class="route">
          <div class="route-title">
            <span>${project.name}</span>
            <span class="pill ${project.status === "planned" ? "warn" : ""}">${project.status}</span>
          </div>
          <div class="route-meta">${project.subprojects.length} 个子项目</div>
          ${subs}
        </article>
      `;
    })
    .join("");

  qs("#projectRoutes").innerHTML = routes || `<div class="empty">没有匹配项目</div>`;
}

function eventMarkup(event, compact = false) {
  return `
    <article class="event ${compact ? "compact" : ""}">
      <div class="event-title">
        <span>${event.capability}</span>
        <span class="kind ${event.kind}">${event.kind}</span>
      </div>
      <div class="event-action">${event.action}</div>
      <div class="event-meta">${event.time} · ${event.project} · ${event.subproject}</div>
    </article>
  `;
}

function renderEvents() {
  const events = state.events.filter((event) => !state.search || Object.values(event).some(includesTerm));
  qs("#recentEvents").innerHTML = events.slice(0, 4).map((event) => eventMarkup(event, true)).join("") || `<div class="empty">没有匹配记录</div>`;
  qs("#activityLog").innerHTML = events.map((event) => eventMarkup(event)).join("") || `<div class="empty">没有匹配记录</div>`;
}

function renderRules() {
  const rows = state.rules
    .filter((rule) => !state.search || Object.values(rule).some(includesTerm))
    .map((rule) => `
      <div class="table-row">
        <div>${rule.trigger}</div>
        <div>${rule.route}</div>
        <div>${rule.target}</div>
        <div class="rule-status">${rule.mode}</div>
      </div>
    `)
    .join("");

  qs("#rulesTable").innerHTML = `
    <div class="table-row header">
      <div>触发条件</div>
      <div>能力</div>
      <div>目标</div>
      <div>模式</div>
    </div>
    ${rows || `<div class="empty">没有匹配规则</div>`}
  `;
}

function renderPending() {
  qs("#pendingBindings").innerHTML = state.pending
    .map((item, index) => `
      <article class="binding">
        <div class="binding-title">
          <span>${item.skill}</span>
          <span class="pill warn">待确认</span>
        </div>
        <div class="binding-meta">${item.project} · ${item.subproject}</div>
        <div class="event-action">${item.reason}</div>
        <div class="binding-actions">
          <button class="small-button primary" data-approve="${index}">通过</button>
          <button class="small-button" data-dismiss="${index}">暂缓</button>
        </div>
      </article>
    `)
    .join("") || `<div class="empty">暂无待确认绑定</div>`;
}

function renderCandidatePool() {
  const items = (state.candidates || []).filter((item) => !state.search || Object.values(item).some(includesTerm));
  qs("#candidatePool").innerHTML = items
    .map((item) => `
      <article class="binding">
        <div class="binding-title">
          <span>${item.name}</span>
          <span class="pill warn">${item.status || "candidate"}</span>
        </div>
        <div class="binding-meta">${item.scope || "project/subproject only"} · ${compactPath(item.path || "")}</div>
        ${item.kind ? `<div class="event-action">类型：${item.kind}</div>` : ""}
        ${item.recommendedBinding ? `<div class="event-action">建议绑定：${item.recommendedBinding}</div>` : ""}
        <div class="event-action">${item.reason || "等待项目验证后再决定是否安装。"}</div>
        <div class="tag-row">
          ${item.source ? `<span class="tag">${item.source}</span>` : ""}
          ${item.updatedAt ? `<span class="tag">更新 ${String(item.updatedAt).slice(0, 10)}</span>` : ""}
        </div>
      </article>
    `)
    .join("") || `<div class="empty">暂无候选能力</div>`;
}

function renderInventory() {
  qs("#inventoryGrid").innerHTML = filteredCapabilities()
    .map((item) => `
      <article class="capability">
        <div class="capability-head">
          <span class="capability-name">${item.name}</span>
          <span class="kind ${item.kind}">${item.kind}</span>
        </div>
        <div class="capability-desc">${item.desc}</div>
        <div class="tag-row">
          <span class="tag">${item.owner}</span>
          <span class="tag">${item.scope}</span>
          ${item.disabled ? `<span class="tag">已禁用</span>` : ""}
          ${item.uninstalled ? `<span class="tag">已卸载</span>` : ""}
        </div>
        <div class="capability-meta">绑定：${item.project}</div>
      </article>
    `)
    .join("") || `<div class="empty">没有匹配能力</div>`;
}

function capabilityUsage(name) {
  const bindings = [];
  for (const project of state.projects) {
    for (const subproject of project.subprojects) {
      if (subproject.skills.includes(name)) {
        bindings.push(`${project.name} / ${subproject.name}`);
      }
    }
  }
  return bindings;
}

function makeUninstallPlan(item) {
  const bindings = capabilityUsage(item.name);
  return [
    `能力：${item.name}`,
    `类型：${item.kind}`,
    `来源：${item.owner}`,
    `范围：${item.scope}`,
    `当前绑定：${bindings.length ? bindings.join("；") : "无项目绑定"}`,
    "",
    "建议步骤：",
    "1. 先从所有项目/子项目解绑。",
    "2. 再禁用自动路由，防止后续 agent 调用。",
    "3. 检查是否属于系统能力、官方插件或外部 MCP。",
    "4. 对自定义 skill/agent 可安全移入 Agent OS 回收站。",
    "5. 对 MCP/plugin/CLI 优先生成计划，等待对应 adapter 执行。",
    "",
    "安全边界：",
    "- 不删除项目文件。",
    "- 不删除调用历史。",
    "- 不删除 API key 或原始配置，除非专门选择清理。",
    "- 系统内置能力默认只禁用，不直接删除。"
  ].join("\\n");
}

function renderUninstallCenter() {
  qs("#uninstallList").innerHTML = filteredCapabilities()
    .map((item) => {
      const bindings = capabilityUsage(item.name);
      return `
        <article class="binding">
          <div class="binding-title">
            <span>${item.name}</span>
            <span class="kind ${item.kind}">${item.kind}</span>
          </div>
          <div class="binding-meta">${item.desc}</div>
          <div class="tag-row">
            <span class="tag">绑定 ${bindings.length}</span>
            <span class="tag">${item.disabled ? "已禁用" : "启用中"}</span>
            <span class="tag">${item.uninstalled ? "已卸载" : "未卸载"}</span>
          </div>
          <div class="binding-actions">
            <button class="small-button" data-capability-action="unbind" data-name="${item.name}">解绑</button>
            <button class="small-button warn" data-capability-action="disable" data-name="${item.name}">禁用</button>
            <button class="small-button" data-capability-action="plan" data-name="${item.name}">卸载计划</button>
            <button class="small-button danger" data-capability-action="uninstall" data-name="${item.name}">卸载</button>
          </div>
        </article>
      `;
    })
    .join("") || `<div class="empty">没有匹配能力</div>`;
}

function localSimilarity(repo) {
  const haystack = [
    repo.name,
    repo.full_name,
    repo.description,
    ...(repo.topics || [])
  ].join(" ").toLowerCase();

  const localItems = [
    ...state.capabilities.map((item) => ({
      type: "能力",
      name: item.name,
      text: [item.name, item.desc, item.project, item.kind].join(" ")
    })),
    ...state.projects.flatMap((project) => [
      {
        type: "项目",
        name: project.name,
        text: [project.name, project.status].join(" ")
      },
      ...project.subprojects.map((sub) => ({
        type: "子项目",
        name: `${project.name} / ${sub.name}`,
        text: [project.name, sub.name, sub.skills.join(" ")].join(" ")
      }))
    ])
  ];

  const scored = localItems.map((item) => {
    const tokens = item.text.toLowerCase().split(/[\s/｜|,，。._-]+/).filter(Boolean);
    const score = tokens.reduce((sum, token) => sum + (token.length > 1 && haystack.includes(token) ? 1 : 0), 0);
    return { ...item, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score);

  return scored.slice(0, 3);
}

function inferCapabilityKind(repo) {
  const text = [repo.name, repo.full_name, repo.description, ...(repo.topics || [])].join(" ").toLowerCase();
  if (text.includes("mcp")) return "mcp";
  if (text.includes("agent")) return "agent";
  if (text.includes("skill")) return "skill";
  if (text.includes("plugin")) return "plugin";
  if (text.includes("cli")) return "cli";
  return "capability";
}


function projectBindings() {
  const bound = new Set();
  for (const project of state.projects) {
    for (const subproject of project.subprojects) {
      for (const skill of subproject.skills) bound.add(skill);
    }
  }
  return bound;
}

function buildSystemChecks() {
  const bound = projectBindings();
  const skills = state.capabilities.filter((item) => item.kind === "skill");
  const plugins = state.capabilities.filter((item) => item.kind === "plugin");
  const mcp = state.capabilities.filter((item) => item.kind === "mcp");
  const unboundSkills = skills.filter((item) => !bound.has(item.name) && item.name !== "agent-os");
  const staleCandidates = (state.candidates || []).filter((item) => item.status === "candidate");
  const noEvents = state.events.length === 0;
  const duplicateNames = Object.entries(state.capabilities.reduce((acc, item) => {
    acc[item.name] = (acc[item.name] || 0) + 1;
    return acc;
  }, {})).filter(([, count]) => count > 1).map(([name]) => name);
  const missingProjectRules = state.projects.filter((project) =>
    !project.subprojects.some((sub) => sub.skills.includes("agent-os") || sub.skills.includes("AGENTS.md"))
  ).slice(0, 6);

  const checks = [];
  checks.push({
    level: unboundSkills.length ? "warn" : "ok",
    title: "未绑定能力",
    detail: unboundSkills.length ? `${unboundSkills.length} 个 skill 还没有绑定到具体项目。` : "所有主要 skill 都已进入项目视图。",
    action: unboundSkills.slice(0, 4).map((item) => item.name).join(" / ") || "继续保持"
  });
  checks.push({
    level: staleCandidates.length ? "warn" : "ok",
    title: "候选池待处理",
    detail: staleCandidates.length ? `${staleCandidates.length} 个候选能力等待确认、安装或移除。` : "候选池干净。",
    action: staleCandidates.slice(0, 4).map((item) => item.name).join(" / ") || "无需处理"
  });
  checks.push({
    level: duplicateNames.length ? "danger" : "ok",
    title: "重复能力",
    detail: duplicateNames.length ? `发现 ${duplicateNames.length} 个重复命名能力。` : "暂未发现明显重复命名。",
    action: duplicateNames.slice(0, 5).join(" / ") || "无需合并"
  });
  checks.push({
    level: missingProjectRules.length ? "warn" : "ok",
    title: "项目规则",
    detail: missingProjectRules.length ? `${missingProjectRules.length} 个项目可能还没有明确 agent 入口规则。` : "项目规则入口清楚。",
    action: missingProjectRules.map((item) => item.name).join(" / ") || "继续保持"
  });
  checks.push({
    level: noEvents ? "warn" : "ok",
    title: "调用记录",
    detail: noEvents ? "还没有可视化调用日志。" : `已记录 ${state.events.length} 条调用或登记事件。`,
    action: noEvents ? "启用 usage-events.jsonl" : "可按项目继续过滤"
  });
  checks.push({
    level: plugins.length || mcp.length ? "ok" : "warn",
    title: "工具连接",
    detail: `当前识别 ${plugins.length} 个插件、${mcp.length} 个 MCP。`,
    action: plugins.length || mcp.length ? "连接正常" : "建议检查 Codex / Claude 配置"
  });
  return checks;
}

function renderNextActions() {
  const checks = buildSystemChecks();
  const actions = checks.filter((item) => item.level !== "ok").slice(0, 4);
  const fallback = [
    { level: "ok", title: "状态稳定", detail: "当前没有高优先级问题。", action: "可以继续做能力获取或项目绑定。" },
    { level: "ok", title: "建议维护", detail: "定期刷新全盘扫描，避免迁移后路径失效。", action: "每次迁移后跑一次深度扫描。" }
  ];
  qs("#nextActions").innerHTML = (actions.length ? actions : fallback).map((item) => `
    <article class="action-item ${item.level}">
      <span>${item.title}</span>
      <strong>${item.detail}</strong>
      <small>${item.action}</small>
    </article>
  `).join("");
}

function renderCheckup() {
  const checks = buildSystemChecks();
  const counts = checks.reduce((acc, item) => {
    acc[item.level] = (acc[item.level] || 0) + 1;
    return acc;
  }, {});
  qs("#checkSummary").innerHTML = `
    <div class="status-ring">
      <strong>${counts.danger ? "需处理" : counts.warn ? "有提醒" : "正常"}</strong>
      <span>${checks.length} 项检查</span>
    </div>
    <div class="mini-stack">
      <div class="mini-row"><span>正常</span><strong>${counts.ok || 0}</strong></div>
      <div class="mini-row"><span>提醒</span><strong>${counts.warn || 0}</strong></div>
      <div class="mini-row"><span>风险</span><strong>${counts.danger || 0}</strong></div>
    </div>
  `;
  qs("#checkupList").innerHTML = checks.map((item) => `
    <article class="check-item ${item.level}">
      <div>
        <span class="check-label">${item.level === "ok" ? "正常" : item.level === "warn" ? "提醒" : "风险"}</span>
        <h3>${item.title}</h3>
      </div>
      <p>${item.detail}</p>
      <small>${item.action}</small>
    </article>
  `).join("");
  qs("#riskBreakdown").innerHTML = [
    ["只读扫描", "默认只读元数据，不读取密钥和原始聊天。"],
    ["候选优先", "新能力先进入候选池，再决定安装。"],
    ["卸载先计划", "删除前先生成计划和备份建议。"]
  ].map(([title, detail]) => `<div class="mini-row"><span>${title}</span><strong>${detail}</strong></div>`).join("");
}

function scanPlan(mode) {
  const plans = {
    quick: {
      title: "快速扫描",
      scope: ["~/.codex", "~/.claude", "~/.agent-os", "已登记项目"],
      skip: ["密钥文件", "浏览器目录", "下载目录", "媒体库", "原始聊天全文"],
      command: "python3 ~/.agent-os/bin/agent_auto_register.py --force --workspace ~/Documents"
    },
    deep: {
      title: "深度扫描",
      scope: ["快速扫描范围", "~/Documents 下的项目", "AGENTS.md", "CLAUDE.md", ".mcp.json", "package.json", "pyproject.toml"],
      skip: ["node_modules", ".git 内容", "会话日志正文", "token/cookie/session"],
      command: "python3 ~/.agent-os/bin/agent_auto_register.py --force --include-projects --workspace ~/Documents"
    },
    full: {
      title: "全盘扫描",
      scope: ["用户主目录", "外接项目目录", "可识别配置文件", "能力清单文件"],
      skip: ["只读文件名/时间/类型", "不读正文", "跳过 Library/Downloads/Desktop/Movies/Pictures", "跳过敏感命名路径"],
      command: "建议由本地桌面桥接执行，先预览计划，再开始扫描。"
    }
  };
  const plan = plans[mode] || plans.quick;
  return `${plan.title}\n\n扫描范围：\n${plan.scope.map((item) => `- ${item}`).join("\n")}\n\n安全跳过：\n${plan.skip.map((item) => `- ${item}`).join("\n")}\n\n执行方式：\n${plan.command}\n\n结果：\n- 更新能力池\n- 更新项目索引\n- 更新候选池\n- 写入调用记录\n- 不上传任何本地文件`;
}

function renderScanBoundaries() {
  qs("#scanBoundaries").innerHTML = [
    ["默认安全", "不读密码、token、cookie、session。"],
    ["先预览", "全盘扫描只生成计划，不自动执行危险动作。"],
    ["可回滚", "卸载、禁用、替换能力前先记录事件。"],
    ["本地优先", "扫描结果写入本机快照，不默认上传。"]
  ].map(([title, detail]) => `<div class="mini-row"><span>${title}</span><strong>${detail}</strong></div>`).join("");
}

function renderGitHubResults(results = []) {
  if (!results.length) {
    qs("#githubResults").innerHTML = `<div class="empty">没有结果。可以换关键词，或者加入 douyin / tiktok / analytics / mcp / agent。</div>`;
    return;
  }

  qs("#githubResults").innerHTML = results.map((repo, index) => {
    const similar = localSimilarity(repo);
    const kind = inferCapabilityKind(repo);
    const duplicateText = similar.length
      ? `本地已有类似：${similar.map((item) => `${item.type}:${item.name}`).join("；")}`
      : "本地未发现明显重复";
    const recommendation = similar.length
      ? "建议先查看重复项，必要时备份旧能力后安装。"
      : "可以登记为候选能力，安装前再检查 README 和权限。";
    const bridged = Boolean(window.webkit?.messageHandlers?.agentOS);
    return `
      <article class="repo-card">
        <div class="repo-title">
          <span>#${repo.rank || index + 1} · ${repo.full_name}</span>
          <span class="kind ${kind}">${kind}</span>
        </div>
        <div class="repo-desc">${repo.description || "无描述"}</div>
        <div class="tag-row">
          <span class="tag">stars ${repo.stargazers_count || 0}</span>
          <span class="tag">${repo.language || "unknown"}</span>
          <span class="tag">${repo.license?.spdx_id || "no-license"}</span>
          <span class="tag">更新 ${String(repo.updated_at || "").slice(0, 10)}</span>
        </div>
        <div class="event-action">${duplicateText}</div>
        <div class="event-action">${recommendation}</div>
        <div class="binding-actions">
          <button class="small-button primary" data-github-action="install" data-index="${index}">${bridged ? "继续安装" : "加入候选"}</button>
          <button class="small-button" data-github-action="cancel" data-index="${index}">取消</button>
          <button class="small-button danger" data-github-action="replace" data-index="${index}">${bridged ? "备份旧能力后安装" : "生成替换计划"}</button>
          <a class="small-button" href="${repo.html_url}" target="_blank" rel="noreferrer">打开 GitHub</a>
        </div>
      </article>
    `;
  }).join("");
}


function expandSearchTerms(keyword) {
  const text = keyword.trim();
  const terms = [text, "agent", "mcp", "skill", "plugin"];
  const map = [
    ["抖音", ["douyin", "tiktok", "short video", "creator analytics"]],
    ["短视频", ["short video", "tiktok", "content workflow"]],
    ["数据", ["data", "analytics", "dashboard"]],
    ["复盘", ["review", "retrospective", "insights"]],
    ["文案", ["copywriting", "content", "prompt"]],
    ["公众号", ["wechat", "article", "publishing"]],
    ["小红书", ["xiaohongshu", "rednote", "social media"]],
    ["插件", ["plugin", "extension"]],
    ["技能", ["skill", "agent skill"]]
  ];
  for (const [key, extras] of map) {
    if (text.includes(key)) terms.push(...extras);
  }
  return Array.from(new Set(terms.filter(Boolean))).slice(0, 8);
}

async function searchGitHubInBrowser(keyword) {
  const terms = expandSearchTerms(keyword);
  const queries = [
    `${keyword} agent OR mcp OR skill OR plugin in:name,description,readme`,
    `${terms.join(" ")} in:name,description,readme`
  ];
  const byName = new Map();
  let total = 0;
  for (const query of queries) {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=10`;
    const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) throw new Error(`GitHub API ${response.status}`);
    const data = await response.json();
    total += data.total_count || 0;
    for (const item of data.items || []) byName.set(item.full_name, item);
  }
  const items = Array.from(byName.values())
    .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
    .slice(0, 10)
    .map((item, index) => ({
      rank: index + 1,
      name: item.name,
      full_name: item.full_name,
      html_url: item.html_url,
      description: item.description || "",
      stargazers_count: item.stargazers_count || 0,
      language: item.language || "unknown",
      updated_at: item.updated_at || "",
      topics: item.topics || [],
      license: item.license || { spdx_id: "no-license" }
    }));
  return { ok: true, keyword, query: queries.join(" | "), total_count: total, items };
}

window.agentOSReceiveGitHubResults = function receiveGitHubResults(payload) {
  if (!payload.ok) {
    qs("#githubSearchStatus").textContent = `搜索失败：${payload.error || "未知错误"}`;
    renderGitHubResults([]);
    return;
  }
  state.githubResults = (payload.items || []).slice(0, 10);
  const queryText = payload.query ? `｜实际检索：${payload.query}` : "";
  qs("#githubSearchStatus").textContent = `GitHub stars Top ${state.githubResults.length} / 总结果 ${payload.total_count ?? "未知"}${queryText}`;
  renderGitHubResults(state.githubResults);
};

function renderAll() {
  renderMetrics();
  renderProjectRoutes();
  renderEvents();
  renderRules();
  renderPending();
  renderCandidatePool();
  renderInventory();
  renderUninstallCenter();
  renderNextActions();
  renderCheckup();
  renderScanBoundaries();
  if (state.githubResults) renderGitHubResults(state.githubResults);
}

function setView(view) {
  qsa(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  qsa(".view").forEach((section) => section.classList.toggle("active", section.id === view));
}

function bindEvents() {
  qsa(".nav-item").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  qsa(".segment").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedKind = button.dataset.kind;
      qsa(".segment").forEach((item) => item.classList.toggle("active", item === button));
      renderInventory();
    });
  });

  qs("#searchInput").addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    renderAll();
  });

  qs("#simulateEventButton").addEventListener("click", () => {
    const now = new Date();
    const time = now.toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).replaceAll("/", "-");
    state.events.unshift({
      time,
      capability: "agent-os",
      kind: "skill",
      project: "Agent OS",
      subproject: "可视化控制台",
      action: "记录一次路由检查"
    });
    renderAll();
    persistState();
  });

  qs("#refreshStateButton").addEventListener("click", () => {
    qs("#syncStatus").textContent = "正在同步";
    requestLocalAgentOSState(true);
  });

  function openUninstallCenter() {
    setView("uninstall");
  }

  qs("#openUninstallCenterButton").addEventListener("click", openUninstallCenter);
  qs("#openUninstallPanelButton").addEventListener("click", openUninstallCenter);

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-scan-mode]");
    if (!button) return;
    qs("#scanPlan").textContent = scanPlan(button.dataset.scanMode);
  });

  qs("#githubSearchButton").addEventListener("click", () => {
    const keyword = qs("#githubKeywordInput").value.trim();
    if (!keyword) {
      qs("#githubSearchStatus").textContent = "请先输入关键词。";
      return;
    }
    qs("#githubSearchStatus").textContent = `正在搜索 GitHub：${keyword}`;
    qs("#githubResults").innerHTML = `<div class="empty">搜索中...</div>`;
    if (window.webkit?.messageHandlers?.agentOS) {
      window.webkit.messageHandlers.agentOS.postMessage({
        action: "searchGitHub",
        keyword
      });
    } else {
      searchGitHubInBrowser(keyword)
        .then((payload) => window.agentOSReceiveGitHubResults(payload))
        .catch((error) => {
          qs("#githubSearchStatus").textContent = `GitHub 搜索失败：${error.message}`;
          renderGitHubResults([]);
        });
    }
  });

  document.addEventListener("click", (event) => {
    const approve = event.target.closest("[data-approve]");
    const dismiss = event.target.closest("[data-dismiss]");
    if (!approve && !dismiss) return;

    const index = Number((approve || dismiss).dataset.approve ?? (approve || dismiss).dataset.dismiss);
    const item = state.pending[index];
    if (approve && item) {
      state.events.unshift({
        time: "2026-06-08 现在",
        capability: item.skill,
        kind: "skill",
        project: item.project,
        subproject: item.subproject,
        action: "确认绑定到子项目"
      });
    }
    state.pending.splice(index, 1);
    renderAll();
    persistState();
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-capability-action]");
    if (!button) return;

    const name = button.dataset.name;
    const action = button.dataset.capabilityAction;
    const item = state.capabilities.find((capability) => capability.name === name);
    if (!item) return;

    if (action === "plan") {
      qs("#uninstallPlan").textContent = makeUninstallPlan(item);
      return;
    }

    if (action === "unbind") {
      for (const project of state.projects) {
        for (const subproject of project.subprojects) {
          subproject.skills = subproject.skills.filter((skill) => skill !== name);
        }
      }
      state.events.unshift({
        time: "2026-06-10 现在",
        capability: name,
        kind: item.kind,
        project: "Agent OS",
        subproject: "能力卸载中心",
        action: "从所有项目/子项目解绑"
      });
    }

    if (action === "disable") {
      item.disabled = true;
      state.events.unshift({
        time: "2026-06-10 现在",
        capability: name,
        kind: item.kind,
        project: "Agent OS",
        subproject: "能力卸载中心",
        action: "禁用自动路由"
      });
    }

    if (action === "uninstall") {
      qs("#uninstallPlan").textContent = makeUninstallPlan(item);
      const ok = window.confirm(`准备卸载能力：${name}\\n\\n会先解绑并禁用，然后交给本地 adapter 安全处理。继续吗？`);
      if (!ok) return;
      item.disabled = true;
      item.uninstalled = true;
      for (const project of state.projects) {
        for (const subproject of project.subprojects) {
          subproject.skills = subproject.skills.filter((skill) => skill !== name);
        }
      }
      state.events.unshift({
        time: "2026-06-10 现在",
        capability: name,
        kind: item.kind,
        project: "Agent OS",
        subproject: "能力卸载中心",
        action: "执行能力卸载流程"
      });
      if (window.webkit?.messageHandlers?.agentOS) {
        window.webkit.messageHandlers.agentOS.postMessage({
          action: "uninstallCapability",
          name,
          kind: item.kind,
          owner: item.owner,
          plan: makeUninstallPlan(item)
        });
      }
    }

    renderAll();
    persistState();
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-github-action]");
    if (!button) return;
    const repo = state.githubResults?.[Number(button.dataset.index)];
    if (!repo) return;
    const action = button.dataset.githubAction;
    const kind = inferCapabilityKind(repo);
    if (action === "cancel") {
      button.closest(".repo-card")?.remove();
      return;
    }
    const similar = localSimilarity(repo);
    const message = action === "replace"
      ? `准备备份 ${similar.length} 个相似本地能力后安装：${repo.full_name}`
      : `准备登记并安装候选能力：${repo.full_name}`;
    const ok = window.confirm(`${message}\\n\\n安装前会先生成计划，不会盲目写入系统配置。继续吗？`);
    if (!ok) return;
    state.events.unshift({
      time: "2026-06-10 现在",
      capability: repo.full_name,
      kind,
      project: "Agent OS",
      subproject: "能力获取",
      action: window.webkit?.messageHandlers?.agentOS ? (action === "replace" ? "备份旧能力后安装 GitHub 候选能力" : "继续安装 GitHub 候选能力") : "加入候选池并生成安装计划"
    });
    state.pending.unshift({
      skill: repo.full_name,
      project: "Agent OS",
      subproject: "能力获取",
      reason: `GitHub 候选 ${kind}：${repo.description || "无描述"}`
    });
    if (action === "replace") {
      for (const item of similar) {
        const capability = state.capabilities.find((cap) => cap.name === item.name);
        if (capability) capability.disabled = true;
      }
    }
    if (window.webkit?.messageHandlers?.agentOS) {
      window.webkit.messageHandlers.agentOS.postMessage({
        action: "stageGitHubCapability",
        mode: action,
        repo,
        kind,
        similar
      });
    }
    persistState();
    renderAll();
  });
}

bindEvents();
renderAll();
requestLocalAgentOSState(false);
setInterval(() => requestLocalAgentOSState(false), 30000);
