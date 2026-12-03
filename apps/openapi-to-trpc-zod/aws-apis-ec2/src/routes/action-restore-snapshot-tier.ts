import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRestoreSnapshotTierRouter = t.router({
  getActionRestoreSnapshotTier: t.procedure
    .input(
      z.object({
        SnapshotId: z.string(),
        TemporaryRestoreDays: z.int().exactOptional(),
        PermanentRestore: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('RestoreSnapshotTier'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreSnapshotTier: t.procedure
    .input(z.object({ Action: z.literal('RestoreSnapshotTier'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
