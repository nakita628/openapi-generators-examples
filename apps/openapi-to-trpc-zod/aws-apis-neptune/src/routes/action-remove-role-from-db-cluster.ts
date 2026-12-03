import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRemoveRoleFromDBClusterRouter = t.router({
  getActionRemoveRoleFromDBCluster: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        RoleArn: z.string(),
        FeatureName: z.string().exactOptional(),
        Action: z.literal('RemoveRoleFromDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveRoleFromDBCluster: t.procedure
    .input(
      z.object({ Action: z.literal('RemoveRoleFromDBCluster'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
