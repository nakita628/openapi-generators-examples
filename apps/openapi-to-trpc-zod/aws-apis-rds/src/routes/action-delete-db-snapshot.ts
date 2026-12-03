import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBSnapshotRouter = t.router({
  getActionDeleteDBSnapshot: t.procedure
    .input(
      z.object({
        DBSnapshotIdentifier: z.string(),
        Action: z.literal('DeleteDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSnapshot: t.procedure
    .input(z.object({ Action: z.literal('DeleteDBSnapshot'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
