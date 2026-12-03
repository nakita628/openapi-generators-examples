import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionEnableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=EnableTransitGatewayRouteTablePropagation',
    description:
      'Enables the specified attachment to propagate routes to the specified propagation route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayRouteTableId: type('string'),
      'TransitGatewayAttachmentId?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'TransitGatewayRouteTableAnnouncementId?': type('string'),
      Action: type("'EnableTransitGatewayRouteTablePropagation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'POST',
    path: '/#Action=EnableTransitGatewayRouteTablePropagation',
    description:
      'Enables the specified attachment to propagate routes to the specified propagation route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'EnableTransitGatewayRouteTablePropagation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
