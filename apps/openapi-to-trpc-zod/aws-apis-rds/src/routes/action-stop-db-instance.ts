import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionStopDBInstanceRouter = t.router({
  getActionStopDBInstance: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        DBSnapshotIdentifier: z.string().exactOptional(),
        Action: z.literal('StopDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopDBInstance: t.procedure
    .input(z.object({ Action: z.literal('StopDBInstance'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
