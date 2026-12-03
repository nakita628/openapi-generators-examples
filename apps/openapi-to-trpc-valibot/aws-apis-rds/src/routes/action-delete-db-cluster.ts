import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBClusterRouter = t.router({
  getActionDeleteDBCluster: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        SkipFinalSnapshot: v.optional(v.boolean()),
        FinalDBSnapshotIdentifier: v.optional(v.string()),
        DeleteAutomatedBackups: v.optional(v.boolean()),
        Action: v.literal('DeleteDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBCluster: t.procedure
    .input(v.object({ Action: v.literal('DeleteDBCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
