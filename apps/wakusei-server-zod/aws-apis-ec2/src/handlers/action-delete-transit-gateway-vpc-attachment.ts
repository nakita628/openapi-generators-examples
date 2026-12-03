import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayVpcAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayVpcAttachment',
    description: 'Deletes the specified VPC attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayVpcAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayVpcAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayVpcAttachment',
    description: 'Deletes the specified VPC attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteTransitGatewayVpcAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
