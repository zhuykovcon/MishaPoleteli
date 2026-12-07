#!/usr/bin/env bash
# Запуск Expo в обход студенческого прокси:
# прокси блокирует часть внешних запросов (npm, React Native DevTools).
set -euo pipefail
cd "$(dirname "$0")"

unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY

exec npx expo start "$@"
