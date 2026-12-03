import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRejectTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=RejectTransitGatewayPeeringAttachment',
    description: 'Rejects a transit gateway peering attachment request.',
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
      Action: v.literal('RejectTransitGatewayPeeringAttachment'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('RejectTransitGatewayPeeringAttachment'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
