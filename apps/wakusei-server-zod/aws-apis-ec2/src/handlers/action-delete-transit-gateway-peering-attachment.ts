import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayPeeringAttachment',
    description: 'Deletes a transit gateway peering attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayPeeringAttachment'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DeleteTransitGatewayPeeringAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
