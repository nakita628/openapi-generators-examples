import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisassociateTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTransitGatewayRouteTable',
    description: 'Disassociates a resource attachment from a transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayRouteTableId: type('string'),
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DisassociateTransitGatewayRouteTable'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateTransitGatewayRouteTable',
    description: 'Disassociates a resource attachment from a transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DisassociateTransitGatewayRouteTable'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
