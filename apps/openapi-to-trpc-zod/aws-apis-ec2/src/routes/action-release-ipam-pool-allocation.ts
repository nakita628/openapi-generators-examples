import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionReleaseIpamPoolAllocationRouter = t.router({
  getActionReleaseIpamPoolAllocation: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamPoolId: z.string(),
        Cidr: z.string(),
        IpamPoolAllocationId: z.string(),
        Action: z.literal('ReleaseIpamPoolAllocation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReleaseIpamPoolAllocation: t.procedure
    .input(
      z.object({
        Action: z.literal('ReleaseIpamPoolAllocation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
