@echo off
cd /d "%~dp0"
echo TTG website design test: http://127.0.0.1:3100
echo Keep this window open while viewing the test. Close it to stop.
call npm.cmd run start -- --hostname 127.0.0.1 --port 3100
