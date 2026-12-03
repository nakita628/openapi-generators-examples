import { os } from '@orpc/server'
import { type } from 'arktype'
import { ToolDataSchema, ToolDefinitionSchema, ToolResourceSchema } from '../components'

export const getTools = os
  .route({
    method: 'GET',
    path: '/tools',
    summary: 'List all registered tools the user can access',
    successDescription: 'List of tools',
  })
  .output(type(ToolResourceSchema).array())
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
  .input(type({ name: type('string') }))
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
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolsNameStatus = os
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
    type({
      name: type('string'),
      'instance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
