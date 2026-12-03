import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteClusterSnapshotMessageSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchDeleteClusterSnapshotsRouter = t.router({
  getActionBatchDeleteClusterSnapshots: t.procedure
    .input(
      z.object({
        Identifiers: z.array(z.intersection(DeleteClusterSnapshotMessageSchema, z.any())),
        Action: z.literal('BatchDeleteClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchDeleteClusterSnapshots: t.procedure
    .input(
      z.object({
        Action: z.literal('BatchDeleteClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
