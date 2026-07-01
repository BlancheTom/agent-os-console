import AppKit
import Foundation
import WebKit

extension URLSession {
    func syncDataTask(with request: URLRequest) throws -> (Data, URLResponse) {
        let semaphore = DispatchSemaphore(value: 0)
        var result: Result<(Data, URLResponse), Error>!
        dataTask(with: request) { data, response, error in
            if let error {
                result = .failure(error)
            } else if let data, let response {
                result = .success((data, response))
            } else {
                result = .failure(NSError(domain: "AgentOSConsole", code: -1, userInfo: [NSLocalizedDescriptionKey: "GitHub 返回为空"]))
            }
            semaphore.signal()
        }.resume()
        semaphore.wait()
        return try result.get()
    }
}

final class AgentOSWebApp: NSObject, NSApplicationDelegate, WKScriptMessageHandler {
    var window: NSWindow!
    var webView: WKWebView!

    func applicationDidFinishLaunching(_ notification: Notification) {
        let config = WKWebViewConfiguration()
        config.preferences.javaScriptCanOpenWindowsAutomatically = true
        config.userContentController.add(self, name: "agentOS")

        window = NSWindow(
            contentRect: NSRect(x: 120, y: 120, width: 1280, height: 820),
            styleMask: [.titled, .closable, .miniaturizable, .resizable],
            backing: .buffered,
            defer: false
        )
        window.title = "Agent OS 控制台"
        window.minSize = NSSize(width: 1040, height: 680)
        window.center()

        webView = WKWebView(frame: .zero, configuration: config)
        webView.translatesAutoresizingMaskIntoConstraints = false
        window.contentView = NSView()
        window.contentView?.addSubview(webView)
        NSLayoutConstraint.activate([
            webView.leadingAnchor.constraint(equalTo: window.contentView!.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: window.contentView!.trailingAnchor),
            webView.topAnchor.constraint(equalTo: window.contentView!.topAnchor),
            webView.bottomAnchor.constraint(equalTo: window.contentView!.bottomAnchor)
        ])

        if let webDir = Bundle.main.resourceURL?.appendingPathComponent("web"),
           FileManager.default.fileExists(atPath: webDir.appendingPathComponent("index.html").path) {
            webView.loadFileURL(webDir.appendingPathComponent("index.html"), allowingReadAccessTo: webDir)
        } else {
            webView.loadHTMLString("<h1>Agent OS 控制台</h1><p>本地资源未找到。</p>", baseURL: nil)
        }

        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
        true
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "agentOS",
              let body = message.body as? [String: Any],
              let action = body["action"] as? String else { return }
        if action == "uninstallCapability" {
            uninstallCapability(body)
        } else if action == "searchGitHub" {
            searchGitHub(body)
        } else if action == "stageGitHubCapability" {
            stageGitHubCapability(body)
        } else if action == "loadAgentOSState" {
            sendAgentOSState()
        } else if action == "refreshAgentOSState" {
            refreshAgentOSState()
        } else if action == "refreshPage" {
            refreshPage()
        }
    }

    func refreshPage() {
        DispatchQueue.main.async { [weak self] in
            guard let self else { return }
            if let webDir = Bundle.main.resourceURL?.appendingPathComponent("web") {
                self.webView.loadFileURL(webDir.appendingPathComponent("index.html"), allowingReadAccessTo: webDir)
            } else {
                self.webView.reload()
            }
        }
    }

    func jsonObject(at url: URL) -> Any? {
        guard let data = try? Data(contentsOf: url) else { return nil }
        return try? JSONSerialization.jsonObject(with: data)
    }

    func jsonLines(at url: URL, limit: Int = 80) -> [[String: Any]] {
        guard let text = try? String(contentsOf: url, encoding: .utf8) else { return [] }
        return text.split(separator: "\n").suffix(limit).compactMap { line in
            guard let data = String(line).data(using: .utf8),
                  let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else {
                return nil
            }
            return object
        }
    }

    func sendAgentOSState(error: String? = nil) {
        let home = FileManager.default.homeDirectoryForCurrentUser
        let inventoryURL = home.appendingPathComponent(".agent-os/outputs/agent-os/inventory.compact.json")
        let registerEventsURL = home.appendingPathComponent(".agent-os/outputs/agent-os/registry/auto-register-events.jsonl")
        let usageEventsURL = home.appendingPathComponent(".agent-os/registry/usage-events.jsonl")
        let stateURL = home.appendingPathComponent(".agent-os/outputs/agent-os/registry/auto-register-state.json")

        var payload: [String: Any] = [
            "ok": error == nil,
            "error": error ?? "",
            "loaded_at": ISO8601DateFormatter().string(from: Date()),
            "inventory": jsonObject(at: inventoryURL) ?? NSNull(),
            "auto_register_events": jsonLines(at: registerEventsURL, limit: 120),
            "usage_events": jsonLines(at: usageEventsURL, limit: 120),
            "auto_register_state": jsonObject(at: stateURL) ?? NSNull()
        ]
        if let error {
            payload["error"] = error
        }
        guard let data = try? JSONSerialization.data(withJSONObject: payload),
              let json = String(data: data, encoding: .utf8) else { return }
        DispatchQueue.main.async { [weak self] in
            self?.webView.evaluateJavaScript("window.agentOSReceiveLocalState(\(json));")
        }
    }

    func refreshAgentOSState() {
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            let home = FileManager.default.homeDirectoryForCurrentUser.path
            let process = Process()
            process.executableURL = URL(fileURLWithPath: "/usr/bin/python3")
            process.arguments = [
                "\(home)/.agent-os/bin/agent_auto_register.py",
                "--force",
                "--workspace",
                home,
                "--out-dir",
                "\(home)/.agent-os/outputs/agent-os",
                "--state",
                "\(home)/.agent-os/outputs/agent-os/registry/auto-register-state.json",
                "--events",
                "\(home)/.agent-os/outputs/agent-os/registry/auto-register-events.jsonl",
                "--inventory-script",
                "\(home)/.agent-os/bin/agent_inventory.py"
            ]
            let errorPipe = Pipe()
            process.standardError = errorPipe
            do {
                try process.run()
                process.waitUntilExit()
                if process.terminationStatus == 0 {
                    self?.sendAgentOSState()
                } else {
                    let data = errorPipe.fileHandleForReading.readDataToEndOfFile()
                    let message = String(data: data, encoding: .utf8) ?? "刷新失败"
                    self?.sendAgentOSState(error: message)
                }
            } catch {
                self?.sendAgentOSState(error: error.localizedDescription)
            }
        }
    }

    func searchGitHub(_ body: [String: Any]) {
        let keyword = body["keyword"] as? String ?? ""
        let queries = expandGitHubQueries(keyword)
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            var byName: [String: [String: Any]] = [:]
            var totalCount = 0
            for query in queries {
                var components = URLComponents(string: "https://api.github.com/search/repositories")!
                components.queryItems = [
                    URLQueryItem(name: "q", value: query),
                    URLQueryItem(name: "sort", value: "stars"),
                    URLQueryItem(name: "order", value: "desc"),
                    URLQueryItem(name: "per_page", value: "10")
                ]
                guard let url = components.url else { continue }
                var request = URLRequest(url: url)
                request.setValue("application/vnd.github+json", forHTTPHeaderField: "Accept")
                request.setValue("AgentOSConsole", forHTTPHeaderField: "User-Agent")
                do {
                    let (data, _) = try URLSession.shared.syncDataTask(with: request)
                    guard let json = try JSONSerialization.jsonObject(with: data) as? [String: Any],
                          let items = json["items"] as? [[String: Any]] else {
                        continue
                    }
                    totalCount += json["total_count"] as? Int ?? 0
                    for item in items {
                        if let fullName = item["full_name"] as? String {
                            byName[fullName] = item
                        }
                    }
                } catch {
                    continue
                }
            }
            let sorted = byName.values.sorted {
                ($0["stargazers_count"] as? Int ?? 0) > ($1["stargazers_count"] as? Int ?? 0)
            }
            let mapped = sorted.prefix(10).enumerated().map { index, item -> [String: Any] in
                let license = item["license"] as? [String: Any]
                return [
                    "rank": index + 1,
                    "name": item["name"] ?? "",
                    "full_name": item["full_name"] ?? "",
                    "html_url": item["html_url"] ?? "",
                    "description": item["description"] ?? "",
                    "stargazers_count": item["stargazers_count"] ?? 0,
                    "language": item["language"] ?? "",
                    "updated_at": item["updated_at"] ?? "",
                    "topics": item["topics"] ?? [],
                    "license": ["spdx_id": license?["spdx_id"] ?? "no-license"]
                ]
            }
            self?.sendGitHubResult([
                "ok": true,
                "keyword": keyword,
                "query": queries.joined(separator: " | "),
                "total_count": totalCount,
                "items": mapped
            ])
        }
    }

    func expandGitHubQueries(_ keyword: String) -> [String] {
        let trimmed = keyword.trimmingCharacters(in: .whitespacesAndNewlines)
        var englishTerms = ["agent", "mcp", "skill", "plugin", "automation"]
        let mappings: [(String, [String])] = [
            ("抖音", ["douyin", "tiktok", "short-video", "creator", "analytics", "dashboard"]),
            ("短视频", ["short-video", "tiktok", "creator", "content", "analytics"]),
            ("数据", ["data", "analytics", "dashboard", "reporting"]),
            ("复盘", ["review", "retrospective", "analytics", "insights"]),
            ("插件", ["plugin", "extension"]),
            ("技能", ["skill", "agent-skill"]),
            ("智能体", ["agent", "ai-agent"]),
            ("工作流", ["workflow", "automation"]),
            ("文案", ["copywriting", "prompt", "content"]),
            ("小红书", ["xiaohongshu", "rednote", "social-media"]),
            ("世界杯", ["world-cup", "football", "soccer", "prediction"])
        ]
        for (needle, extras) in mappings where trimmed.contains(needle) {
            englishTerms.append(contentsOf: extras)
        }
        var seen = Set<String>()
        let uniqueEnglish = englishTerms
            .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
            .filter { !$0.isEmpty }
            .filter { term in
                if seen.contains(term.lowercased()) { return false }
                seen.insert(term.lowercased())
                return true
            }
        let focused = Array(uniqueEnglish.prefix(7)).joined(separator: " ")
        let broad = uniqueEnglish.filter { ["agent", "mcp", "skill", "plugin", "automation"].contains($0) == false }.prefix(5).joined(separator: " ")
        let dashboard = uniqueEnglish.filter { ["analytics", "dashboard", "data", "reporting", "insights", "creator", "tiktok", "douyin"].contains($0) }.prefix(6).joined(separator: " ")
        var queries = [trimmed, focused, broad, dashboard, "agent mcp skill plugin"].filter { !$0.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }
        var querySeen = Set<String>()
        queries = queries.filter { query in
            let key = query.lowercased()
            if querySeen.contains(key) { return false }
            querySeen.insert(key)
            return true
        }
        return Array(queries.prefix(5))
    }

    func sendGitHubResult(_ payload: [String: Any]) {
        guard let data = try? JSONSerialization.data(withJSONObject: payload),
              let json = String(data: data, encoding: .utf8) else { return }
        DispatchQueue.main.async { [weak self] in
            self?.webView.evaluateJavaScript("window.agentOSReceiveGitHubResults(\(json));")
        }
    }

    func stageGitHubCapability(_ body: [String: Any]) {
        let repo = body["repo"] as? [String: Any] ?? [:]
        let fullName = repo["full_name"] as? String ?? "unknown"
        let mode = body["mode"] as? String ?? "install"
        let kind = body["kind"] as? String ?? "capability"
        let home = FileManager.default.homeDirectoryForCurrentUser
        let dir = home.appendingPathComponent(".agent-os/github-candidates", isDirectory: true)
        let stamp = ISO8601DateFormatter().string(from: Date()).replacingOccurrences(of: ":", with: "-")
        let safeName = fullName.replacingOccurrences(of: "/", with: "__")
        let url = dir.appendingPathComponent("\(safeName)-\(stamp).json")
        do {
            try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
            var payload = body
            payload["staged_at"] = stamp
            payload["note"] = "Agent OS 能力获取候选。安装前需要适配器确认写入位置、权限、卸载方式。"
            let data = try JSONSerialization.data(withJSONObject: payload, options: [.prettyPrinted])
            try data.write(to: url)
            let alert = NSAlert()
            alert.messageText = "已登记 GitHub 候选能力"
            alert.informativeText = "能力：\(fullName)\n类型：\(kind)\n模式：\(mode)\n\n已写入：\n\(url.path)"
            alert.runModal()
        } catch {
            let alert = NSAlert()
            alert.messageText = "登记失败"
            alert.informativeText = error.localizedDescription
            alert.runModal()
        }
    }

    func uninstallCapability(_ body: [String: Any]) {
        let name = body["name"] as? String ?? "unknown"
        let kind = body["kind"] as? String ?? "unknown"
        let plan = body["plan"] as? String ?? ""
        let alert = NSAlert()
        alert.messageText = "卸载能力：\(name)"
        alert.informativeText = "Agent OS 会先生成卸载计划。对自定义 Codex skill 可安全移入回收站；系统能力、插件、MCP、CLI 会先记录计划，等待专用 adapter 执行。"
        alert.alertStyle = .warning
        alert.addButton(withTitle: "继续")
        alert.addButton(withTitle: "取消")
        guard alert.runModal() == .alertFirstButtonReturn else { return }

        let home = FileManager.default.homeDirectoryForCurrentUser
        let plansDir = home.appendingPathComponent(".agent-os/uninstall-plans", isDirectory: true)
        let trashDir = home.appendingPathComponent(".agent-os/trash/skills", isDirectory: true)
        let stamp = ISO8601DateFormatter().string(from: Date()).replacingOccurrences(of: ":", with: "-")
        let planURL = plansDir.appendingPathComponent("\(name)-\(stamp).md")
        do {
            try FileManager.default.createDirectory(at: plansDir, withIntermediateDirectories: true)
            try FileManager.default.createDirectory(at: trashDir, withIntermediateDirectories: true)
            try plan.write(to: planURL, atomically: true, encoding: .utf8)

            var message = "已生成卸载计划：\n\(planURL.path)"
            if kind == "skill" {
                let skillURL = home.appendingPathComponent(".codex/skills/\(name)", isDirectory: true)
                if FileManager.default.fileExists(atPath: skillURL.path) {
                    let target = trashDir.appendingPathComponent("\(name)-\(stamp)", isDirectory: true)
                    try FileManager.default.moveItem(at: skillURL, to: target)
                    message += "\n\n自定义 Codex skill 已移入回收站：\n\(target.path)"
                } else {
                    message += "\n\n未发现可安全移动的自定义 Codex skill 文件夹；已保留为计划。"
                }
            } else {
                message += "\n\n该类型暂不直接删除文件，等待专用 adapter：\(kind)。"
            }

            let done = NSAlert()
            done.messageText = "能力卸载流程已执行"
            done.informativeText = message
            done.runModal()
        } catch {
            let errorAlert = NSAlert()
            errorAlert.messageText = "能力卸载失败"
            errorAlert.informativeText = error.localizedDescription
            errorAlert.runModal()
        }
    }
}

let app = NSApplication.shared
let delegate = AgentOSWebApp()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
