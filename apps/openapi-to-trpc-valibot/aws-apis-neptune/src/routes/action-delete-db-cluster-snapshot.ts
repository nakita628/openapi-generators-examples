import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBClusterSnapshotRouter = t.router({
  getActionDeleteDBClusterSnapshot: t.procedure
    .input(
      v.object({
        DBClusterSnapshotIdentifier: v.string(),
        Action: v.literal('DeleteDBClusterSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterSnapshot: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteDBClusterSnapshot'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
