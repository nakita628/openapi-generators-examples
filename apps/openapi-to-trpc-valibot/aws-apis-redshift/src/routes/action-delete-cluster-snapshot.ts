import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteClusterSnapshotRouter = t.router({
  getActionDeleteClusterSnapshot: t.procedure
    .input(
      v.object({
        SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SnapshotClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('DeleteClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterSnapshot: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteClusterSnapshot'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
