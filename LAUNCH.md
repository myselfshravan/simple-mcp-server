# Launch post drafts

## X / Twitter

I turned my portfolio into an MCP server.

Now any LLM can search, rank and explain everything I've built and written: 11 tools, live on Vercel, and a one-line plug-in for Claude Desktop.

Ask your AI "what has Shravan shipped with Next.js?" and it answers from the source.

Fork it, drop in your JSON, and your portfolio is AI-native in 5 minutes.

github.com/myselfshravan/simple-mcp-server

## LinkedIn

**Your résumé is a PDF. Mine is an API that AI agents can query.**

I built simple-mcp-server, a Model Context Protocol server that makes my whole body of work machine-queryable: projects, blog posts, tech stacks and impact.

- 11 MCP tools: relevance-ranked project search, blog search, unified search across both, portfolio analytics
- Two transports, one registry: a live HTTP API on Vercel, plus stdio for Claude Desktop, Claude Code and Cursor
- Zero database: two JSON files are the backend, so editing my portfolio is just a git push
- Tested end to end, including a real MCP client-to-server round-trip in CI

Recruiters, collaborators and their AI assistants can now ask "show me Shravan's high-impact production work" and get a ranked, linked answer.

It's MIT-licensed. Fork it, swap in your own data, and ship your AI-native portfolio today.

github.com/myselfshravan/simple-mcp-server

#MCP #AI #LLM #Claude #OpenSource #Vercel
