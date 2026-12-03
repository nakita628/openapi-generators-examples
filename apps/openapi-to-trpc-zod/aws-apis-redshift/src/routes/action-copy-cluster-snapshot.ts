import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCopyClusterSnapshotRouter = t.router({
  getActionCopyClusterSnapshot: t.procedure
    .input(
      z.object({
        SourceSnapshotIdentifier: z.string().max(2147483647),
        SourceSnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        TargetSnapshotIdentifier: z.string().max(2147483647),
        ManualSnapshotRetentionPeriod: z.int().exactOptional(),
        Action: z.literal('CopyClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyClusterSnapshot: t.procedure
    .input(z.object({ Action: z.literal('CopyClusterSnapshot'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
