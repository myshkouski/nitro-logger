# nitro-logger

[![npm version](https://img.shields.io/npm/v/nitro-logger.svg)](https://npmjs.com/package/nitro-logger)
[![Build Status](https://github.com/myshkouski/nitro-logger/actions/workflows/ci.yml/badge.svg)](https://github.com/myshkouski/nitro-logger/actions/workflows/ci.yml)
[![codecov](https://codecov.io/github/myshkouski/nitro-logger/graph/badge.svg?token=NDSOY32ZB5)](https://codecov.io/github/myshkouski/nitro-logger)
[![License](https://img.shields.io/github/license/myshkouski/nitro-logger.svg)](https://github.com/myshkouski/nitro-logger/blob/main/LICENSE)

HTTP request logging module for [Nitro](https://nitro.build) and [Nitropack](https://nitropack.dev).

Logs every incoming request in an Apache-style, colorized line via [consola](https://github.com/unjs/consola).

## Features

- Works with both Nitro 3+ and legacy Nitropack 2
- Colorized, Apache-like log lines: IP, timestamp, request line, status, bytes, referer, user agent
- Status-code aware coloring (2xx/3xx green, 4xx yellow, 5xx red)
- Optional `X-Forwarded-For` support for proxied deployments
- Auto-inlines runtime code so no extra build config is required

## Installation

```sh
pnpm add nitro-logger
```

## Usage

Register the module in your Nitro config:

```ts
// nitro.config.ts (Nitro 3+)
import { defineConfig } from "nitro";

export default defineConfig({
  modules: ["nitro-logger"],
});
```

```ts
// nitro.config.ts (Nitropack 2 / legacy)
import { defineNitroConfig } from "nitropack/config";

export default defineNitroConfig({
  modules: ["nitro-logger"],
});
```

Each request then produces a log line like:

```
[nitro:event] ℹ 127.0.0.1 - [Nov 26 2026 21:02:03 GMT] "GET http://localhost:3000/api/hello HTTP/1.1" 200 0 "-" "curl/8.22.0"
```

## Configuration

Runtime config (in `nitro.config.ts`):

```ts
export default defineConfig({
  runtimeConfig: {
    logger: {
      // Trust X-Forwarded-For when resolving the client IP.
      // Default: false
      proxy: true,
    },
  },
  modules: ["nitro-logger"],
});
```

## Log format

| Field      | Source                                                            |
| ---------- | ----------------------------------------------------------------- |
| IP         | `getRequestIP` (`x-forwarded-for` when `logger.proxy` is enabled) |
| Time       | Local time, `en-US`, 24h, with timezone                           |
| Request    | `METHOD URL HTTP/VERSION`                                         |
| Status     | Response status code                                              |
| Bytes      | `content-length` response header                                  |
| Referer    | `referer` request header                                          |
| User agent | `user-agent` request header                                       |

Missing values fall back to `-` (or `0` for bytes).

## Development

```sh
pnpm install
pnpm dev            # build in watch mode
pnpm playground     # run the Nitro 3 playground
pnpm playground:legacy  # run the Nitropack 2 playground
```

## Project structure

```
src/
  index.ts                 # public entry (re-exports the module)
  module/index.ts          # Nitro/Nitropack module: wires up the plugin
  runtime/
    plugins/
      logger.ts            # Nitro 3+ response hook
      legacyLogger.ts      # Nitropack 2 afterResponse hook
    utils/
      getConsolaLogger.ts  # consola instance with tag
      getLoggerConfig.ts   # reads runtime config
      getLogString.ts      # builds the colorized log line
```

## License

MIT
