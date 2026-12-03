import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRemoveFromGlobalClusterRouter = t.router({
  getActionRemoveFromGlobalCluster: t.procedure
    .input(
      v.object({
        GlobalClusterIdentifier: v.optional(v.string()),
        DbClusterIdentifier: v.optional(v.string()),
        Action: v.literal('RemoveFromGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveFromGlobalCluster: t.procedure
    .input(
      v.object({ Action: v.literal('RemoveFromGlobalCluster'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
