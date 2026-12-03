import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRebootDBClusterRouter = t.router({
  getActionRebootDBCluster: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        Action: v.literal('RebootDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootDBCluster: t.procedure
    .input(v.object({ Action: v.literal('RebootDBCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
