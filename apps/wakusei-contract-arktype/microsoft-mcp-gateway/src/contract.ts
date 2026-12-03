import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AdapterSchema,
  McpRequestSchema,
  ToolDataSchema,
  ToolDefinitionSchema,
  ToolResourceSchema,
} from './components'

export const contract = {
  getAdapters: oc
    .route({
      method: 'GET',
      path: '/adapters',
      summary: 'List all MCP servers the user can access',
      successDescription: 'List of adapters',
    })
    .output(type(AdapterSchema).array()),
  postAdapters: oc
    .route({
      method: 'POST',
      path: '/adapters',
      summary: 'Deploy and register a new MCP server',
      successDescription: 'Adapter created',
    })
    .input(
      type({
        name: 'string',
        imageName: 'string',
        imageVersion: 'string',
        'description?': 'string',
      }),
    )
    .output(AdapterSchema),
  getAdaptersName: oc
    .route({
      method: 'GET',
      path: '/adapters/{name}',
      summary: 'Retrieve metadata for a specific adapter',
      successDescription: 'Adapter metadata',
    })
    .input(type({ name: type('string') }))
    .output(AdapterSchema),
  putAdaptersName: oc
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
    .output(AdapterSchema),
  deleteAdaptersName: oc
    .route({
      method: 'DELETE',
      path: '/adapters/{name}',
      summary: 'Remove the server',
      successStatus: 204,
    })
    .input(type({ name: type('string') })),
  getAdaptersNameStatus: oc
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
    ),
  getAdaptersNameLogs: oc
    .route({
      method: 'GET',
      path: '/adapters/{name}/logs',
      summary: "Access the server's running logs",
      successDescription: 'Log output',
    })
    .input(type({ name: type('string') })),
  getTools: oc
    .route({
      method: 'GET',
      path: '/tools',
      summary: 'List all registered tools the user can access',
      successDescription: 'List of tools',
    })
    .output(type(ToolResourceSchema).array()),
  postTools: oc
    .route({
      method: 'POST',
      path: '/tools',
      summary: 'Register and deploy a new tool with MCP tool definition',
      description:
        'Creates a tool deployment that includes tool definition metadata for routing by the tool gateway router',
      successStatus: 201,
      successDescription: 'Tool created',
    })
    .input(ToolDataSchema)
    .output(ToolResourceSchema),
  getToolsName: oc
    .route({
      method: 'GET',
      path: '/tools/{name}',
      summary: 'Retrieve metadata for a specific tool',
      successDescription: 'Tool metadata',
    })
    .input(type({ name: type('string') }))
    .output(ToolResourceSchema),
  putToolsName: oc
    .route({
      method: 'PUT',
      path: '/tools/{name}',
      summary: 'Update a tool deployment',
      successDescription: 'Tool updated',
    })
    .input(
      type({
        name: type('string'),
        imageName: type('string').describe('Container image name for the tool server'),
        imageVersion: type('string').describe('Container image version/tag'),
        toolDefinition: ToolDefinitionSchema,
        'environmentVariables?': type({ '[string]': 'string' }).describe(
          'Environment variables for the tool server',
        ),
        'replicaCount?': type('number.integer').describe('Number of replicas for the tool server'),
        'description?': type('string').describe('Human-readable description of the tool'),
        'useWorkloadIdentity?': type('boolean').describe(
          'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
        ),
      }),
    )
    .output(ToolResourceSchema),
  deleteToolsName: oc
    .route({
      method: 'DELETE',
      path: '/tools/{name}',
      summary: 'Remove a registered tool',
      successStatus: 204,
      successDescription: 'Tool deleted',
    })
    .input(type({ name: type('string') })),
  getToolsNameStatus: oc
    .route({
      method: 'GET',
      path: '/tools/{name}/status',
      summary: 'Check the deployment status of a tool',
      successDescription: 'Tool deployment status',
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
    ),
  getToolsNameLogs: oc
    .route({
      method: 'GET',
      path: '/tools/{name}/logs',
      summary: "Access the tool server's running logs",
      successDescription: 'Log output',
    })
    .input(
      type({
        name: type('string'),
        'instance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postMcp: oc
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
    .output(type({})),
  postAdaptersNameMcp: oc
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
    .output(type({})),
}
