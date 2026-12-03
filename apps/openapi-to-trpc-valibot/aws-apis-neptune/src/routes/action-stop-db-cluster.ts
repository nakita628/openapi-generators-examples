import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionStopDBClusterRouter = t.router({
  getActionStopDBCluster: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        Action: v.literal('StopDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopDBCluster: t.procedure
    .input(v.object({ Action: v.literal('StopDBCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
