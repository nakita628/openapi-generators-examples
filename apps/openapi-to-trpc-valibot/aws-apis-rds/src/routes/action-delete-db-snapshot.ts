import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBSnapshotRouter = t.router({
  getActionDeleteDBSnapshot: t.procedure
    .input(
      v.object({
        DBSnapshotIdentifier: v.string(),
        Action: v.literal('DeleteDBSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSnapshot: t.procedure
    .input(v.object({ Action: v.literal('DeleteDBSnapshot'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
