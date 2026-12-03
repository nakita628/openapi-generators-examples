import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateVpcCidrBlockRouter = t.router({
  getActionAssociateVpcCidrBlock: t.procedure
    .input(
      v.object({
        AmazonProvidedIpv6CidrBlock: v.optional(v.boolean()),
        CidrBlock: v.optional(v.string()),
        VpcId: v.string(),
        Ipv6CidrBlockNetworkBorderGroup: v.optional(v.string()),
        Ipv6Pool: v.optional(v.string()),
        Ipv6CidrBlock: v.optional(v.string()),
        Ipv4IpamPoolId: v.optional(v.string()),
        Ipv4NetmaskLength: v.optional(v.pipe(v.number(), v.integer())),
        Ipv6IpamPoolId: v.optional(v.string()),
        Ipv6NetmaskLength: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('AssociateVpcCidrBlock'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateVpcCidrBlock: t.procedure
    .input(
      v.object({ Action: v.literal('AssociateVpcCidrBlock'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
