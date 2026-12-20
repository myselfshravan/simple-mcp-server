#!/bin/bash

set -e

echo "Building MCP server image..."
docker build -t simple-mcp-server .

echo "Built simple-mcp-server."
echo "It speaks MCP over stdio. Point your MCP client at:"
echo "  docker run -i --rm simple-mcp-server"
