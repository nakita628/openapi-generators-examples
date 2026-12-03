import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayRouteTable',
    description:
      'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayRouteTableId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayRouteTable'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayRouteTable',
    description:
      'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTransitGatewayRouteTable'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
