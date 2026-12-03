import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRejectTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=RejectTransitGatewayPeeringAttachment',
    description: 'Rejects a transit gateway peering attachment request.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('RejectTransitGatewayPeeringAttachment'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('RejectTransitGatewayPeeringAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
