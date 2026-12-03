import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCreateTransitGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayRoute',
    description: 'Creates a static route for the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      DestinationCidrBlock: type('string'),
      TransitGatewayRouteTableId: type('string'),
      'TransitGatewayAttachmentId?': type('string'),
      'Blackhole?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateTransitGatewayRoute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayRoute',
    description: 'Creates a static route for the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateTransitGatewayRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
