import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAcceptTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptTransitGatewayPeeringAttachment',
    description:
      'Accepts a transit gateway peering attachment request. The peering attachment must be in the <code>pendingAcceptance</code> state.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayAttachmentId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('AcceptTransitGatewayPeeringAttachment'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('AcceptTransitGatewayPeeringAttachment'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
