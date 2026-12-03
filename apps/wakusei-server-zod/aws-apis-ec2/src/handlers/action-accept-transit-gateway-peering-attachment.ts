import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAcceptTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptTransitGatewayPeeringAttachment',
    description:
      'Accepts a transit gateway peering attachment request. The peering attachment must be in the <code>pendingAcceptance</code> state.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AcceptTransitGatewayPeeringAttachment'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('AcceptTransitGatewayPeeringAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
