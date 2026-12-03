import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcRouter = t.router({
  getActionCreateVpc: t.procedure
    .input(
      v.object({
        CidrBlock: v.optional(v.string()),
        AmazonProvidedIpv6CidrBlock: v.optional(v.boolean()),
        Ipv6Pool: v.optional(v.string()),
        Ipv6CidrBlock: v.optional(v.string()),
        Ipv4IpamPoolId: v.optional(v.string()),
        Ipv4NetmaskLength: v.optional(v.pipe(v.number(), v.integer())),
        Ipv6IpamPoolId: v.optional(v.string()),
        Ipv6NetmaskLength: v.optional(v.pipe(v.number(), v.integer())),
        DryRun: v.optional(v.boolean()),
        InstanceTenancy: v.optional(v.picklist(['default', 'dedicated', 'host'])),
        Ipv6CidrBlockNetworkBorderGroup: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateVpc'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpc: t.procedure
    .input(v.object({ Action: v.literal('CreateVpc'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
