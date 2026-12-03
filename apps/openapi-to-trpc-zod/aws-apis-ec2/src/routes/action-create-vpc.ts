import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcRouter = t.router({
  getActionCreateVpc: t.procedure
    .input(
      z.object({
        CidrBlock: z.string().exactOptional(),
        AmazonProvidedIpv6CidrBlock: z.boolean().exactOptional(),
        Ipv6Pool: z.string().exactOptional(),
        Ipv6CidrBlock: z.string().exactOptional(),
        Ipv4IpamPoolId: z.string().exactOptional(),
        Ipv4NetmaskLength: z.int().exactOptional(),
        Ipv6IpamPoolId: z.string().exactOptional(),
        Ipv6NetmaskLength: z.int().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        InstanceTenancy: z.enum(['default', 'dedicated', 'host']).exactOptional(),
        Ipv6CidrBlockNetworkBorderGroup: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateVpc'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpc: t.procedure
    .input(z.object({ Action: z.literal('CreateVpc'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
