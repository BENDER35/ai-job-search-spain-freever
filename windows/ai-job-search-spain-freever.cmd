@echo off
rem Lanzador Windows para AI Job Search (delega en el .ps1 de esta carpeta)
setlocal
powershell -ExecutionPolicy Bypass -File "%~dp0ai-job-search-spain-freever.ps1" %*
exit /b %ERRORLEVEL%
