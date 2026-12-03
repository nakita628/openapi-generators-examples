import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionReplaceTransitGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceTransitGatewayRoute',
    description: 'Replaces the specified route in the specified transit gateway route table.',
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
      Action: type("'ReplaceTransitGatewayRoute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceTransitGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceTransitGatewayRoute',
    description: 'Replaces the specified route in the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ReplaceTransitGatewayRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
