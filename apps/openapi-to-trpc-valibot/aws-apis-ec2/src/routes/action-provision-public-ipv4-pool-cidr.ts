import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionProvisionPublicIpv4PoolCidrRouter = t.router({
  getActionProvisionPublicIpv4PoolCidr: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamPoolId: v.string(),
        PoolId: v.string(),
        NetmaskLength: v.pipe(v.number(), v.integer()),
        Action: v.literal('ProvisionPublicIpv4PoolCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionProvisionPublicIpv4PoolCidr: t.procedure
    .input(
      v.object({
        Action: v.literal('ProvisionPublicIpv4PoolCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
