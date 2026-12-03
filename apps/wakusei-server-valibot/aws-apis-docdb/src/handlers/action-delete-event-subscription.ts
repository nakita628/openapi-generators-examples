import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteEventSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon DocumentDB event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SubscriptionName: v.string(),
      Action: v.literal('DeleteEventSubscription'),
      Version: v.literal('2014-10-31'),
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
    v.object({ Action: v.literal('DeleteEventSubscription'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
