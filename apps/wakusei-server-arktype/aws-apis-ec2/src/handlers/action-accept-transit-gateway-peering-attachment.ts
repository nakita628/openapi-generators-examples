import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAcceptTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptTransitGatewayPeeringAttachment',
    description:
      'Accepts a transit gateway peering attachment request. The peering attachment must be in the <code>pendingAcceptance</code> state.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'AcceptTransitGatewayPeeringAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAcceptTransitGatewayPeeringAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=AcceptTransitGatewayPeeringAttachment',
    description:
      'Accepts a transit gateway peering attachment request. The peering attachment must be in the <code>pendingAcceptance</code> state.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'AcceptTransitGatewayPeeringAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
