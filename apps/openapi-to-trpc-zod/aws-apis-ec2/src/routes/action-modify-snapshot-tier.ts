import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifySnapshotTierRouter = t.router({
  getActionModifySnapshotTier: t.procedure
    .input(
      z.object({
        SnapshotId: z.string(),
        StorageTier: z.literal('archive').exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifySnapshotTier'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotTier: t.procedure
    .input(z.object({ Action: z.literal('ModifySnapshotTier'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
