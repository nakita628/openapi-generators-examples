import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionResizeClusterRouter = t.router({
  getActionResizeCluster: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        ClusterType: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647).exactOptional(),
        NumberOfNodes: z.int().exactOptional(),
        Classic: z.boolean().exactOptional(),
        ReservedNodeId: z.string().max(2147483647).exactOptional(),
        TargetReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
        Action: z.literal('ResizeCluster'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResizeCluster: t.procedure
    .input(z.object({ Action: z.literal('ResizeCluster'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
