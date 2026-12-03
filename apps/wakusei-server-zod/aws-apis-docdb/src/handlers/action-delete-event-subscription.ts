import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteEventSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon DocumentDB event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubscriptionName: z.string(),
      Action: z.literal('DeleteEventSubscription'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEventSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon DocumentDB event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteEventSubscription'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
