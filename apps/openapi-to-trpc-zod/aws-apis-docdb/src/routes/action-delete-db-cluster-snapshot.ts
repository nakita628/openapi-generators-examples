import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBClusterSnapshotRouter = t.router({
  getActionDeleteDBClusterSnapshot: t.procedure
    .input(
      z.object({
        DBClusterSnapshotIdentifier: z.string(),
        Action: z.literal('DeleteDBClusterSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterSnapshot: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
