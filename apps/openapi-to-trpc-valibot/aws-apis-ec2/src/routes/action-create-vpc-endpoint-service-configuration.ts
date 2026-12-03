import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcEndpointServiceConfigurationRouter = t.router({
  getActionCreateVpcEndpointServiceConfiguration: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        AcceptanceRequired: v.optional(v.boolean()),
        PrivateDnsName: v.optional(v.string()),
        NetworkLoadBalancerArn: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        GatewayLoadBalancerArn: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        SupportedIpAddressType: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        ClientToken: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateVpcEndpointServiceConfiguration'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcEndpointServiceConfiguration: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateVpcEndpointServiceConfiguration'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
