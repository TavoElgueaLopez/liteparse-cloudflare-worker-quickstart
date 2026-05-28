import { initSync, LiteParse } from '@llamaindex/liteparse-wasm';
import wasmModule from '../liteparse_wasm_bg.wasm';

let initialized = false;

export default {
	async fetch(request: Request): Promise<Response> {
		if (!initialized) {
			initSync({ module: wasmModule });
			initialized = true;
		}

		const buf = await request.arrayBuffer();
		const bytes = new Uint8Array(buf);

		const parser = new LiteParse({
			ocrEnabled: false,
			outputFormat: 'text',
		});
		const result = await parser.parse(bytes);

		return Response.json({ text: result.text, pages: result.pages.length });
	},
} satisfies ExportedHandler<Env>;
