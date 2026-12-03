import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifySnapshotCopyRetentionPeriodRouter = t.router({
  getActionModifySnapshotCopyRetentionPeriod: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        RetentionPeriod: z.int(),
        Manual: z.boolean().exactOptional(),
        Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotCopyRetentionPeriod: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
