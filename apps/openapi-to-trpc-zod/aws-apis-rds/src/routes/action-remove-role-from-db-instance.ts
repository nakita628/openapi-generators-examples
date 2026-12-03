import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRemoveRoleFromDBInstanceRouter = t.router({
  getActionRemoveRoleFromDBInstance: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        RoleArn: z.string(),
        FeatureName: z.string(),
        Action: z.literal('RemoveRoleFromDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveRoleFromDBInstance: t.procedure
    .input(
      z.object({ Action: z.literal('RemoveRoleFromDBInstance'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
