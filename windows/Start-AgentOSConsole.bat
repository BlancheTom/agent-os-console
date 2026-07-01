@echo off
setlocal
set "APP_DIR=%~dp0web"
set "INDEX=%APP_DIR%\index.html"

if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app="file:///%INDEX:\=/%"
  exit /b
)

if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app="file:///%INDEX:\=/%"
  exit /b
)

start "" "%INDEX%"

