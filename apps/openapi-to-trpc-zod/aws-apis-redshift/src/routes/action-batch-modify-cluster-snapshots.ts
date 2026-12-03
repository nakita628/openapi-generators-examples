import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchModifyClusterSnapshotsRouter = t.router({
  getActionBatchModifyClusterSnapshots: t.procedure
    .input(
      z.object({
        SnapshotIdentifierList: z.array(z.intersection(StringSchema, z.any())),
        ManualSnapshotRetentionPeriod: z.int().exactOptional(),
        Force: z.boolean().exactOptional(),
        Action: z.literal('BatchModifyClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchModifyClusterSnapshots: t.procedure
    .input(
      z.object({
        Action: z.literal('BatchModifyClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
