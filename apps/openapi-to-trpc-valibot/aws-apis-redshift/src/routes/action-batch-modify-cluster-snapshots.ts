import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchModifyClusterSnapshotsRouter = t.router({
  getActionBatchModifyClusterSnapshots: t.procedure
    .input(
      v.object({
        SnapshotIdentifierList: v.array(v.intersect([StringSchema, v.any()])),
        ManualSnapshotRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        Force: v.optional(v.boolean()),
        Action: v.literal('BatchModifyClusterSnapshots'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchModifyClusterSnapshots: t.procedure
    .input(
      v.object({
        Action: v.literal('BatchModifyClusterSnapshots'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
