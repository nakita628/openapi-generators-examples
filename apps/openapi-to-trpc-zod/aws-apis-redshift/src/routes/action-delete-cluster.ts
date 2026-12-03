import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteClusterRouter = t.router({
  getActionDeleteCluster: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        SkipFinalClusterSnapshot: z.boolean().exactOptional(),
        FinalClusterSnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        FinalClusterSnapshotRetentionPeriod: z.int().exactOptional(),
        Action: z.literal('DeleteCluster'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCluster: t.procedure
    .input(z.object({ Action: z.literal('DeleteCluster'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
