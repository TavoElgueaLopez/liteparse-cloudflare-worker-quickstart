import { createExecutionContext, env } from 'cloudflare:test';
import { describe, it, expect } from 'vitest';
import worker from '../src/index';
import { readFileSync } from 'fs';
import { resolve } from 'path';

describe('LiteParse worker', () => {
	it('it parses the PDF into text', async () => {
		const ctx = createExecutionContext();
		// Minimal valid single-page PDF with the text "Hello World"
		const pdf = new TextEncoder().encode(
			`%PDF-1.4
1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj
2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj
3 0 obj<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj
4 0 obj<</Length 44>>
stream
BT /F1 12 Tf 100 700 Td (Hello World) Tj ET
endstream
endobj
5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj
xref
0 6
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000274 00000 n
0000000368 00000 n
trailer<</Size 6/Root 1 0 R>>
startxref
441
%%EOF`,
		);

		const request = new Request('http://localhost', {
			method: 'POST',
			headers: { 'Content-Type': 'application/pdf' },
			body: pdf,
		});
		// @ts-expect-error wrong arguments number
		const response = await worker.fetch(request, env, ctx);
		const data: { text: string; pages: number } = await response.json();
		expect(data.text).toContain('Hello World');
		expect(data.pages).toBe(1);
	});
});
