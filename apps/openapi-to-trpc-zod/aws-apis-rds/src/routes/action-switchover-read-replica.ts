import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSwitchoverReadReplicaRouter = t.router({
  getActionSwitchoverReadReplica: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        Action: z.literal('SwitchoverReadReplica'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSwitchoverReadReplica: t.procedure
    .input(
      z.object({ Action: z.literal('SwitchoverReadReplica'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
