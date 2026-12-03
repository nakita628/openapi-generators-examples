import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteGlobalClusterRouter = t.router({
  getActionDeleteGlobalCluster: t.procedure
    .input(
      z.object({
        GlobalClusterIdentifier: z.string(),
        Action: z.literal('DeleteGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteGlobalCluster: t.procedure
    .input(z.object({ Action: z.literal('DeleteGlobalCluster'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
