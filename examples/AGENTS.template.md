# Agent 入口说明

这个文件是给 Codex、Claude Code、Gemini 或其他 agent 进入本项目时读取的入口。

## 项目身份

项目名称：

项目目标：

当前阶段：

核心成果文件：

## 进入项目先读

请按顺序读取：

1. `PROJECT.md`
2. `memory/reusable-context.md`
3. `memory/decisions.md`
4. `memory/thread-index.md`
5. 当前子项目下的 `AGENTS.md` 或 `README.md`

## 工作规则

- 先使用项目内已有定位、边界和决策，不要重复发明方向。
- 对话结论先沉淀到项目记忆，不要直接升级成全局记忆。
- 涉及用户偏好、长期规则、skill、plugin、MCP、专门 agent 时，需要明确说明升级理由。
- 不读取或记录密钥、token、浏览器登录态和隐私原始日志。
- 输出文件放到 `outputs/`。
- 临时脚本、草稿、分析放到 `work/`。

## 记忆升级规则

单次想法：
留在当前对话或 `memory/thread-index.md`。

项目决策：
写入 `memory/decisions.md`。

可复用背景：
写入 `memory/reusable-context.md`。

项目级规则：
写入本项目 `AGENTS.md`。

重复工作流：
考虑升级为 skill 或命令。

需要连接外部系统：
考虑 plugin 或 MCP。

