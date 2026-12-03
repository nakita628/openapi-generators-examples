import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRebalanceSlotsInGlobalReplicationGroupRouter = t.router({
  getActionRebalanceSlotsInGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        ApplyImmediately: z.boolean(),
        Action: z.literal('RebalanceSlotsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebalanceSlotsInGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('RebalanceSlotsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
