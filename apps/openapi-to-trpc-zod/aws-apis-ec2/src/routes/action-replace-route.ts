import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionReplaceRouteRouter = t.router({
  getActionReplaceRoute: t.procedure
    .input(
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        DestinationIpv6CidrBlock: z.string().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        VpcEndpointId: z.string().exactOptional(),
        EgressOnlyInternetGatewayId: z.string().exactOptional(),
        GatewayId: z.string().exactOptional(),
        InstanceId: z.string().exactOptional(),
        LocalTarget: z.boolean().exactOptional(),
        NatGatewayId: z.string().exactOptional(),
        TransitGatewayId: z.string().exactOptional(),
        LocalGatewayId: z.string().exactOptional(),
        CarrierGatewayId: z.string().exactOptional(),
        NetworkInterfaceId: z.string().exactOptional(),
        RouteTableId: z.string(),
        VpcPeeringConnectionId: z.string().exactOptional(),
        CoreNetworkArn: z.string().exactOptional(),
        Action: z.literal('ReplaceRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceRoute: t.procedure
    .input(z.object({ Action: z.literal('ReplaceRoute'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
