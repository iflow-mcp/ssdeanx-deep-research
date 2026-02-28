#!/usr/bin/env node
import { server } from './src/mastra/mcp/server.ts';
// 如果server有start方法，调用它
if (server && typeof server.start === 'function') {
  server.start();
}
