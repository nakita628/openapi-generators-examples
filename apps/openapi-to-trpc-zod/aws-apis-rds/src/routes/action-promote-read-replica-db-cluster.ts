import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionPromoteReadReplicaDBClusterRouter = t.router({
  getActionPromoteReadReplicaDBCluster: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        Action: z.literal('PromoteReadReplicaDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPromoteReadReplicaDBCluster: t.procedure
    .input(
      z.object({
        Action: z.literal('PromoteReadReplicaDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
