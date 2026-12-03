import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeprovisionIpamPoolCidrRouter = t.router({
  getActionDeprovisionIpamPoolCidr: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamPoolId: v.string(),
        Cidr: v.optional(v.string()),
        Action: v.literal('DeprovisionIpamPoolCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeprovisionIpamPoolCidr: t.procedure
    .input(
      v.object({ Action: v.literal('DeprovisionIpamPoolCidr'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
