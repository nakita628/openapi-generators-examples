import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ToolDataSchema, ToolDefinitionSchema, ToolResourceSchema } from '../components'

const t = initTRPC.create()

export const toolsRouter = t.router({
  getTools: t.procedure.output(z.array(ToolResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTools: t.procedure
    .input(ToolDataSchema)
    .output(ToolResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ToolResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putToolsName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolsName: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsNameStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsNameLogs: t.procedure
    .input(z.object({ name: z.string(), instance: z.int().default(0).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
