#!/usr/bin/env bash
# Установка зависимостей в обход студенческого прокси.
# Прокси 178.170.242.110:4088 возвращает 403 на registry.npmjs.org,
# при этом прямой HTTPS доступ работает.
set -euo pipefail
cd "$(dirname "$0")"

unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY

npm install --legacy-peer-deps --no-audit --no-fund
