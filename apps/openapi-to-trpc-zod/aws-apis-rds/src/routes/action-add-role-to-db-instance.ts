import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAddRoleToDBInstanceRouter = t.router({
  getActionAddRoleToDBInstance: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        RoleArn: z.string(),
        FeatureName: z.string(),
        Action: z.literal('AddRoleToDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddRoleToDBInstance: t.procedure
    .input(z.object({ Action: z.literal('AddRoleToDBInstance'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
