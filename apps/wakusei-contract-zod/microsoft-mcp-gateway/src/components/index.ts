import * as z from 'zod'

export const McpRequestSchema = z.object({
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
})

export type McpRequestSchema = z.infer<typeof McpRequestSchema>

export const AdapterSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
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
})

export type AdapterSchema = z.infer<typeof AdapterSchema>

export const McpToolSchema = z.object({
  name: z.string().meta({ description: 'The unique name of the MCP tool' }),
  title: z.string().meta({ description: 'Human-readable title of the tool' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'Human-readable description of what the tool does' })
    .exactOptional(),
  type: z
    .enum(['http', 'function'])
    .default('http')
    .meta({ description: 'The type of tool execution' })
    .exactOptional(),
  properties: z
    .object({
      method: z
        .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
        .meta({ description: 'HTTP method for the tool execution' })
        .exactOptional(),
      path: z
        .string()
        .meta({ description: 'Path for the tool execution endpoint' })
        .exactOptional(),
    })
    .meta({ description: 'Tool-specific properties like HTTP method and path' })
    .exactOptional(),
  inputSchema: z
    .object({
      type: z.literal('object').exactOptional(),
      properties: z.any().exactOptional(),
      required: z.array(z.string()).exactOptional(),
    })
    .meta({ description: "JSON Schema defining the tool's input parameters" }),
  annotations: z
    .looseObject({
      readOnly: z
        .boolean()
        .meta({ description: 'Indicates if the tool is read-only' })
        .exactOptional(),
    })
    .meta({ description: 'Additional metadata annotations for the tool' })
    .exactOptional(),
})

export type McpToolSchema = z.infer<typeof McpToolSchema>

export const ToolDefinitionSchema = z.object({
  tool: McpToolSchema,
  port: z
    .int()
    .default(8000)
    .meta({ description: 'Port for the tool server endpoint' })
    .exactOptional(),
})

export type ToolDefinitionSchema = z.infer<typeof ToolDefinitionSchema>

export const ToolDataSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Unique name of the tool, must match the tool name in toolDefinition' }),
  imageName: z.string().meta({ description: 'Container image name for the tool server' }),
  imageVersion: z.string().meta({ description: 'Container image version/tag' }),
  toolDefinition: ToolDefinitionSchema,
  environmentVariables: z
    .record(z.string(), z.string())
    .meta({ description: 'Environment variables for the tool server' })
    .exactOptional(),
  replicaCount: z
    .int()
    .default(1)
    .meta({ description: 'Number of replicas for the tool server' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Human-readable description of the tool' })
    .exactOptional(),
  useWorkloadIdentity: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
    })
    .exactOptional(),
})

export type ToolDataSchema = z.infer<typeof ToolDataSchema>

export const ToolResourceSchema = z.intersection(
  ToolDataSchema,
  z.object({
    id: z.string().meta({ description: 'Unique identifier for the tool resource' }).exactOptional(),
    createdBy: z.string().meta({ description: 'User who created the tool' }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the tool was created' })
      .exactOptional(),
    lastUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the tool was last updated' })
      .exactOptional(),
  }),
)

export type ToolResourceSchema = z.infer<typeof ToolResourceSchema>
