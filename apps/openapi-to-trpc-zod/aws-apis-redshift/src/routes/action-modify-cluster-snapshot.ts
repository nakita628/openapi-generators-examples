import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyClusterSnapshotRouter = t.router({
  getActionModifyClusterSnapshot: t.procedure
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647),
        ManualSnapshotRetentionPeriod: z.int().exactOptional(),
        Force: z.boolean().exactOptional(),
        Action: z.literal('ModifyClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterSnapshot: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyClusterSnapshot'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
