import { os } from '@orpc/server'
import * as z from 'zod'
import { ToolDataSchema, ToolDefinitionSchema, ToolResourceSchema } from '../components'

export const getTools = os
  .route({
    method: 'GET',
    path: '/tools',
    summary: 'List all registered tools the user can access',
    successDescription: 'List of tools',
  })
  .output(z.array(ToolResourceSchema))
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      name: z.string(),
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
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsNameStatus = os
  .route({
    method: 'GET',
    path: '/tools/{name}/status',
    summary: 'Check the deployment status of a tool',
    successDescription: 'Tool deployment status',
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

export const getToolsNameLogs = os
  .route({
    method: 'GET',
    path: '/tools/{name}/logs',
    summary: "Access the tool server's running logs",
    successDescription: 'Log output',
  })
  .input(
    z.object({
      name: z.string(),
      instance: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
