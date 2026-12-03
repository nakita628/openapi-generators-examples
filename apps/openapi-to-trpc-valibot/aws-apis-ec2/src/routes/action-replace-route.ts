import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionReplaceRouteRouter = t.router({
  getActionReplaceRoute: t.procedure
    .input(
      v.object({
        DestinationCidrBlock: v.optional(v.string()),
        DestinationIpv6CidrBlock: v.optional(v.string()),
        DestinationPrefixListId: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        VpcEndpointId: v.optional(v.string()),
        EgressOnlyInternetGatewayId: v.optional(v.string()),
        GatewayId: v.optional(v.string()),
        InstanceId: v.optional(v.string()),
        LocalTarget: v.optional(v.boolean()),
        NatGatewayId: v.optional(v.string()),
        TransitGatewayId: v.optional(v.string()),
        LocalGatewayId: v.optional(v.string()),
        CarrierGatewayId: v.optional(v.string()),
        NetworkInterfaceId: v.optional(v.string()),
        RouteTableId: v.string(),
        VpcPeeringConnectionId: v.optional(v.string()),
        CoreNetworkArn: v.optional(v.string()),
        Action: v.literal('ReplaceRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceRoute: t.procedure
    .input(v.object({ Action: v.literal('ReplaceRoute'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
