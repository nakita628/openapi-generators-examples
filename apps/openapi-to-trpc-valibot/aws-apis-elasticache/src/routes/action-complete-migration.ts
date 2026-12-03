import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCompleteMigrationRouter = t.router({
  getActionCompleteMigration: t.procedure
    .input(
      v.object({
        ReplicationGroupId: v.string(),
        Force: v.optional(v.boolean()),
        Action: v.literal('CompleteMigration'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCompleteMigration: t.procedure
    .input(v.object({ Action: v.literal('CompleteMigration'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
