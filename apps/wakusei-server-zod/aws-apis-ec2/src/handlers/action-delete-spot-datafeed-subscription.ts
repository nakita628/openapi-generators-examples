import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteSpotDatafeedSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSpotDatafeedSubscription',
    description: 'Deletes the data feed for Spot Instances.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteSpotDatafeedSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSpotDatafeedSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSpotDatafeedSubscription',
    description: 'Deletes the data feed for Spot Instances.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteSpotDatafeedSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
