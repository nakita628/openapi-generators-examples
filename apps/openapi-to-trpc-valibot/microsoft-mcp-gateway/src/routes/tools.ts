import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ToolDataSchema, ToolDefinitionSchema, ToolResourceSchema } from '../components'

const t = initTRPC.create()

export const toolsRouter = t.router({
  getTools: t.procedure.output(v.array(ToolResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTools: t.procedure
    .input(ToolDataSchema)
    .output(ToolResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ToolResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putToolsName: t.procedure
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
        replicaCount: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('Number of replicas for the tool server'),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Human-readable description of the tool')),
        ),
        useWorkloadIdentity: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
          ),
        ),
      }),
    )
    .output(ToolResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolsName: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsNameStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsNameLogs: t.procedure
    .input(v.object({ name: v.string(), instance: v.optional(v.pipe(v.number(), v.integer()), 0) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
