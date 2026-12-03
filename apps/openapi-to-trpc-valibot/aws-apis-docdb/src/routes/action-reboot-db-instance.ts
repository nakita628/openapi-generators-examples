import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRebootDBInstanceRouter = t.router({
  getActionRebootDBInstance: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        ForceFailover: v.optional(v.boolean()),
        Action: v.literal('RebootDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootDBInstance: t.procedure
    .input(v.object({ Action: v.literal('RebootDBInstance'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
