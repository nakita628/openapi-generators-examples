import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionStartDBClusterRouter = t.router({
  getActionStartDBCluster: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        Action: z.literal('StartDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartDBCluster: t.procedure
    .input(z.object({ Action: z.literal('StartDBCluster'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
