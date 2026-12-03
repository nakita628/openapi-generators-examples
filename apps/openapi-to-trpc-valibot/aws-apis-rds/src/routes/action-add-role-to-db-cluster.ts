import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAddRoleToDBClusterRouter = t.router({
  getActionAddRoleToDBCluster: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        RoleArn: v.string(),
        FeatureName: v.optional(v.string()),
        Action: v.literal('AddRoleToDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddRoleToDBCluster: t.procedure
    .input(v.object({ Action: v.literal('AddRoleToDBCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
