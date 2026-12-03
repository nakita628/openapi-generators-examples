import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayConnect = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayConnect',
    description:
      'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayConnect'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayConnect = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayConnect',
    description:
      'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteTransitGatewayConnect'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
