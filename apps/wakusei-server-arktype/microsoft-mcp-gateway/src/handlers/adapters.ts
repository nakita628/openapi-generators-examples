import { os } from '@orpc/server'
import { type } from 'arktype'
import { AdapterSchema } from '../components'

export const getAdapters = os
  .route({
    method: 'GET',
    path: '/adapters',
    summary: 'List all MCP servers the user can access',
    successDescription: 'List of adapters',
  })
  .output(type(AdapterSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdapters = os
  .route({
    method: 'POST',
    path: '/adapters',
    summary: 'Deploy and register a new MCP server',
    successDescription: 'Adapter created',
  })
  .input(
    type({ name: 'string', imageName: 'string', imageVersion: 'string', 'description?': 'string' }),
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
  .input(type({ name: type('string') }))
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
    type({
      name: type('string'),
      'id?': type('string'),
      'imageName?': type('string'),
      'imageVersion?': type('string'),
      'environmentVariables?': type({}),
      'replicaCount?': type('number.integer'),
      'protocol?': type('string'),
      'connectionType?': type('string'),
      'description?': type('string'),
      'createdBy?': type('string'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdaptersNameStatus = os
  .route({
    method: 'GET',
    path: '/adapters/{name}/status',
    summary: 'Check the deployment status',
    successDescription: 'Adapter status',
  })
  .input(type({ name: type('string') }))
  .output(
    type({
      'readyReplicas?': 'number.integer',
      'updatedReplicas?': 'number.integer',
      'availableReplicas?': 'number.integer',
      'image?': 'string',
      'replicaStatus?': 'string',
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
  .input(type({ name: type('string') }))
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
    type({
      name: type('string'),
      jsonrpc: type("'2.0'"),
      id: type('number.integer | string'),
      method: type('string'),
      params: type({
        _meta: type({
          'io.modelcontextprotocol/protocolVersion': "'2026-07-28'",
          'io.modelcontextprotocol/clientCapabilities': type({}),
          'io.modelcontextprotocol/clientInfo?': type({}).describe(
            'Optional self-reported implementation metadata, not authenticated identity.',
          ),
        }),
        '+': 'delete',
      }),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
