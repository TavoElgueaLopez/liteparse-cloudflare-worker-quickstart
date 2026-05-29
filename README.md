# LiteParse Cloudflare Worker

A starter template for deploying [LiteParse](https://github.com/run-llama/liteparse) on Cloudflare Workers to parse PDFs at the edge using WebAssembly.

## Overview

This Worker runs LiteParse's Rust/WASM parser directly on Cloudflare's edge runtime, letting you extract text from PDFs without managing servers or containers.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) logged in (`npx wrangler login`)

## Getting Started

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev
```

## Usage

Send a PDF as the request body:

```bash
curl -X POST --data-binary @document.pdf http://localhost:8787
```

Response:

```json
{
	"text": "Extracted text content...",
	"pages": 12
}
```

## Deploy

```bash
npm run deploy
```

## Project Structure

| File                     | Description                                                           |
| ------------------------ | --------------------------------------------------------------------- |
| `src/index.ts`           | Worker entrypoint — accepts PDF bytes, runs WASM parser, returns JSON |
| `liteparse_wasm_bg.wasm` | Compiled LiteParse WebAssembly module                                 |
| `wrangler.jsonc`         | Cloudflare Workers configuration with `CompiledWasm` rule             |

## How It Works

1. The `.wasm` file is bundled via Wrangler's `CompiledWasm` rule.
2. `initSync()` initializes the WASM module on the first request.
3. `LiteParse` parses the PDF bytes and returns structured text.

## License

MIT
