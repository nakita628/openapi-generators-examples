import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionResizeClusterRouter = t.router({
  getActionResizeCluster: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ClusterType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NodeType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NumberOfNodes: v.optional(v.pipe(v.number(), v.integer())),
        Classic: v.optional(v.boolean()),
        ReservedNodeId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        TargetReservedNodeOfferingId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('ResizeCluster'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResizeCluster: t.procedure
    .input(v.object({ Action: v.literal('ResizeCluster'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
