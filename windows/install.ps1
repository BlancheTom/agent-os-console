$ErrorActionPreference = "Stop"

$Source = Split-Path -Parent $MyInvocation.MyCommand.Path
$Target = Join-Path $env:LOCALAPPDATA "AgentOSConsole"
$Desktop = [Environment]::GetFolderPath("Desktop")
$Shortcut = Join-Path $Desktop "Agent OS 控制台.lnk"

if (Test-Path $Target) {
  Remove-Item $Target -Recurse -Force
}

New-Item -ItemType Directory -Path $Target | Out-Null
Copy-Item -Path (Join-Path $Source "*") -Destination $Target -Recurse -Force

$Launcher = Join-Path $Target "Start-AgentOSConsole.bat"
$WScript = New-Object -ComObject WScript.Shell
$Link = $WScript.CreateShortcut($Shortcut)
$Link.TargetPath = $Launcher
$Link.WorkingDirectory = $Target
$Link.Description = "Agent OS 控制台"
$Link.Save()

Write-Host ""
Write-Host "Agent OS 控制台已安装。"
Write-Host "安装位置: $Target"
Write-Host "桌面快捷方式: $Shortcut"
Write-Host ""
Write-Host "你现在可以双击桌面上的「Agent OS 控制台」打开。"

