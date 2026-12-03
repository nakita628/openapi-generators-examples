import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteSnapshotRouter = t.router({
  getActionDeleteSnapshot: t.procedure
    .input(
      v.object({
        SnapshotName: v.string(),
        Action: v.literal('DeleteSnapshot'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSnapshot: t.procedure
    .input(v.object({ Action: v.literal('DeleteSnapshot'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
