import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteGlobalClusterRouter = t.router({
  getActionDeleteGlobalCluster: t.procedure
    .input(
      v.object({
        GlobalClusterIdentifier: v.string(),
        Action: v.literal('DeleteGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteGlobalCluster: t.procedure
    .input(v.object({ Action: v.literal('DeleteGlobalCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
