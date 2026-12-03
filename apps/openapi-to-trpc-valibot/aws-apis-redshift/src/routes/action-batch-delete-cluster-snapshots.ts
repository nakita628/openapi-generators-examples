import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteClusterSnapshotMessageSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchDeleteClusterSnapshotsRouter = t.router({
  getActionBatchDeleteClusterSnapshots: t.procedure
    .input(
      v.object({
        Identifiers: v.array(v.intersect([DeleteClusterSnapshotMessageSchema, v.any()])),
        Action: v.literal('BatchDeleteClusterSnapshots'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchDeleteClusterSnapshots: t.procedure
    .input(
      v.object({
        Action: v.literal('BatchDeleteClusterSnapshots'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
