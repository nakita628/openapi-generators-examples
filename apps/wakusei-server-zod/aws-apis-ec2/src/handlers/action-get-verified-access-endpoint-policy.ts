import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetVerifiedAccessEndpointPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetVerifiedAccessEndpointPolicy',
    description: 'Get the Verified Access policy associated with the endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessEndpointId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetVerifiedAccessEndpointPolicy'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetVerifiedAccessEndpointPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=GetVerifiedAccessEndpointPolicy',
    description: 'Get the Verified Access policy associated with the endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetVerifiedAccessEndpointPolicy'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
