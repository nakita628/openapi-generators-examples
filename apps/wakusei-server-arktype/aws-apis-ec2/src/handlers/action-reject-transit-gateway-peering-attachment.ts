import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRejectTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=RejectTransitGatewayPeeringAttachment',
    description: 'Rejects a transit gateway peering attachment request.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'RejectTransitGatewayPeeringAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRejectTransitGatewayPeeringAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=RejectTransitGatewayPeeringAttachment',
    description: 'Rejects a transit gateway peering attachment request.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'RejectTransitGatewayPeeringAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
