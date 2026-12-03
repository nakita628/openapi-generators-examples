import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeprovisionPublicIpv4PoolCidrRouter = t.router({
  getActionDeprovisionPublicIpv4PoolCidr: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PoolId: v.string(),
        Cidr: v.string(),
        Action: v.literal('DeprovisionPublicIpv4PoolCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeprovisionPublicIpv4PoolCidr: t.procedure
    .input(
      v.object({
        Action: v.literal('DeprovisionPublicIpv4PoolCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
