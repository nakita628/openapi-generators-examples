import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServiceConfigurationRouter = t.router({
  getActionModifyVpcEndpointServiceConfiguration: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ServiceId: v.string(),
        PrivateDnsName: v.optional(v.string()),
        RemovePrivateDnsName: v.optional(v.boolean()),
        AcceptanceRequired: v.optional(v.boolean()),
        AddNetworkLoadBalancerArn: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        RemoveNetworkLoadBalancerArn: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        AddGatewayLoadBalancerArn: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        RemoveGatewayLoadBalancerArn: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        AddSupportedIpAddressType: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        RemoveSupportedIpAddressType: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('ModifyVpcEndpointServiceConfiguration'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServiceConfiguration: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVpcEndpointServiceConfiguration'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
