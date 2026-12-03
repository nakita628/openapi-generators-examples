import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRebootDBInstanceRouter = t.router({
  getActionRebootDBInstance: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        ForceFailover: z.boolean().exactOptional(),
        Action: z.literal('RebootDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootDBInstance: t.procedure
    .input(z.object({ Action: z.literal('RebootDBInstance'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
