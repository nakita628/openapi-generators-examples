import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAssociateTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateTransitGatewayRouteTable',
    description:
      'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayRouteTableId: type('string'),
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'AssociateTransitGatewayRouteTable'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateTransitGatewayRouteTable',
    description:
      'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'AssociateTransitGatewayRouteTable'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
