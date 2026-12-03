import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCopyClusterSnapshotRouter = t.router({
  getActionCopyClusterSnapshot: t.procedure
    .input(
      v.object({
        SourceSnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SourceSnapshotClusterIdentifier: v.optional(
          v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ),
        TargetSnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ManualSnapshotRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('CopyClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyClusterSnapshot: t.procedure
    .input(v.object({ Action: v.literal('CopyClusterSnapshot'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
