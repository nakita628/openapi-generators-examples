import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayRoute',
    description: 'Deletes the specified route from the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayRouteTableId: type('string'),
      DestinationCidrBlock: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayRoute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayRoute',
    description: 'Deletes the specified route from the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTransitGatewayRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
