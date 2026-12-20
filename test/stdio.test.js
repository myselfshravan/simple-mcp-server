import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { tools } from '../src/handlers.js';

const serverPath = fileURLToPath(new URL('../src/index.js', import.meta.url));

test('stdio server exposes the full tool registry and answers calls', async () => {
  const client = new Client({ name: 'smoke-test', version: '1.0.0' });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [serverPath] }));
  try {
    const listed = await client.listTools();
    assert.deepEqual(
      listed.tools.map((t) => t.name).sort(),
      tools.map((t) => t.name).sort(),
    );

    const res = await client.callTool({ name: 'query_projects', arguments: { query: 'mcp' } });
    const payload = JSON.parse(res.content[0].text);
    assert.equal(payload.query, 'mcp');
    assert.ok(payload.found >= 1);

    await assert.rejects(client.callTool({ name: 'nope', arguments: {} }));
  } finally {
    await client.close();
  }
});
