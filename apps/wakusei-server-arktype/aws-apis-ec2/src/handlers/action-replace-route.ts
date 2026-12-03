import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionReplaceRoute = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceRoute',
    description:
      '<p>Replaces an existing route within a route table in a VPC.</p> <p>You must specify either a destination CIDR block or a prefix list ID. You must also specify exactly one of the resources from the parameter list, or reset the local route to its default target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DestinationCidrBlock?': type('string'),
      'DestinationIpv6CidrBlock?': type('string'),
      'DestinationPrefixListId?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'VpcEndpointId?': type('string'),
      'EgressOnlyInternetGatewayId?': type('string'),
      'GatewayId?': type('string'),
      'InstanceId?': type('string'),
      'LocalTarget?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'NatGatewayId?': type('string'),
      'TransitGatewayId?': type('string'),
      'LocalGatewayId?': type('string'),
      'CarrierGatewayId?': type('string'),
      'NetworkInterfaceId?': type('string'),
      RouteTableId: type('string'),
      'VpcPeeringConnectionId?': type('string'),
      'CoreNetworkArn?': type('string'),
      Action: type("'ReplaceRoute'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'ReplaceRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
