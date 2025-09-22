import axios from 'axios';
import { config } from '../config.js';

type ToolCall = {
  tool: string; // e.g., 'browser.navigate'
  args: Record<string, unknown>;
};

export async function callMcpTools(calls: ToolCall[]): Promise<any[]> {
  if (!config.mcp.url) throw new Error('MCP url not configured');
  const headers: Record<string,string> = { 'Content-Type': 'application/json' };
  if (config.mcp.token) headers['Authorization'] = `Bearer ${config.mcp.token}`;

  // This shape depends on your MCP bridge. Adjust as needed.
  const res = await axios.post(config.mcp.url, { calls }, { headers });
  return res.data?.results ?? [];
}
