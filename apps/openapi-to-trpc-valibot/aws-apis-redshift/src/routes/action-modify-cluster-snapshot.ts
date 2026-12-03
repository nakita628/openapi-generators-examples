import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyClusterSnapshotRouter = t.router({
  getActionModifyClusterSnapshot: t.procedure
    .input(
      v.object({
        SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ManualSnapshotRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        Force: v.optional(v.boolean()),
        Action: v.literal('ModifyClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterSnapshot: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyClusterSnapshot'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
