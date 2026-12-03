import { os } from '@orpc/server'
import * as z from 'zod'
import { AdapterSchema } from '../components'

export const getAdapters = os
  .route({
    method: 'GET',
    path: '/adapters',
    summary: 'List all MCP servers the user can access',
    successDescription: 'List of adapters',
  })
  .output(z.array(AdapterSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdapters = os
  .route({
    method: 'POST',
    path: '/adapters',
    summary: 'Deploy and register a new MCP server',
    successDescription: 'Adapter created',
  })
  .input(
    z.object({
      name: z.string(),
      imageName: z.string(),
      imageVersion: z.string(),
      description: z.string().exactOptional(),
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      name: z.string(),
      id: z.string().exactOptional(),
      imageName: z.string().exactOptional(),
      imageVersion: z.string().exactOptional(),
      environmentVariables: z.object({}).exactOptional(),
      replicaCount: z.int().exactOptional(),
      protocol: z.string().exactOptional(),
      connectionType: z.string().exactOptional(),
      description: z.string().exactOptional(),
      createdBy: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      lastUpdatedAt: z.iso.datetime({ offset: true }).exactOptional(),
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
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdaptersNameStatus = os
  .route({
    method: 'GET',
    path: '/adapters/{name}/status',
    summary: 'Check the deployment status',
    successDescription: 'Adapter status',
  })
  .input(z.object({ name: z.string() }))
  .output(
    z.object({
      readyReplicas: z.int().exactOptional(),
      updatedReplicas: z.int().exactOptional(),
      availableReplicas: z.int().exactOptional(),
      image: z.string().exactOptional(),
      replicaStatus: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdaptersNameLogs = os
  .route({
    method: 'GET',
    path: '/adapters/{name}/logs',
    summary: "Access the server's running logs",
    successDescription: 'Log output',
  })
  .input(z.object({ name: z.string() }))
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
    z.object({
      name: z.string(),
      jsonrpc: z.literal('2.0'),
      id: z.xor([z.int(), z.string()]),
      method: z.string().meta({ examples: ['server/discover'] }),
      params: z.looseObject({
        _meta: z.object({
          'io.modelcontextprotocol/protocolVersion': z.literal('2026-07-28'),
          'io.modelcontextprotocol/clientCapabilities': z.object({}),
          'io.modelcontextprotocol/clientInfo': z
            .object({})
            .meta({
              description:
                'Optional self-reported implementation metadata, not authenticated identity.',
            })
            .exactOptional(),
        }),
      }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
