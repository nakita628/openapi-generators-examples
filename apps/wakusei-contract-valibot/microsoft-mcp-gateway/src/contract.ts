import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.array(AdapterSchema)),
  postAdapters: oc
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
    .output(AdapterSchema),
  getAdaptersName: oc
    .route({
      method: 'GET',
      path: '/adapters/{name}',
      summary: 'Retrieve metadata for a specific adapter',
      successDescription: 'Adapter metadata',
    })
    .input(v.object({ name: v.string() }))
    .output(AdapterSchema),
  putAdaptersName: oc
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
    .output(AdapterSchema),
  deleteAdaptersName: oc
    .route({
      method: 'DELETE',
      path: '/adapters/{name}',
      summary: 'Remove the server',
      successStatus: 204,
    })
    .input(v.object({ name: v.string() })),
  getAdaptersNameStatus: oc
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
    ),
  getAdaptersNameLogs: oc
    .route({
      method: 'GET',
      path: '/adapters/{name}/logs',
      summary: "Access the server's running logs",
      successDescription: 'Log output',
    })
    .input(v.object({ name: v.string() })),
  getTools: oc
    .route({
      method: 'GET',
      path: '/tools',
      summary: 'List all registered tools the user can access',
      successDescription: 'List of tools',
    })
    .output(v.array(ToolResourceSchema)),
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
    .input(v.object({ name: v.string() }))
    .output(ToolResourceSchema),
  putToolsName: oc
    .route({
      method: 'PUT',
      path: '/tools/{name}',
      summary: 'Update a tool deployment',
      successDescription: 'Tool updated',
    })
    .input(
      v.object({
        name: v.string(),
        imageName: v.pipe(v.string(), v.description('Container image name for the tool server')),
        imageVersion: v.pipe(v.string(), v.description('Container image version/tag')),
        toolDefinition: ToolDefinitionSchema,
        environmentVariables: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Environment variables for the tool server'),
          ),
        ),
        replicaCount: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description('Number of replicas for the tool server'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Human-readable description of the tool')),
        ),
        useWorkloadIdentity: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
            ),
          ),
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
    .input(v.object({ name: v.string() })),
  getToolsNameStatus: oc
    .route({
      method: 'GET',
      path: '/tools/{name}/status',
      summary: 'Check the deployment status of a tool',
      successDescription: 'Tool deployment status',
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
    ),
  getToolsNameLogs: oc
    .route({
      method: 'GET',
      path: '/tools/{name}/logs',
      summary: "Access the tool server's running logs",
      successDescription: 'Log output',
    })
    .input(
      v.object({
        name: v.string(),
        instance: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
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
    .output(v.object({})),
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
    .output(v.object({})),
}
