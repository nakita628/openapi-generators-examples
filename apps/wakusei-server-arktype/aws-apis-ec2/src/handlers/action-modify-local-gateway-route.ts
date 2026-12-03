import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyLocalGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyLocalGatewayRoute',
    description: 'Modifies the specified local gateway route.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DestinationCidrBlock?': type('string'),
      LocalGatewayRouteTableId: type('string'),
      'LocalGatewayVirtualInterfaceGroupId?': type('string'),
      'NetworkInterfaceId?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DestinationPrefixListId?': type('string'),
      Action: type("'ModifyLocalGatewayRoute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyLocalGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyLocalGatewayRoute',
    description: 'Modifies the specified local gateway route.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyLocalGatewayRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
