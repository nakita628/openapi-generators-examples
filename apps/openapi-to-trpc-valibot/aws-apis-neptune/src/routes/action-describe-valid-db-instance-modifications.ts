import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeValidDBInstanceModificationsRouter = t.router({
  getActionDescribeValidDBInstanceModifications: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        Action: v.literal('DescribeValidDBInstanceModifications'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeValidDBInstanceModifications: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeValidDBInstanceModifications'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
