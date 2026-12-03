import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionFailoverDBClusterRouter = t.router({
  getActionFailoverDBCluster: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.optional(v.string()),
        TargetDBInstanceIdentifier: v.optional(v.string()),
        Action: v.literal('FailoverDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionFailoverDBCluster: t.procedure
    .input(v.object({ Action: v.literal('FailoverDBCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
