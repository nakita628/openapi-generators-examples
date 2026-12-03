import { os } from '@orpc/server'
import * as v from 'valibot'
import { McpRequestSchema } from '../components'

export const postMcp = os
  .route({
    method: 'POST',
    path: '/mcp',
    summary: 'Send a stateless MCP request to the tool gateway',
    description:
      'Requires MCP 2026-07-28. Every request is independently authorized; no initialize handshake or transport session is supported. Caller-filtered tool catalogs are private. Annotated tool parameters require matching Mcp-Param-* headers. GET and DELETE are not supported.',
    successDescription:
      'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  })
  .input(McpRequestSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
