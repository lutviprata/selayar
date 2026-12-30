@echo off
setlocal
title RME Selayar
cd /d "%~dp0"
node server.js --open
if errorlevel 1 pause
