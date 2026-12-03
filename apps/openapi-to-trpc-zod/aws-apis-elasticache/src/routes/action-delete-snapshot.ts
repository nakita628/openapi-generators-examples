import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteSnapshotRouter = t.router({
  getActionDeleteSnapshot: t.procedure
    .input(
      z.object({
        SnapshotName: z.string(),
        Action: z.literal('DeleteSnapshot'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSnapshot: t.procedure
    .input(z.object({ Action: z.literal('DeleteSnapshot'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
