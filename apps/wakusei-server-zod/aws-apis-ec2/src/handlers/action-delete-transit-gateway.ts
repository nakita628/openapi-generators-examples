import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGateway',
    description: 'Deletes the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGateway',
    description: 'Deletes the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteTransitGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
