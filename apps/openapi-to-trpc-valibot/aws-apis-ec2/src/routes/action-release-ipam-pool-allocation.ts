import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionReleaseIpamPoolAllocationRouter = t.router({
  getActionReleaseIpamPoolAllocation: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamPoolId: v.string(),
        Cidr: v.string(),
        IpamPoolAllocationId: v.string(),
        Action: v.literal('ReleaseIpamPoolAllocation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReleaseIpamPoolAllocation: t.procedure
    .input(
      v.object({
        Action: v.literal('ReleaseIpamPoolAllocation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
