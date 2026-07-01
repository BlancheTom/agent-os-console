$ErrorActionPreference = "Stop"

$Target = Join-Path $env:LOCALAPPDATA "AgentOSConsole"
$Desktop = [Environment]::GetFolderPath("Desktop")
$Shortcut = Join-Path $Desktop "Agent OS 控制台.lnk"

if (Test-Path $Shortcut) {
  Remove-Item $Shortcut -Force
}

if (Test-Path $Target) {
  Remove-Item $Target -Recurse -Force
}

Write-Host ""
Write-Host "Agent OS 控制台已卸载。"
Write-Host "注意：这只卸载 Windows 控制台本体，不会删除你的其他项目文件。"

