# Agent OS 系统原理与对外说明

这份文档是给外部朋友、协作者、潜在使用者看的说明。它不假设读者懂 Codex、Claude、MCP 或 skill，只用普通人的语言解释：这套 Agent OS 到底是什么、为什么要做、怎么工作、现在能看到什么、以后怎么继续扩展。

## 一句话解释

Agent OS 是一个本地外置控制台，用来管理你电脑里的 AI 工作能力。

它不是某一个聊天机器人，也不是某一个插件。它更像一个“AI 工作总管”：把 Codex、Claude Code、skills、plugins、MCP、项目文件、对话索引、调用记录、候选能力统一登记起来，让使用者知道：

- 我现在装了哪些能力。
- 这些能力属于哪个项目。
- 哪些能力已经启用，哪些只是候选。
- 哪些能力重复了，哪些不该乱装。
- 某个任务应该交给哪个 agent、skill、plugin 或 MCP。
- 以后换一个 agent 接手时，应该从哪里读上下文。

## 为什么需要它

很多人开始使用 AI agent 后，会遇到同一个问题：能力越来越多，但管理越来越乱。

一开始只是装一个 skill、接一个 MCP、试一个插件。过一段时间后，电脑里可能同时存在：

- Codex skills
- Claude Code plugins
- MCP servers
- 本地脚本
- 浏览器插件
- 项目规则文件
- 个人记忆文件
- 对话历史
- GitHub 上收藏但还没安装的能力

这些东西本来都很有用，但如果没有一个统一的登记系统，就会出现几个问题：

- 装过什么，自己忘了。
- 一个能力到底有没有启用，看不见。
- 不同 agent 之间能力重复，容易乱调用。
- 项目和项目之间互相污染。
- 新对话不知道旧对话做过什么。
- 后续 agent 接手时，只能靠用户重新解释。
- token、时间和注意力被反复浪费。

Agent OS 要解决的不是“让 AI 更会聊天”，而是让 AI 工作环境变得有秩序。

## 它的核心理念

Agent OS 的核心理念是：

先登记，再判断，再安装，再绑定，再调用，再记录。

也就是说，一个新能力不会因为“看起来有用”就直接全局启用。它会先进入一个有秩序的判断链路：

```text
发现能力
  -> 判断是否重复
  -> 判断适合全局还是项目级
  -> 判断是否需要用户确认
  -> 安装或放入候选池
  -> 绑定到具体项目/子项目
  -> 调用时写入记录
  -> 多次稳定使用后再晋升为长期能力
```

这套逻辑可以避免 AI 系统越用越乱。

## 系统定位

Agent OS 的定位不是替代 Codex 或 Claude。

更准确的关系是：

```text
Agent OS
  管理 Codex
  管理 Claude Code
  管理 skills
  管理 plugins
  管理 MCP
  管理项目记忆
  管理能力候选池
  管理调用记录
```

Codex 和 Claude 是实际干活的人；Agent OS 是负责登记、分配、归档和可视化的人。

可以这样理解：

- Codex：写代码、改文件、跑命令、处理项目。
- Claude Code：另一个可以协作的 agent 环境。
- Skill：某类任务的专门工作方法。
- Plugin：某类工具能力，比如浏览器、文档、表格、PPT、PDF。
- MCP：连接外部工具或本地服务的接口。
- Agent OS：把这些能力放到同一张地图上。

## 主文件、项目文件、子项目文件

Agent OS 推荐把 AI 项目管理成三层结构。

```text
主系统
  -> 项目
    -> 子项目/对话/工作台
```

### 1. 主系统层

主系统层放全局能力和总控信息。

典型内容包括：

```text
~/.agent-os/
  bin/
    agent_inventory.py
    agent_auto_register.py
    agent_conversation_index.py
    agent_project_registry.py
  registry/
    capability-bindings/
    capability-candidates/
    conversation-index.json
    local-projects.json
    usage-events.jsonl
  outputs/
    agent-os/
      inventory.compact.md
      inventory.compact.json
```

这一层解决的问题是：

- 全局装了什么。
- 哪些项目被识别。
- 哪些能力已经绑定。
- 哪些能力只是候选。
- 最近有哪些调用记录。
- 给其他 agent 的压缩清单在哪里。

### 2. 项目层

项目层是一个真实文件夹，不只是聊天窗口。

推荐结构：

```text
项目名/
  AGENTS.md
  PROJECT.md
  memory/
    thread-index.md
    decisions.md
    reusable-context.md
    raw/
  subprojects/
  outputs/
  work/
```

这一层解决的问题是：

- 这个项目是什么。
- 当前目标是什么。
- 哪些对话属于这个项目。
- 哪些决策已经确认。
- 哪些上下文可以复用。
- 哪些规则以后 agent 必须遵守。

### 3. 子项目/对话/工作台层

子项目可以是一条长期对话，也可以是一个工作台。

例如：

```text
内容创作项目/
  subprojects/
    Creator Lab/
    选题与结构工作台/
    创作板块/
    数据复盘工作台/
```

这一层解决的问题是：

- 这个任务属于哪个板块。
- 应该调用哪些 skill。
- 这个子项目的历史结论是什么。
- 这个子项目的输出文件放在哪里。

## 当前真实具备的能力

截至当前版本，本地 Agent OS 已经具备以下能力。

### 1. 能力库存

系统可以扫描并汇总本机已存在的能力，包括：

- Codex skills
- Codex plugins
- Codex MCP servers
- Claude Code marketplace 信息
- Claude 项目记忆
- 本地项目目录
- 能力候选池
- 项目绑定关系

当前清单中已经能看到：

- 32 个 Codex skills
- 7 个 Codex plugin manifests
- 7 个能力候选项
- 10 个能力绑定
- 24 个本地项目索引
- 13 条对话索引

这些数字会随着本机环境变化而变化。

### 2. 项目绑定

Agent OS 可以把某个能力绑定到具体项目或子项目。

例如：

- `cheat-on-content` 绑定到抖音内容创作与选题结构。
- `guizang-ppt-skill` 绑定到 PPT 与提案表达。
- `guizang-social-card-skill` 绑定到社媒卡片与封面。
- `qiaomu-anything-to-notebooklm` 绑定到多形态内容分发。
- `wewrite` 绑定到公众号写作工作流。
- `youtube-clipper-skill` 绑定到长视频切片。
- `frontend-design` 绑定到 Agent OS 控制台 UI 设计。

这意味着能力不是简单地“装在电脑里”，而是知道自己应该服务哪个项目。

### 3. 能力候选池

不是所有 GitHub 上看到的能力都应该马上安装。

Agent OS 现在有“能力候选池”，用于存放：

- 看起来有用，但还不确定是否适合安装的能力。
- 和现有能力可能重复的能力。
- 需要项目级启用，而不是全局启用的能力。
- 涉及浏览器登录态、记忆系统、工作流强约束的高影响能力。

当前候选池中包括：

- `superpowers`
- `web-access`
- `claude-mem`
- `pua`
- `awesome-gpt-image-2`
- `oh-story-claudecode`
- `marketingskills`

候选池的意义是：先收纳，后判断，不乱装。

### 4. 自动登记

Agent OS 有自动登记脚本，可以扫描本地环境并生成压缩清单。

它会输出两类文件：

```text
inventory.compact.md
inventory.compact.json
```

其中 `inventory.compact.md` 是给人和 agent 快速阅读的摘要版，`inventory.compact.json` 是给程序进一步处理的结构化版。

### 5. 对话索引

系统会维护一个对话索引，用来记录 Codex 和 Claude 里的相关对话。

它不是把所有聊天原文无脑复制进去，而是更偏向记录：

- 对话属于哪个项目。
- 对话标题是什么。
- 大概用途是什么。
- 是否有可复用结论。

这样既能减少隐私风险，也能减少 token 浪费。

### 6. 调用记录

Agent OS 有统一的调用事件日志：

```text
~/.agent-os/registry/usage-events.jsonl
```

它记录的是能力调用的元数据，比如：

- 什么时候调用。
- 调用了哪个能力。
- 属于哪个项目。
- 做了什么动作。

它不应该记录密码、token、cookie、完整私密聊天内容。

### 7. 桌面可视化控制台

系统已经有本地桌面控制台形态。

控制台包含这些页面：

- 总览
- 外置总控
- 能力获取
- 能力候选池
- 自动分配
- 能力池
- 卸载中心
- 调用记录

它的目的不是做一个网页登录后台，而是在本地打开一个桌面窗口，让用户能看见当前 AI 工作环境的状态。

### 8. 能力获取

控制台里设计了“能力获取”入口。

目标是让用户输入一个自然语言关键词，例如：

```text
抖音数据复盘
```

系统去 GitHub 搜索相关 agent 能力、skill、插件或提示词库，并结合本地能力池判断：

- 本地是否已有类似能力。
- 这个能力是否值得安装。
- 是直接安装，还是放入候选池。
- 如果重复，是否要取消或替换。

理想交互是：

```text
发现本地已有类似能力。

请选择：
继续安装
取消
卸载类似能力后安装
```

当前版本已经有这个方向的界面和本地相似判断思路，后续可继续增强 GitHub 搜索质量、安装流程和版本更新机制。

### 9. 卸载中心

卸载中心管理的不是卸载 Agent OS 软件本身，而是卸载或解绑 AI 能力。

包括：

- skill
- plugin
- MCP
- agent
- CLI 能力
- 项目绑定

它的原则是先生成卸载计划，再执行实际移除，避免误删。

## 它如何帮助别人理解 AI 工作流

普通用户不一定理解 skill、MCP、plugin 的区别。

Agent OS 可以用更直观的话解释：

- skill：一种专门做事的方法。
- plugin：一种工具能力。
- MCP：连接外部工具或本地服务的接口。
- agent：一个能承担任务的 AI 工作角色。
- 项目记忆：这个项目已经确认过的背景和规则。
- 候选池：先收藏、待验证、不乱装。
- 调用记录：谁在什么时候用了什么能力。

所以它不是要求用户先学一堆技术名词，而是把技术名词放到一个可视化的管理框架里。

用户只需要理解一个简单模型：

```text
我要做什么
  -> 系统判断属于哪个项目
  -> 系统找已有能力
  -> 有就调用
  -> 没有就推荐候选
  -> 用完记录下来
```

## 整个工作链路

Agent OS 的完整链路可以拆成 8 步。

### 第一步：发现

能力可以来自：

- 用户手动安装。
- GitHub 搜索。
- 团队文档推荐。
- Claude marketplace。
- Codex skill 列表。
- 项目里已有脚本。
- MCP 配置文件。

### 第二步：识别

系统判断它是什么：

- skill
- plugin
- MCP
- agent
- CLI
- prompt library
- reference library
- memory system
- workflow template

### 第三步：去重

系统检查本地是否已经有类似能力。

例如用户看到一个“写公众号”的 GitHub 项目，Agent OS 会检查本地是否已经有 `wewrite` 或类似内容工作流。

### 第四步：分级

系统判断它应该放在哪里：

```text
一次性任务
  -> 当前对话

某个项目专用
  -> 项目规则或项目能力

全局都要用
  -> 全局 skill/plugin/MCP

还不确定
  -> 能力候选池
```

### 第五步：安装或候选

如果确定能用，就安装或登记。

如果还不确定，就放入候选池。

### 第六步：绑定

把能力绑定到项目或子项目。

能力不是孤立存在，而是和真实工作场景绑定。

### 第七步：调用

当用户发起任务时，Agent OS 根据项目、任务类型和能力绑定选择合适工具。

### 第八步：记录与晋升

调用后写入记录。

如果一个能力反复被证明有用，再晋升为长期规则、skill、plugin、MCP 或专门 agent。

## 和普通聊天机器人的区别

普通聊天机器人通常是：

```text
用户说一句
AI 回一句
下一次重新解释
```

Agent OS 想做的是：

```text
用户做一个项目
AI 记录项目结构
AI 绑定能力
AI 记录调用
AI 沉淀决策
下一次自动接上
```

它更像是“个人 AI 工作系统”，而不是单次聊天窗口。

## 和公司系统的边界

这套系统可以作为个人开源项目说明，但要注意边界。

准确说法：

- 它是个人本地 Agent OS。
- 它管理个人项目、个人资料、提示词、能力插件、调用记录和项目记忆。
- 它可以作为个人工作台开源。
- 它不是公司内部系统。
- 它不应该公开公司机密资料、客户数据、内部文档或未授权资产。

不建议对外夸大说法：

- 不要说它已经完全自动接管所有 AI。
- 不要说它可以无风险监控所有软件。
- 不要说它能自动理解所有对话原文。
- 不要说它已经是成熟商业级平台。

更准确的说法是：

Agent OS 是一个本地优先的 AI 能力管理和项目记忆控制台，目标是让多 agent、多 skill、多插件、多 MCP 的使用变得可见、可控、可追溯。

## 当前适合怎么给别人看

如果要给朋友看，建议按这个顺序讲：

### 1. 先讲痛点

“我用 AI agent 越来越多，装了很多 skill、plugin、MCP，但后来发现一个问题：我不知道哪些装了、哪些在用、哪些重复、哪些该归到哪个项目。”

### 2. 再讲核心想法

“所以我做了一个本地 Agent OS，把这些能力都登记起来，变成一个外置控制台。”

### 3. 再讲它不是替代 AI

“它不是新的聊天机器人，它是管理聊天机器人和插件能力的系统。”

### 4. 再讲当前能看到什么

“现在它能看本机 skills、plugins、项目、候选能力、绑定关系、调用记录，还能打开本地桌面控制台。”

### 5. 最后讲未来

“以后我希望它能从 GitHub 搜索社区能力，结合本地知识库判断是否重复，再决定安装、取消或替换。”

## 当前文件和安装包

当前项目中已经有以下产物：

```text
outputs/agent-os-dashboard/
  index.html
  styles.css
  app.js

outputs/release/
  AgentOSConsole-macOS.zip
  AgentOSConsole-macOS.dmg
  AgentOSConsole-Windows.zip
```

macOS 版本是本地桌面 app。

Windows 版本目前是便携版，使用 Edge 或 Chrome 的 app 模式打开本地控制台界面。

两者都不是官方 OpenAI 或 Anthropic 产品，而是本地外置 Agent OS 控制台。

## 开源时应该怎么描述

如果未来开源，建议 README 用这个定位：

```text
Agent OS is a local-first control plane for managing AI agent capabilities,
project memory, skills, plugins, MCP tools, candidate abilities, and usage logs
across Codex, Claude Code, and local developer workflows.
```

中文可以写：

```text
Agent OS 是一个本地优先的 AI agent 外置控制台，用于管理 Codex、Claude Code、本地项目、skills、plugins、MCP、候选能力和调用记录。
```

开源仓库建议包含：

```text
README.md
docs/
  architecture.md
  concepts.md
  install.md
  privacy.md
  roadmap.md
app/
  desktop-console/
scripts/
  agent_inventory.py
  agent_auto_register.py
  agent_conversation_index.py
  agent_project_registry.py
templates/
  AGENTS.template.md
  PROJECT.template.md
examples/
  sample-inventory.compact.md
  sample-capability-candidate.md
  sample-capability-binding.json
```

必须注意：

- 不要提交自己的真实 token。
- 不要提交完整聊天记录。
- 不要提交公司或客户资料。
- 示例数据要脱敏。
- 明确标注这不是 Codex、Claude、OpenAI、Anthropic 官方产品。

## 隐私和安全原则

Agent OS 应该坚持几个原则：

- 本地优先。
- 不默认上传用户文件。
- 不记录密码、token、cookie。
- 不默认读取完整聊天原文。
- 不自动升级全局规则。
- 不静默安装高风险能力。
- 涉及浏览器登录态的能力必须任务级确认。
- 卸载能力前先生成计划。

这也是它和“乱装插件”的区别。

## 哪些是已经实现，哪些是规划

### 已经实现或已有雏形

- 本地 Agent OS 目录。
- 能力库存扫描。
- compact inventory 输出。
- Codex skills 清单。
- Codex plugins 清单。
- Claude marketplace 摘要。
- 本地项目索引。
- 对话索引。
- 能力候选池。
- 能力绑定表。
- 调用事件日志。
- macOS 桌面控制台。
- Windows 便携包。
- 控制台里的总览、能力池、候选池、能力获取、卸载中心等页面。

### 正在完善或规划

- 更稳定的 GitHub 能力搜索。
- 中文关键词自动扩展。
- 本地能力相似度判断。
- 一键安装、取消、替换的完整闭环。
- 更强的 MCP/skill/plugin 卸载执行器。
- 自动更新机制。
- 更完整的跨 agent 调用日志。
- 面向开源用户的初始化向导。
- 更规范的插件市场/能力市场格式。

## 一个普通人的理解版本

如果用最简单的话说：

以前使用 AI，就像请了很多临时工。每个人会一点东西，但你不知道谁会什么，也不知道谁之前干过什么。

Agent OS 做的事情，就是给这些临时工建一个办公室：

- 门口有登记表。
- 墙上有项目地图。
- 抽屉里有工具清单。
- 白板上有当前任务。
- 档案柜里有历史决策。
- 每次谁用了什么工具，都留一条记录。

这样，下次再来一个新的 agent，不用从零开始问你：“你之前做过什么？”

它可以先看项目说明、能力清单和调用记录，然后直接进入工作。

## 总结

Agent OS 的价值不在于“又多了一个 AI 工具”。

它真正解决的是 AI 工具越用越多之后的秩序问题：

- 能力可见。
- 项目可管。
- 对话可索引。
- 调用可追踪。
- 候选可沉淀。
- 安装可判断。
- 卸载可规划。
- 多 agent 可以协同。

它的最终目标是让个人电脑变成一个有结构的 AI 工作系统，而不是一堆散落的聊天记录、插件和脚本。

