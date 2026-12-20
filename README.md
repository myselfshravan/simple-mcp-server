# simple-mcp-server

**Your portfolio, as an MCP server. Any LLM can now search, rank and explain everything you've built and written, live over HTTP or plugged straight into Claude.**

[![CI](https://github.com/myselfshravan/simple-mcp-server/actions/workflows/ci.yml/badge.svg)](https://github.com/myselfshravan/simple-mcp-server/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Node](https://img.shields.io/badge/node-%E2%89%A518-339933)
![MCP](https://img.shields.io/badge/Model%20Context%20Protocol-server-black)

A recruiter asks their AI assistant *"What has Shravan shipped with Next.js?"* and gets a sourced, ranked answer, pulled from the real project and blog catalogue. No scraping, no stale PDF résumé. That's this repo.

It's a Model Context Protocol server with **11 tools** across projects, blogs and unified search. One tool registry powers two transports:

- **HTTP on Vercel**: `GET /api/tools`, `POST /api/call`. It's live now at `https://simple-mcp-server-theta.vercel.app`.
- **stdio**: drop it into Claude Desktop, Claude Code, Cursor or any MCP client.

## Why it's cool

- **Your career as a tool call.** LLMs stop guessing about your work. They query it.
- **Relevance-ranked search.** Name, description, tech stack, tags and category are weighted and scored. High-impact work gets a boost.
- **Unified search.** `search_all` blends projects and blog posts into one ranked list, so an answer can cite the build *and* the write-up.
- **Zero database.** Two JSON files are the whole backend. Edit, push, done.
- **Serverless and stateless.** Cold starts in milliseconds on Vercel's free tier.

## How it works

```mermaid
flowchart LR
    subgraph Clients
        A[Claude Desktop / Claude Code<br/>Cursor / any MCP client]
        B[LLM agents, scripts,<br/>curl, web apps]
    end
    A -- stdio --> S[src/index.js<br/>MCP stdio server]
    B -- HTTPS --> V[api/tools.js<br/>api/call.js<br/>Vercel functions]
    S --> H[src/handlers.js<br/>11-tool registry]
    V --> H
    H --> Q[src/queryEngine.js<br/>scoring, filters, stats]
    Q --> D[(data/projects.json<br/>data/blogs.json)]
```

Both transports import the same `tools` + `callTool` from `src/handlers.js`, so a tool added once shows up everywhere.

## Quickstart

```bash
git clone https://github.com/myselfshravan/simple-mcp-server.git
cd simple-mcp-server
npm install
npm test          # 7 tests, including a real stdio MCP round-trip
```

### Plug it into Claude Desktop / Claude Code

Add this to `claude_desktop_config.json` (or `.mcp.json` for Claude Code):

```json
{
  "mcpServers": {
    "portfolio": {
      "command": "node",
      "args": ["/absolute/path/to/simple-mcp-server/src/index.js"]
    }
  }
}
```

Then ask: *"Use the portfolio tools to list Shravan's high-impact projects."*

Or run it in Docker:

```bash
docker build -t simple-mcp-server .
docker run -i --rm simple-mcp-server   # MCP over stdio
```

### Hit the live HTTP API

```bash
curl https://simple-mcp-server-theta.vercel.app/api/tools

curl -X POST https://simple-mcp-server-theta.vercel.app/api/call \
  -H "Content-Type: application/json" \
  -d '{"name": "search_all", "arguments": {"query": "React", "limit": 5}}'
```

Run the HTTP API locally with `npm run dev:vercel`. Deploy your own copy with `npm run deploy`.

## Tools

| Tool | What it does | Key arguments |
| --- | --- | --- |
| `query_projects` | Relevance-ranked project search | `query`*, `category`, `status`, `impact`, `technology`, `limit` |
| `get_project` | Full details for one project | `id`* |
| `list_projects` | Every project, sorted | `sortBy` (`created`, `name`, `impact`, `status`), `order` |
| `get_project_stats` | Tech, category and impact distribution, plus most recent projects | none |
| `query_blogs` | Relevance-ranked blog search | `query`*, `limit` |
| `get_blog` | One post by title (partial match) or URL | `title` or `url` |
| `list_blogs` | Every post, sorted | `sortBy` (`title`, `url`), `order` |
| `get_blog_stats` | Topic distribution and recent posts | none |
| `search_all` | Projects + blogs, merged and ranked | `query`*, `limit` |
| `echo`, `add` | Connectivity checks | `message` / `a`, `b` |

`*` = required. Filters: category is `api`, `web-app`, `mobile-app`, `ml` or `utility`. Status is `production`, `development`, `prototype` or `archived`. Impact is `high`, `medium` or `low`.

### HTTP endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/tools` | Tool list and JSON schemas |
| `POST` | `/api/call` | `{"name": "<tool>", "arguments": {...}}` |
| `GET` | `/api/health` | Liveness check |

## Make it yours

Fork it, swap in your own data, deploy. Your AI-queryable portfolio is live in five minutes.

- **Projects** go in `data/projects.json`. Required fields: `id`, `name`, `description`, `technologies`, `impact`, `status`, `category`, `created`. Optional: `tags`, `links`, `highlights`.
- **Blogs** go in `data/blogs.json`. Each post needs `title`, `url` and `description`.

## Project structure

```
api/            Vercel serverless functions (tools, call, health)
src/index.js    stdio MCP server
src/handlers.js tool registry + dispatch (shared by both transports)
src/queryEngine.js  scoring, filtering, sorting, stats
data/           projects.json, blogs.json
public/         landing page served by Vercel
test/           node:test suite (query engine + stdio MCP smoke test)
```

## Tech stack

Node.js 18+ (ESM) · `@modelcontextprotocol/sdk` · Vercel Serverless Functions · `node:test` · GitHub Actions · Docker

## License

[MIT](LICENSE) © Shravan Revanna
