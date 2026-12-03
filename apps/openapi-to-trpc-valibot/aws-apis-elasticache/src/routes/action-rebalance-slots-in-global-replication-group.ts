import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRebalanceSlotsInGlobalReplicationGroupRouter = t.router({
  getActionRebalanceSlotsInGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        GlobalReplicationGroupId: v.string(),
        ApplyImmediately: v.boolean(),
        Action: v.literal('RebalanceSlotsInGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebalanceSlotsInGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('RebalanceSlotsInGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
