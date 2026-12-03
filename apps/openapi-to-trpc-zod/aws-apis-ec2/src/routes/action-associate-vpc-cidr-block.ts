import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateVpcCidrBlockRouter = t.router({
  getActionAssociateVpcCidrBlock: t.procedure
    .input(
      z.object({
        AmazonProvidedIpv6CidrBlock: z.boolean().exactOptional(),
        CidrBlock: z.string().exactOptional(),
        VpcId: z.string(),
        Ipv6CidrBlockNetworkBorderGroup: z.string().exactOptional(),
        Ipv6Pool: z.string().exactOptional(),
        Ipv6CidrBlock: z.string().exactOptional(),
        Ipv4IpamPoolId: z.string().exactOptional(),
        Ipv4NetmaskLength: z.int().exactOptional(),
        Ipv6IpamPoolId: z.string().exactOptional(),
        Ipv6NetmaskLength: z.int().exactOptional(),
        Action: z.literal('AssociateVpcCidrBlock'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateVpcCidrBlock: t.procedure
    .input(
      z.object({ Action: z.literal('AssociateVpcCidrBlock'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
