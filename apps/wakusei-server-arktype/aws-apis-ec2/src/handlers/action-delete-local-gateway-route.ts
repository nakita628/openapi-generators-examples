import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteLocalGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRoute',
    description: 'Deletes the specified route from the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DestinationCidrBlock?': type('string'),
      LocalGatewayRouteTableId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DestinationPrefixListId?': type('string'),
      Action: type("'DeleteLocalGatewayRoute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLocalGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLocalGatewayRoute',
    description: 'Deletes the specified route from the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteLocalGatewayRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
