import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServiceConfigurationRouter = t.router({
  getActionModifyVpcEndpointServiceConfiguration: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ServiceId: z.string(),
        PrivateDnsName: z.string().exactOptional(),
        RemovePrivateDnsName: z.boolean().exactOptional(),
        AcceptanceRequired: z.boolean().exactOptional(),
        AddNetworkLoadBalancerArn: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        RemoveNetworkLoadBalancerArn: z
          .array(z.intersection(StringSchema, z.any()))
          .exactOptional(),
        AddGatewayLoadBalancerArn: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        RemoveGatewayLoadBalancerArn: z
          .array(z.intersection(StringSchema, z.any()))
          .exactOptional(),
        AddSupportedIpAddressType: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        RemoveSupportedIpAddressType: z
          .array(z.intersection(StringSchema, z.any()))
          .exactOptional(),
        Action: z.literal('ModifyVpcEndpointServiceConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServiceConfiguration: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVpcEndpointServiceConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
