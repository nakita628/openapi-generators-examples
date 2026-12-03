import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifySnapshotTierRouter = t.router({
  getActionModifySnapshotTier: t.procedure
    .input(
      v.object({
        SnapshotId: v.string(),
        StorageTier: v.optional(v.literal('archive')),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifySnapshotTier'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotTier: t.procedure
    .input(v.object({ Action: v.literal('ModifySnapshotTier'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
