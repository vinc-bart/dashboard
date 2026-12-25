#!/bin/sh
# Vercel Ignored Build Step.
# Exit 0 skips the build. Exit 1 continues it.
#
# Preview deployments for Dependabot branches are already disabled in
# vercel.json (`git.deploymentEnabled`). This script still skips them if a
# deployment is created, and skips production rebuilds for Dependabot merges.
# Human feature branches and human merges to main still build.

set -eu

ref="${VERCEL_GIT_COMMIT_REF:-}"
author="${VERCEL_GIT_COMMIT_AUTHOR_LOGIN:-}"
message="${VERCEL_GIT_COMMIT_MESSAGE:-}"

case "$ref" in
  dependabot/*)
    exit 0
    ;;
esac

if [ "${VERCEL_ENV:-}" = "production" ]; then
  if [ "$author" = "dependabot[bot]" ]; then
    exit 0
  fi
  case "$message" in
    chore\(deps*)
      exit 0
      ;;
  esac
fi

exit 1
