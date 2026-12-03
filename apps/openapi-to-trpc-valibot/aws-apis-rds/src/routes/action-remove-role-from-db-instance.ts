import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRemoveRoleFromDBInstanceRouter = t.router({
  getActionRemoveRoleFromDBInstance: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        RoleArn: v.string(),
        FeatureName: v.string(),
        Action: v.literal('RemoveRoleFromDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveRoleFromDBInstance: t.procedure
    .input(
      v.object({ Action: v.literal('RemoveRoleFromDBInstance'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
