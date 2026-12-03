import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcEndpointServiceConfigurationRouter = t.router({
  getActionCreateVpcEndpointServiceConfiguration: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        AcceptanceRequired: z.boolean().exactOptional(),
        PrivateDnsName: z.string().exactOptional(),
        NetworkLoadBalancerArn: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        GatewayLoadBalancerArn: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        SupportedIpAddressType: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ClientToken: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateVpcEndpointServiceConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcEndpointServiceConfiguration: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateVpcEndpointServiceConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
