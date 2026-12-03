import { os } from '@orpc/server'
import * as v from 'valibot'
import { ToolDataSchema, ToolDefinitionSchema, ToolResourceSchema } from '../components'

export const getTools = os
  .route({
    method: 'GET',
    path: '/tools',
    summary: 'List all registered tools the user can access',
    successDescription: 'List of tools',
  })
  .output(v.array(ToolResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTools = os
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
  .output(ToolResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsName = os
  .route({
    method: 'GET',
    path: '/tools/{name}',
    summary: 'Retrieve metadata for a specific tool',
    successDescription: 'Tool metadata',
  })
  .input(v.object({ name: v.string() }))
  .output(ToolResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putToolsName = os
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
  .output(ToolResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteToolsName = os
  .route({
    method: 'DELETE',
    path: '/tools/{name}',
    summary: 'Remove a registered tool',
    successStatus: 204,
    successDescription: 'Tool deleted',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsNameStatus = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsNameLogs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
