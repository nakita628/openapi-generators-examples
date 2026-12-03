import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRebootDBClusterRouter = t.router({
  getActionRebootDBCluster: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        Action: z.literal('RebootDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootDBCluster: t.procedure
    .input(z.object({ Action: z.literal('RebootDBCluster'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
