import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterSnapshotRouter = t.router({
  getActionCreateClusterSnapshot: t.procedure
    .input(
      v.object({
        SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ManualSnapshotRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClusterSnapshot: t.procedure
    .input(
      v.object({ Action: v.literal('CreateClusterSnapshot'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
