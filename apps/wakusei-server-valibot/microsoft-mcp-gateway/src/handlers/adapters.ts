import { os } from '@orpc/server'
import * as v from 'valibot'
import { AdapterSchema } from '../components'

export const getAdapters = os
  .route({
    method: 'GET',
    path: '/adapters',
    summary: 'List all MCP servers the user can access',
    successDescription: 'List of adapters',
  })
  .output(v.array(AdapterSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdapters = os
  .route({
    method: 'POST',
    path: '/adapters',
    summary: 'Deploy and register a new MCP server',
    successDescription: 'Adapter created',
  })
  .input(
    v.object({
      name: v.string(),
      imageName: v.string(),
      imageVersion: v.string(),
      description: v.optional(v.string()),
    }),
  )
  .output(AdapterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdaptersName = os
  .route({
    method: 'GET',
    path: '/adapters/{name}',
    summary: 'Retrieve metadata for a specific adapter',
    successDescription: 'Adapter metadata',
  })
  .input(v.object({ name: v.string() }))
  .output(AdapterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdaptersName = os
  .route({
    method: 'PUT',
    path: '/adapters/{name}',
    summary: 'Update the deployment',
    successDescription: 'Adapter updated',
  })
  .input(
    v.object({
      name: v.string(),
      id: v.optional(v.string()),
      imageName: v.optional(v.string()),
      imageVersion: v.optional(v.string()),
      environmentVariables: v.optional(v.object({})),
      replicaCount: v.optional(v.pipe(v.number(), v.integer())),
      protocol: v.optional(v.string()),
      connectionType: v.optional(v.string()),
      description: v.optional(v.string()),
      createdBy: v.optional(v.string()),
      createdAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lastUpdatedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(AdapterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdaptersName = os
  .route({
    method: 'DELETE',
    path: '/adapters/{name}',
    summary: 'Remove the server',
    successStatus: 204,
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdaptersNameStatus = os
  .route({
    method: 'GET',
    path: '/adapters/{name}/status',
    summary: 'Check the deployment status',
    successDescription: 'Adapter status',
  })
  .input(v.object({ name: v.string() }))
  .output(
    v.partial(
      v.object({
        readyReplicas: v.pipe(v.number(), v.integer()),
        updatedReplicas: v.pipe(v.number(), v.integer()),
        availableReplicas: v.pipe(v.number(), v.integer()),
        image: v.string(),
        replicaStatus: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdaptersNameLogs = os
  .route({
    method: 'GET',
    path: '/adapters/{name}/logs',
    summary: "Access the server's running logs",
    successDescription: 'Log output',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdaptersNameMcp = os
  .route({
    method: 'POST',
    path: '/adapters/{name}/mcp',
    summary: 'Send a stateless MCP request to an adapter',
    description:
      'Requires a MCP 2026-07-28 adapter and client. Independently selects a ready adapter pod after authorizing access. Legacy session headers and session_id query values do not affect routing. Backend errors and request-scoped SSE are preserved; subscriptions/listen is forwarded when implemented by the adapter. GET and DELETE are not supported.',
    successDescription:
      'JSON-RPC response or an incremental SSE response scoped to this request. Modern results include resultType; complete discovery/list/read results carry ttlMs and cacheScope. A subscription stream stays open until cancelled or completed. No transport session ID is returned.',
  })
  .input(
    v.object({
      name: v.string(),
      jsonrpc: v.literal('2.0'),
      id: v.union([v.pipe(v.number(), v.integer()), v.string()]),
      method: v.pipe(v.string(), v.metadata({ examples: ['server/discover'] })),
      params: v.looseObject({
        _meta: v.object({
          'io.modelcontextprotocol/protocolVersion': v.literal('2026-07-28'),
          'io.modelcontextprotocol/clientCapabilities': v.object({}),
          'io.modelcontextprotocol/clientInfo': v.optional(
            v.pipe(
              v.object({}),
              v.description(
                'Optional self-reported implementation metadata, not authenticated identity.',
              ),
            ),
          ),
        }),
      }),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
