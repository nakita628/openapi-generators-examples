import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=DisableTransitGatewayRouteTablePropagation',
    description:
      'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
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
      Action: type("'DisableTransitGatewayRouteTablePropagation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'POST',
    path: '/#Action=DisableTransitGatewayRouteTablePropagation',
    description:
      'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DisableTransitGatewayRouteTablePropagation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
