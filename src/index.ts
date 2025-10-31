import { McpAgent } from "agents/mcp";
import {
	McpServer,
	ResourceTemplate,
} from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import * as api from "./api";

// Define our MCP agent with tools
export class MyMCP extends McpAgent {
	server = new McpServer({
		name: "Authless Calculator",
		version: "1.0.0",
	});

	async init() {
		this.server.registerTool(
			"getWeather",
			{
				title: "Get Weather by City Code",
				inputSchema: { cityCode: z.string() },
			},
			async ({ cityCode }) => {
				const res = await api.getWeather(cityCode);
				return { content: [{ type: "text", text: res }] };
			},
		);

		this.server.registerResource(
			"city-codes",
			"city-codes://index",
			{ title: "City Codes" },
			async (uri) => {
				const res = await api.getCityCodes();
				return { contents: [{ uri: uri.href, text: res }] };
			},
		);
	}
}

export default {
	fetch(request: Request, env: Env, ctx: ExecutionContext) {
		const url = new URL(request.url);

		if (url.pathname === "/sse" || url.pathname === "/sse/message") {
			return MyMCP.serveSSE("/sse").fetch(request, env, ctx);
		}

		if (url.pathname === "/mcp") {
			return MyMCP.serve("/mcp").fetch(request, env, ctx);
		}

		return new Response("Not found", { status: 404 });
	},
};
