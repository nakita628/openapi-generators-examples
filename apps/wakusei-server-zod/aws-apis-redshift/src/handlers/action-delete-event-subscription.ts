import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteEventSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon Redshift event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubscriptionName: z.string().max(2147483647),
      Action: z.literal('DeleteEventSubscription'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEventSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon Redshift event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteEventSubscription'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
