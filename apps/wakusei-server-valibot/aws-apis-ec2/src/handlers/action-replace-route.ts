import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionReplaceRoute = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceRoute',
    description:
      '<p>Replaces an existing route within a route table in a VPC.</p> <p>You must specify either a destination CIDR block or a prefix list ID. You must also specify exactly one of the resources from the parameter list, or reset the local route to its default target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DestinationCidrBlock: v.optional(v.string()),
      DestinationIpv6CidrBlock: v.optional(v.string()),
      DestinationPrefixListId: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      VpcEndpointId: v.optional(v.string()),
      EgressOnlyInternetGatewayId: v.optional(v.string()),
      GatewayId: v.optional(v.string()),
      InstanceId: v.optional(v.string()),
      LocalTarget: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceRoute = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceRoute',
    description:
      '<p>Replaces an existing route within a route table in a VPC.</p> <p>You must specify either a destination CIDR block or a prefix list ID. You must also specify exactly one of the resources from the parameter list, or reset the local route to its default target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ReplaceRoute'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
