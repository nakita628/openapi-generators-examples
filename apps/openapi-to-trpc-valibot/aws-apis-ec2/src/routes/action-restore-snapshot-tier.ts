import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRestoreSnapshotTierRouter = t.router({
  getActionRestoreSnapshotTier: t.procedure
    .input(
      v.object({
        SnapshotId: v.string(),
        TemporaryRestoreDays: v.optional(v.pipe(v.number(), v.integer())),
        PermanentRestore: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('RestoreSnapshotTier'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreSnapshotTier: t.procedure
    .input(v.object({ Action: v.literal('RestoreSnapshotTier'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
