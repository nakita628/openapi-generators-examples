import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifySnapshotCopyRetentionPeriodRouter = t.router({
  getActionModifySnapshotCopyRetentionPeriod: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        RetentionPeriod: v.pipe(v.number(), v.integer()),
        Manual: v.optional(v.boolean()),
        Action: v.literal('ModifySnapshotCopyRetentionPeriod'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotCopyRetentionPeriod: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifySnapshotCopyRetentionPeriod'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
