import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionStartDBInstanceRouter = t.router({
  getActionStartDBInstance: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        Action: v.literal('StartDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartDBInstance: t.procedure
    .input(v.object({ Action: v.literal('StartDBInstance'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
