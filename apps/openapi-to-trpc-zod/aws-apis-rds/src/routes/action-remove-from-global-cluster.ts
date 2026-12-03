import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRemoveFromGlobalClusterRouter = t.router({
  getActionRemoveFromGlobalCluster: t.procedure
    .input(
      z.object({
        GlobalClusterIdentifier: z.string().exactOptional(),
        DbClusterIdentifier: z.string().exactOptional(),
        Action: z.literal('RemoveFromGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveFromGlobalCluster: t.procedure
    .input(
      z.object({ Action: z.literal('RemoveFromGlobalCluster'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
