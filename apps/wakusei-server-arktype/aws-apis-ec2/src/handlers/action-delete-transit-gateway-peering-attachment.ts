import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayPeeringAttachment',
    description: 'Deletes a transit gateway peering attachment.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayPeeringAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayPeeringAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayPeeringAttachment',
    description: 'Deletes a transit gateway peering attachment.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DeleteTransitGatewayPeeringAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
