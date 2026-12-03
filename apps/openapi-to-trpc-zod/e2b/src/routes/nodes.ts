import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NodeDetailSchema, NodeSandboxesSchema, NodeSchema, NodeStatusSchema } from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure
    .input(z.object({ clusterID: z.uuid().exactOptional() }))
    .output(z.array(NodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeID: t.procedure
    .input(z.object({ nodeID: z.string(), clusterID: z.uuid().exactOptional() }))
    .output(NodeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeID: t.procedure
    .input(
      z.object({
        nodeID: z.string(),
        clusterID: z.uuid().meta({ description: 'Identifier of the cluster' }).exactOptional(),
        status: NodeStatusSchema,
        owner: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
          .min(1)
          .max(63)
          .meta({
            description:
              'Owner of a standby override; required to release a standby that carries one',
          })
          .exactOptional(),
        force: z
          .boolean()
          .meta({ description: 'Apply the status and owner regardless of the recorded owner' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIDSandboxes: t.procedure
    .input(z.object({ nodeID: z.string(), clusterID: z.uuid().exactOptional() }))
    .output(NodeSandboxesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
