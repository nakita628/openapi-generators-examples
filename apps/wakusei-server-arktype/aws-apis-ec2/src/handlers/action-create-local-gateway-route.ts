import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCreateLocalGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRoute',
    description:
      '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DestinationCidrBlock?': type('string'),
      LocalGatewayRouteTableId: type('string'),
      'LocalGatewayVirtualInterfaceGroupId?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'NetworkInterfaceId?': type('string'),
      'DestinationPrefixListId?': type('string'),
      Action: type("'CreateLocalGatewayRoute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLocalGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLocalGatewayRoute',
    description:
      '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateLocalGatewayRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
