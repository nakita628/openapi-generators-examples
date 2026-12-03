import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionReplaceRoute = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceRoute',
    description:
      '<p>Replaces an existing route within a route table in a VPC.</p> <p>You must specify either a destination CIDR block or a prefix list ID. You must also specify exactly one of the resources from the parameter list, or reset the local route to its default target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DestinationCidrBlock: z.string().exactOptional(),
      DestinationIpv6CidrBlock: z.string().exactOptional(),
      DestinationPrefixListId: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      VpcEndpointId: z.string().exactOptional(),
      EgressOnlyInternetGatewayId: z.string().exactOptional(),
      GatewayId: z.string().exactOptional(),
      InstanceId: z.string().exactOptional(),
      LocalTarget: z.stringbool().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceRoute = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceRoute',
    description:
      '<p>Replaces an existing route within a route table in a VPC.</p> <p>You must specify either a destination CIDR block or a prefix list ID. You must also specify exactly one of the resources from the parameter list, or reset the local route to its default target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ReplaceRoute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
