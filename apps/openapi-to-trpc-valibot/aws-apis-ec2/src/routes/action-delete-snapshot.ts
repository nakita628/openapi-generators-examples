import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteSnapshotRouter = t.router({
  getActionDeleteSnapshot: t.procedure
    .input(
      v.object({
        SnapshotId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteSnapshot'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSnapshot: t.procedure
    .input(v.object({ Action: v.literal('DeleteSnapshot'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
