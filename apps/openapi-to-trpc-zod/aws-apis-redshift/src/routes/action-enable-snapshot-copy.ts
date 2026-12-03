import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableSnapshotCopyRouter = t.router({
  getActionEnableSnapshotCopy: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        DestinationRegion: z.string().max(2147483647),
        RetentionPeriod: z.int().exactOptional(),
        SnapshotCopyGrantName: z.string().max(2147483647).exactOptional(),
        ManualSnapshotRetentionPeriod: z.int().exactOptional(),
        Action: z.literal('EnableSnapshotCopy'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableSnapshotCopy: t.procedure
    .input(z.object({ Action: z.literal('EnableSnapshotCopy'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
