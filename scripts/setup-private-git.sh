#!/bin/sh
# Allow pnpm to clone the private design-system GitHub repo.
# Local installs use the developer's SSH key. CI, Docker, and Vercel need a
# read token in DESIGN_SYSTEM_READ_TOKEN.
#
# GIT_CONFIG_GLOBAL must point at a dedicated file so the token never lands in
# the user ~/.gitconfig. Callers must export the same path for the later
# `pnpm install`.
set -eu

if [ -z "${DESIGN_SYSTEM_READ_TOKEN:-}" ]; then
  echo "DESIGN_SYSTEM_READ_TOKEN is not set."
  echo "Add a GitHub token with read access to vinc-bart/design-system."
  exit 1
fi

if [ -z "${GIT_CONFIG_GLOBAL:-}" ]; then
  echo "GIT_CONFIG_GLOBAL is not set."
  echo "Point it at a dedicated file, for example /tmp/design-system-gitconfig."
  exit 1
fi

rewrite_url="https://x-access-token:${DESIGN_SYSTEM_READ_TOKEN}@github.com/"
# git config replaces a key unless --add is used, so keep every insteadOf rule.
git config --global --unset-all "url.${rewrite_url}.insteadOf" >/dev/null 2>&1 || true
git config --global --add "url.${rewrite_url}.insteadOf" "ssh://git@github.com/"
git config --global --add "url.${rewrite_url}.insteadOf" "git@github.com:"
git config --global --add "url.${rewrite_url}.insteadOf" "https://github.com/"
