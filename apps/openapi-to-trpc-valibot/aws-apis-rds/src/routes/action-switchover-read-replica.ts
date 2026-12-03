import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSwitchoverReadReplicaRouter = t.router({
  getActionSwitchoverReadReplica: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        Action: v.literal('SwitchoverReadReplica'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSwitchoverReadReplica: t.procedure
    .input(
      v.object({ Action: v.literal('SwitchoverReadReplica'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
