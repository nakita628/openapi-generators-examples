import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionFailoverDBClusterRouter = t.router({
  getActionFailoverDBCluster: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string().exactOptional(),
        TargetDBInstanceIdentifier: z.string().exactOptional(),
        Action: z.literal('FailoverDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionFailoverDBCluster: t.procedure
    .input(z.object({ Action: z.literal('FailoverDBCluster'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
