FROM node:22-alpine3.24 AS base

FROM base AS deps
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG VITE_BASE_API_URL
ARG VITE_WS_URL

ENV VITE_BASE_API_URL=$VITE_BASE_API_URL
ENV VITE_WS_URL=$VITE_WS_URL

RUN yarn build

FROM base AS runner
WORKDIR /app
COPY --from=builder /app/dist ./
RUN yarn global add serve
EXPOSE 3000

CMD ["serve", "-s", ".", "-l", "3000"]
