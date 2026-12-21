#!/bin/sh
# Allow pnpm to clone the private design-system GitHub repo.
# Local installs use the developer's SSH key. CI, Docker, and Vercel need a
# read token in DESIGN_SYSTEM_READ_TOKEN.
set -eu

if [ -z "${DESIGN_SYSTEM_READ_TOKEN:-}" ]; then
  echo "DESIGN_SYSTEM_READ_TOKEN is not set."
  echo "Add a GitHub token with read access to vinc-bart/design-system."
  exit 1
fi

rewrite_url="https://x-access-token:${DESIGN_SYSTEM_READ_TOKEN}@github.com/"
# git config replaces a key unless --add is used, so keep every insteadOf rule.
git config --global --unset-all "url.${rewrite_url}.insteadOf" >/dev/null 2>&1 || true
git config --global --add "url.${rewrite_url}.insteadOf" "ssh://git@github.com/"
git config --global --add "url.${rewrite_url}.insteadOf" "git@github.com:"
git config --global --add "url.${rewrite_url}.insteadOf" "https://github.com/"
