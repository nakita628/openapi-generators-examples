import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionStopDBInstanceRouter = t.router({
  getActionStopDBInstance: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        DBSnapshotIdentifier: v.optional(v.string()),
        Action: v.literal('StopDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopDBInstance: t.procedure
    .input(v.object({ Action: v.literal('StopDBInstance'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
