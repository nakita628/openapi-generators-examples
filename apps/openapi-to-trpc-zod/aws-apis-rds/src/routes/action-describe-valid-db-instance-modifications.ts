import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeValidDBInstanceModificationsRouter = t.router({
  getActionDescribeValidDBInstanceModifications: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        Action: z.literal('DescribeValidDBInstanceModifications'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeValidDBInstanceModifications: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeValidDBInstanceModifications'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
