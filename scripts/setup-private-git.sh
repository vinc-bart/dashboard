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

git config --global url."https://x-access-token:${DESIGN_SYSTEM_READ_TOKEN}@github.com/".insteadOf "ssh://git@github.com/"
git config --global url."https://x-access-token:${DESIGN_SYSTEM_READ_TOKEN}@github.com/".insteadOf "git@github.com:"
git config --global url."https://x-access-token:${DESIGN_SYSTEM_READ_TOKEN}@github.com/".insteadOf "https://github.com/"
