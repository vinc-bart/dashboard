FROM node:22-bookworm-slim AS base
RUN apt-get update \
  && apt-get install -y --no-install-recommends g++ make python3 git ca-certificates \
  && rm -rf /var/lib/apt/lists/*
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY scripts/setup-private-git.sh ./scripts/setup-private-git.sh
# Private github:vinc-bart/design-system. Pass a read token at build time:
# docker build --build-arg DESIGN_SYSTEM_READ_TOKEN=...
ARG DESIGN_SYSTEM_READ_TOKEN
RUN DESIGN_SYSTEM_READ_TOKEN="$DESIGN_SYSTEM_READ_TOKEN" sh scripts/setup-private-git.sh \
  && pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Placeholders for `next build` page-data collection only (not used at runtime).
ENV BETTER_AUTH_SECRET=build-placeholder-secret-32chars-minok
ENV BETTER_AUTH_URL=http://localhost:3000
ENV DATA_DIR=/tmp/dashboard-build-data
RUN pnpm build

FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
ENV DATA_DIR=/app/data

RUN mkdir -p /app/data \
  && chown -R node:node /app

COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY docker-entrypoint.sh /app/docker-entrypoint.sh
RUN chmod 755 /app/docker-entrypoint.sh

EXPOSE 3000
# Non-root by default (Sonar docker:S6471). Start as root only when a host
# volume needs chown; the entrypoint then drops to `node`.
USER node
ENTRYPOINT ["/app/docker-entrypoint.sh"]
CMD ["node", "server.js"]
