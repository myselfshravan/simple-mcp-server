#!/usr/bin/env node

// stdio MCP server: the same tool registry the Vercel HTTP API serves,
// so Claude Desktop / Claude Code / any MCP client gets every tool.

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  McpError,
  ErrorCode,
} from '@modelcontextprotocol/sdk/types.js';
import { tools, callTool } from './handlers.js';

const server = new Server(
  { name: 'simple-mcp-server', version: '1.0.0' },
  { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args = {} } = request.params;
  if (!tools.some((tool) => tool.name === name)) {
    throw new McpError(ErrorCode.MethodNotFound, `Unknown tool: ${name}`);
  }
  return callTool(name, args);
});

server.onerror = (error) => {
  console.error('[MCP Error]', error);
};

process.on('SIGINT', async () => {
  await server.close();
  process.exit(0);
});

try {
  await server.connect(new StdioServerTransport());
  console.error('simple-mcp-server running on stdio');
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1);
}
